import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Footer from "@/components/Footer";
import { writingList } from "@/lib/writing-list";
import "../post.css";

const URL = "/writing/address-matching";
const title = "Comparing address-matching models on a unified dataset";
const description =
  "Tree models and four neural networks, run on the same real address pairs and scored by pair type. They all handle the easy cases; they come apart on a missing house number.";

export const metadata = {
  metadataBase: new globalThis.URL("https://www.techdavidzhang1.com"),
  title: `${title} -- David Zhang`,
  description,
  alternates: { canonical: URL },
};

// The post body (text, tables and inline SVG charts) is our own HTML, styled by post.css.
const body = fs.readFileSync(path.join(process.cwd(), "content/writing/address-matching.html"), "utf8");

export default function AddressMatchingPost() {
  const { paper, code, demo, demoLabel } = writingList.find((entry) => entry.site === URL);
  const linkClass = "flex items-center gap-1 hover:underline";
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <main className="max-w-6xl mx-auto mt-28 sm:mt-32 px-4">
      <article className="max-w-3xl mx-auto pb-16">
        <Link href="/writing" className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
          <ArrowLeft className="w-4 h-4" /> Writing
        </Link>

        <header className="mt-6 mb-10 pb-8 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4">
          <div className="text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Nov 2026 · 9 min read</div>
          <h1 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100">{title}</h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-blue-900 dark:text-blue-300">
            <a href={paper} {...external} className={linkClass}>
              Full paper (PDF) <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={demo} {...external} className={linkClass}>
              {demoLabel} <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={code} {...external} className={linkClass}>
              <SiGithub className="w-4 h-4" /> Code
            </a>
          </div>
        </header>

        <div className="post" dangerouslySetInnerHTML={{ __html: body }} />
      </article>
      <Footer />
    </main>
  );
}
