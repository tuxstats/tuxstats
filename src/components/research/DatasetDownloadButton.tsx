"use client";

import React from "react";
import { Download } from "lucide-react";

interface DatasetDownloadButtonProps {
  filename: string;
  data: Record<string, unknown>;
}

export function DatasetDownloadButton({
  filename,
  data,
}: DatasetDownloadButtonProps) {
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-2 rounded-sm border border-[#9BEE50]/40 bg-[#9BEE50]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#9BEE50] transition-colors hover:bg-[#9BEE50]/20"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download Sample Schema ({filename})
    </button>
  );
}
