"use client";

import { useState } from "react";

export default function PromptTxtPanel() {
    const [fileName, setFileName] = useState<string | null>(null);
    const [promptText, setPromptText] = useState("");
    const [showModal, setShowModal] = useState(false);

    const handleFile = (file: File) => {
        if (!file.name.endsWith(".txt")) return;

        const reader = new FileReader();
        reader.onload = () => {
            setFileName(file.name);
            setPromptText(reader.result as string);
        };
        reader.readAsText(file);
    };

    return (
        <>
            {/* PANEL */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                    <h3 className="text-sm font-medium text-slate-700">
                        Prompt
                    </h3>

                    {fileName && (
                        <button
                            onClick={() => setShowModal(true)}
                            className="text-xs font-medium text-blue-600 hover:underline"
                        >
                            View
                        </button>
                    )}
                </div>

                <div className="h-24 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-500 overflow-hidden">
                    {promptText
                        ? promptText.split("\n")[0] || "—"
                        : "Drop prompt file (.txt) to load prompts"}
                </div>

                <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files[0];
                        if (file) handleFile(file);
                    }}
                    onClick={() => {
                        const input = document.createElement("input");
                        input.type = "file";
                        input.accept = ".txt";
                        input.onchange = (e: any) => {
                            const file = e.target.files?.[0];
                            if (file) handleFile(file);
                        };
                        input.click();
                    }}
                    className="cursor-pointer rounded-xl border-2 border-dashed
            border-blue-300 bg-blue-50/60 p-3 text-center transition hover:bg-blue-50"
                >
                    <p className="text-sm font-medium text-blue-600">
                        Drag & drop prompt file (.txt)
                    </p>
                    <p className="text-xs text-blue-500/70">
                        Or click to upload
                    </p>
                </div>
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setShowModal(false)}
                    />

                    <div className="relative z-10 w-[720px] max-h-[80vh]
            rounded-2xl bg-white p-6 shadow-xl flex flex-col">
                        <div className="mb-3 flex justify-between items-center">
                            <h3 className="text-sm font-semibold text-slate-700">
                                {fileName}
                            </h3>
                            <span className="text-xs text-slate-400">
                                {promptText.split("\n").filter(Boolean).length} prompts
                            </span>
                        </div>

                        <textarea
                            value={promptText}
                            onChange={(e) => setPromptText(e.target.value)}
                            className="flex-1 resize-none rounded-xl border border-slate-200
                bg-slate-50 p-4 text-sm text-slate-700 outline-none
                focus:ring-2 focus:ring-blue-500"
                        />

                        <div className="mt-4 flex justify-end gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
