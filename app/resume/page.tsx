import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-gray-950 px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/20 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Resume Viewer
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Suraj Silwal Resume
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
              View the resume directly in your browser. If your browser has a
              built-in PDF viewer, it will render below without downloading the
              file first.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back Home
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-400"
            >
              <FileText className="mr-2 h-4 w-4" />
              Open PDF
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/30">
          <div className="h-[80vh] w-full bg-gray-100">
            <object
              data="/resume.pdf"
              type="application/pdf"
              className="h-full w-full"
            >
              <iframe
                src="/resume.pdf"
                title="Resume PDF"
                className="h-full w-full"
              />
            </object>
          </div>
        </div>
      </div>
    </main>
  );
}
