"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";

export function SketchUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const onDrop = useCallback((accepted: File[]) => {
    const file = accepted[0];
    if (file) setPreview(URL.createObjectURL(file));
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/svg+xml": [".svg"],
      "application/pdf": [".pdf"]
    },
    maxFiles: 1
  });

  return (
    <div {...getRootProps()} className="flex min-h-80 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-ink/20 bg-white p-6 text-center transition hover:border-crimson">
      <input {...getInputProps()} />
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="Sketch preview" className="max-h-72 rounded-md object-contain" />
      ) : (
        <>
          <UploadCloud className="h-10 w-10 text-crimson" />
          <p className="mt-4 font-medium">{isDragActive ? "Drop the sketch here" : "Upload sketch or technical drawing"}</p>
          <p className="mt-2 text-sm text-ink/55">PNG, JPG, SVG, or PDF first page</p>
        </>
      )}
    </div>
  );
}
