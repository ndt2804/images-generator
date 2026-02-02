"use client";

import Cropper from "react-easy-crop";
import { useState } from "react";

type Props = {
    image: string;
    ratio: "1:1" | "9:16" | "16:9";
    onCancel: () => void;
    onApply: (croppedImage: string) => void;
};

const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = url;
    });

async function getCroppedImg(imageSrc: string, crop: any) {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        crop.width,
        crop.height
    );

    return new Promise<string>((resolve) => {
        canvas.toBlob((blob) => {
            if (!blob) return;
            resolve(URL.createObjectURL(blob));
        }, "image/jpeg");
    });
}

export default function ImageCropModal({
    image,
    ratio,
    onCancel,
    onApply,
}: Props) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/60"
                onClick={onCancel}
            />

            {/* Modal */}
            <div className="relative z-10 w-[820px] rounded-2xl bg-white p-6 shadow-xl">
                <h3 className="mb-4 text-sm font-semibold text-slate-700">
                    Crop Image ({ratio})
                </h3>

                {/* Cropper */}
                <div className="relative h-[440px] w-full overflow-hidden rounded-xl bg-black">
                    <Cropper
                        image={image}
                        crop={crop}
                        zoom={zoom}
                        aspect={
                            ratio === "1:1" ? 1 : ratio === "9:16" ? 9 / 16 : 16 / 9
                        }
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
                    />
                </div>

                {/* Zoom */}
                <div className="mt-4 flex items-center gap-3">
                    <span className="text-xs text-slate-500">Zoom</span>
                    <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.1}
                        value={zoom}
                        onChange={(e) => setZoom(+e.target.value)}
                        className="w-full"
                    />
                </div>

                {/* Actions */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={async () => {
                            if (!croppedAreaPixels) return;
                            const cropped = await getCroppedImg(
                                image,
                                croppedAreaPixels
                            );
                            onApply(cropped);
                        }}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
                    >
                        Apply Crop
                    </button>
                </div>
            </div>
        </div>
    );
}
