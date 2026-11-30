"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Minus, Plus } from "lucide-react";
import "pdfjs-dist/legacy/web/pdf_viewer.css";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;

// Shows a PDF on the page with PDF.js. Linking straight to the file leaves it to the
// browser, and some browsers download it instead of showing it.
const PaperViewer = ({ pdf, title, back }) => {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let loadingTask;

    const load = async () => {
      // Browser-only, and the viewer reads the library from this global, so order matters.
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      globalThis.pdfjsLib = pdfjs;
      const { EventBus, PDFLinkService, PDFViewer } = await import("pdfjs-dist/legacy/web/pdf_viewer.mjs");
      if (signal.aborted) return;

      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
      loadingTask = pdfjs.getDocument({ url: pdf });
      const doc = await loadingTask.promise;
      if (signal.aborted) return;

      const eventBus = new EventBus();
      const linkService = new PDFLinkService({ eventBus, externalLinkTarget: 2 }); // 2 = new tab
      const viewer = new PDFViewer({
        container: containerRef.current,
        eventBus,
        linkService,
        abortSignal: signal,
        removePageBorders: true,
      });
      linkService.setViewer(viewer);
      viewerRef.current = viewer;

      eventBus.on("pagesinit", () => {
        viewer.currentScaleValue = "auto"; // fit the width, up to 125%
        setStatus("ready");
      }, { signal });
      // Refit on resize or rotation. After a manual zoom this is a number, so it stays put.
      window.addEventListener("resize", () => {
        viewer.currentScaleValue = viewer.currentScaleValue;
      }, { signal });

      viewer.setDocument(doc);
      linkService.setDocument(doc);
    };

    load().catch((error) => {
      if (signal.aborted) return;
      console.error("Could not show the PDF", error);
      setStatus("error");
    });

    return () => {
      viewerRef.current?.setDocument(null);
      viewerRef.current = null;
      controller.abort();
      loadingTask?.destroy();
    };
  }, [pdf]);

  // PDF.js itself allows 10% to 2500%, which is easy to get lost in and heavy on phones.
  // A fitted page can start below MIN_ZOOM on a small screen, so zooming out never enlarges it.
  const zoom = (factor) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const current = viewer.currentScale;
    const next = factor > 1 ? Math.min(current * factor, MAX_ZOOM) : Math.max(current * factor, Math.min(current, MIN_ZOOM));
    if (next !== current) viewer.currentScale = next;
  };

  const zoomClass = "p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40";

  return (
    <main className="fixed inset-x-0 top-20 bottom-0 flex flex-col">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-10 py-2 border-b border-slate-200 dark:border-slate-800 text-sm">
        <Link href={back} className="flex shrink-0 items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
          <ArrowLeft className="w-4 h-4" /> Write-up
        </Link>
        <h1 className="hidden md:block truncate font-semibold">{title}</h1>
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" aria-label="Zoom out" disabled={status !== "ready"} onClick={() => zoom(1 / 1.2)} className={zoomClass}>
            <Minus className="w-4 h-4" />
          </button>
          <button type="button" aria-label="Zoom in" disabled={status !== "ready"} onClick={() => zoom(1.2)} className={zoomClass}>
            <Plus className="w-4 h-4" />
          </button>
          <a href={pdf} download className="ml-2 flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 font-semibold text-primary-foreground hover:opacity-90">
            <Download className="w-4 h-4" /> Download
          </a>
        </div>
      </div>

      <div className="relative flex-1 bg-slate-200 dark:bg-slate-900">
        <div ref={containerRef} tabIndex={0} aria-label={`${title} (PDF)`} className="absolute inset-0 overflow-auto">
          <div className="pdfViewer" />
        </div>
        {status !== "ready" && (
          <p role="status" className="absolute inset-x-0 top-16 px-4 text-center text-slate-600 dark:text-slate-300">
            {status === "loading" ? "Loading the paper…" : "The paper couldn't be shown here. You can still download it with the button above."}
          </p>
        )}
      </div>
    </main>
  );
};

export default PaperViewer;
