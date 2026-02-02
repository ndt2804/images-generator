"use client";

import { useRef, useState } from "react";
import ImageCropModal from "./components/ImageCropModal";
import PromptTxtPanel from "./components/PromptTxtPanel";

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // image
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);

  // crop
  const [showCrop, setShowCrop] = useState(false);
  const [ratio, setRatio] = useState<"1:1" | "9:16" | "16:9">("1:1");

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setOriginalImage(url);
    setCroppedImage(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const previewImage = croppedImage || originalImage;

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#F6F8FC] text-slate-900">
      <section className="grid h-full grid-cols-[360px_1fr] gap-6 p-6
        max-xl:grid-cols-[320px_1fr]
        max-lg:grid-cols-[300px_1fr]">

        {/* LEFT */}
        <aside className="flex h-full flex-col gap-4">

          {/* Base Image */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h3 className="mb-2 text-sm font-medium text-slate-700">
              Base Image
            </h3>

            <div
              onClick={() => !previewImage && fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="group relative h-32 cursor-pointer overflow-hidden
                rounded-xl border-2 border-dashed border-slate-300
                bg-slate-50 transition hover:bg-slate-100"
            >
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-sm text-slate-400">
                    Drop image or click to upload
                  </span>
                </div>
              )}

              {previewImage && (
                <>
                  <div className="absolute inset-0 bg-black/30 opacity-0 transition group-hover:opacity-100" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCrop(true);
                    }}
                    className="absolute bottom-2 right-2 rounded-lg bg-white/90
                      px-3 py-1 text-xs font-medium text-slate-700 shadow
                      opacity-0 transition group-hover:opacity-100"
                  >
                    ✂ Crop
                  </button>
                </>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
          </div>

          {/* PROMPT TXT COMPONENT */}
          <PromptTxtPanel />

          {/* Settings */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col gap-4">
            <h3 className="text-sm font-medium text-slate-700">
              Settings
            </h3>

            <div>
              <p className="mb-1 text-xs text-slate-500">
                Number of Images
              </p>
              <div className="flex gap-2">
                {["10", "20", "40"].map((n) => (
                  <span
                    key={n}
                    className="rounded-lg bg-slate-100 px-4 py-2 text-xs text-slate-600"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs text-slate-500">
                Ratio
              </p>
              <div className="flex gap-2">
                {["1:1", "9:16", "16:9"].map((r) => (
                  <span
                    key={r}
                    onClick={() => setRatio(r as any)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium
                      ${ratio === r
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <button className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-semibold text-white">
              ✦ Generate
            </button>
          </div>
        </aside>

        {/* RIGHT */}
        <section className="flex h-full items-center justify-center rounded-2xl bg-white border border-slate-200">
          <div className="text-center text-slate-400">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
              🖼️
            </div>
            <p className="text-sm">
              Your generated images will appear here
            </p>
          </div>
        </section>
      </section>

      {/* Crop Modal */}
      {showCrop && originalImage && (
        <ImageCropModal
          image={originalImage}
          ratio={ratio}
          onCancel={() => setShowCrop(false)}
          onApply={(cropped) => {
            setCroppedImage(cropped);
            setShowCrop(false);
          }}
        />
      )}
    </main>
  );
}
