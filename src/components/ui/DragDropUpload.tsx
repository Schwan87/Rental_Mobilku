"use client";

import { useState } from "react";
import { UploadCloud, CheckCircle2, Image as ImageIcon, X } from "lucide-react";

interface DragDropUploadProps {
  label: string;
  onFileSelect: (fileName: string) => void;
  accept?: string;
}

export default function DragDropUpload({ label, onFileSelect, accept = "image/*" }: DragDropUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    onFileSelect(file.name);
    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const removeFile = () => {
    setFileName(null);
    setPreviewUrl(null);
    onFileSelect("");
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-300">{label}</label>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-4 text-center transition-all cursor-pointer ${
          dragActive
            ? "border-blue-500 bg-blue-500/10"
            : fileName
            ? "border-emerald-500/50 bg-emerald-500/5"
            : "border-slate-800 bg-slate-900/60 hover:border-slate-700"
        }`}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        {fileName ? (
          <div className="flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3 min-w-0">
              {previewUrl ? (
                <div className="w-10 h-10 rounded-lg overflow-hidden relative shrink-0 border border-slate-700">
                  <img src={previewUrl} alt="preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{fileName}</p>
                <span className="text-[10px] text-emerald-400">Berkas Terpasang</span>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white shrink-0 z-10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-1.5 pointer-events-none">
            <UploadCloud className="w-7 h-7 text-blue-400 mx-auto" />
            <p className="text-xs font-medium text-slate-300">
              Tarik & Lepas foto di sini atau <span className="text-blue-400 font-bold">Pilih Berkas</span>
            </p>
            <p className="text-[10px] text-slate-500">Format disarankan JPG, PNG (Max 5MB)</p>
          </div>
        )}
      </div>
    </div>
  );
}
