import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "David Zhang -- Portfolio",
  description: "Portfolio Site of David Zhang",
};

// Runs before first paint, so a dark page never flashes white. A saved choice wins;
// otherwise the site follows the device, including when it changes.
const themeScript = `(function () {
  var query = window.matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    document.documentElement.classList.toggle("dark", saved ? saved === "dark" : query.matches);
  }
  apply();
  query.addEventListener("change", apply);
})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>
        <Navbar />
        <div className="w-full">{children}</div>
      </body>
    </html>
  );
}
