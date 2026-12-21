import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, FileUp, Clock, Check, Copy, Trash2, Plus, 
  Loader2, AlertCircle, Share2, CornerDownRight, RefreshCcw, QrCode
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { formatBytes } from "../lib/format";
import { getFileIconComponent } from "../lib/fileIcon";
import { UploadResponse } from "../types";

interface UploadSectionProps {
  onUploadSuccess: () => void;
}

type ExpirationOption = "5" | "15" | "60" | "1440" | "once";

export default function UploadSection({ onUploadSuccess }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [duration, setDuration] = useState<ExpirationOption>("15");
  const [dragActive, setDragActive] = useState(false);
  
  // Progress & States
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResponse | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop handlers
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
      const droppedFile = e.dataTransfer.files[0];
      // File size validation (100MB limit matching server)
      if (droppedFile.size > 100 * 1024 * 1024) {
        setError("File size exceeds the 100MB temporary transfer limit.");
        return;
      }
      setFile(droppedFile);
      setError(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 100 * 1024 * 1024) {
        setError("File size exceeds the 100MB temporary transfer limit.");
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Real Upload with progress monitoring
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError(null);

    const formData = new FormData();
    formData.append("file", file, file.name);
    formData.append("duration", duration);

    // Native AJAX execution to preserve high-fidelity file upload progress updates
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload", true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentCalculated = Math.round((event.loaded / event.total) * 100);
        setProgress(percentCalculated);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      try {
        const resData = JSON.parse(xhr.responseText);
        if (xhr.status === 201 && resData.success) {
          setResult(resData);
          onUploadSuccess(); // Update network status indicators
        } else {
          setError(resData.error || "A problem occurred while uploading your file.");
        }
      } catch (err) {
        setError("Failed to interpret the server response.");
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      setError("Network error occurred during transmission.");
    };

    xhr.send(formData);
  };

  // Delete/Revoke a transfer
  const handleRevoke = async () => {
    if (!result) return;
    setRevoking(true);
    try {
      const response = await fetch(`/api/delete/${result.key}`, {
        method: "POST",
      });
      const data = await response.json();
      if (data.success) {
        // Reset state
        setFile(null);
        setResult(null);
        onUploadSuccess();
      } else {
        setError(data.error || "Unable to cancel file transfer.");
      }
    } catch (err) {
      setError("Communication failure with the host server.");
    } finally {
      setRevoking(false);
    }
  };

  const copyToClipboard = (text: string, isLink: boolean) => {
    navigator.clipboard.writeText(text);
    if (isLink) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  const getFullDownloadUrl = (key: string) => {
    return `${window.location.origin}?key=${key}`;
  };

  const resetUploadForm = () => {
    setFile(null);
    setResult(null);
    setProgress(0);
    setError(null);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 w-full min-w-0">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="upload-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <form onSubmit={handleUploadSubmit} className="space-y-5 sm:space-y-6">
              
              {/* Drag Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={file ? undefined : triggerFileSelect}
                className={`relative border-2 border-dashed rounded-2xl p-5 sm:p-8 text-center transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
                  dragActive 
                    ? "border-indigo-600 bg-indigo-50 scale-[0.99] shadow-inner" 
                    : file 
                      ? "border-slate-200 bg-slate-50/50 cursor-default" 
                      : "border-slate-200 hover:border-indigo-400 bg-slate-50/30 hover:bg-slate-50/70"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {!file ? (
                  <div className="space-y-3.5 pointer-events-none">
                    <div className="mx-auto w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Upload className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Drag and drop your file here, or <span className="text-indigo-600 underline cursor-pointer hover:text-indigo-700 font-extrabold">browse</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-1.5 font-medium">
                        Any standard file format up to 100 MB
                      </p>
                    </div>
                  </div>
                ) : (
                  (() => {
                    const SelectedFileIcon = getFileIconComponent(file.type, file.name);
                    return (
                      <div className="w-full">
                        <div className="flex items-center gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-xl border border-slate-200 max-w-lg mx-auto shadow-xs text-left">
                          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 border border-indigo-100">
                            <SelectedFileIcon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-slate-800 truncate" title={file.name}>
                              {file.name}
                            </p>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">
                              {formatBytes(file.size)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFile(null);
                            }}
                            className="p-1.5 h-8 w-8 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer shrink-0 flex items-center justify-center"
                            title="Deselect"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Expiry Settings Row */}
              {file && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-3 bg-slate-50/55 border border-slate-200 p-4 rounded-xl text-left"
                >
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    Temporary Storage Lifespan
                  </label>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {[
                      { value: "5", label: "5 Min" },
                      { value: "15", label: "15 Min" },
                      { value: "60", label: "1 Hr" },
                      { value: "1440", label: "24 Hr" },
                      { value: "once", label: "Single" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDuration(opt.value as ExpirationOption)}
                        className={`py-2 px-1 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                          duration === opt.value
                            ? "bg-indigo-600 border-indigo-500 text-white shadow-xs"
                            : "bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  
                  <p className="text-[10px] text-slate-400 font-medium italic leading-relaxed pt-1 flex items-start gap-1.5">
                    <CornerDownRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-300" />
                    {duration === "once" 
                      ? "File expires automatically after one full download, or within 1 hour if it sits stale."
                      : `The file link remains hostable for exactly ${duration} min(s) or until manually cancelled.`}
                  </p>
                </motion.div>
              )}

              {/* Error messages */}
              {error && (
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-rose-600 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>{error}</span>
                </div>
              )}

              {/* Action Buttons */}
              {file && (
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full h-11 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:from-slate-100 disabled:to-slate-200 disabled:text-slate-400 text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Transmitting File ({progress}%)</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 text-white" />
                      <span>Generate Secure Send Key</span>
                    </>
                  )}
                </button>
              )}

              {/* Uploading progress bar details */}
              {uploading && (
                <div className="space-y-2">
                  <div className="h-2 w-full bg-slate-100 border border-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-indigo-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                    <span>Transmitting pack data...</span>
                    <span>{progress}% Completed</span>
                  </div>
                </div>
              )}

            </form>
          </motion.div>
        ) : (
          /* SUCCESS SCREEN DISPLAY */
          <motion.div
            key="upload-success"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <Check className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">Your File is Secured & Ready</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                Share this unique key or instant link. The recipient doesn't need an account.
              </p>
            </div>

            {/* Unique Key Code Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="relative bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs max-w-sm mx-auto"
            >
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                Unified Key Code
              </p>
              
              <div className="flex items-center justify-center gap-1 sm:gap-1.5 mb-1 bg-slate-100/50 p-2 sm:p-2.5 rounded-xl border border-slate-200">
                {result.key.split("").map((char, index) => (
                  <div 
                    key={index}
                    className="flex-1 max-w-10 h-10 sm:h-12 bg-white rounded-lg border border-slate-200 text-sm sm:text-lg font-mono font-black text-slate-950 flex items-center justify-center shadow-2xs"
                  >
                    {char}
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-3">
                <button
                  type="button"
                  onClick={() => copyToClipboard(result.key, false)}
                  className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 py-1.5 px-3.5 rounded-lg transition shadow-2xs cursor-pointer"
                >
                  {copiedKey ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                      <span className="text-emerald-700">Copied Code</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Instant Link Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="bg-slate-50/60 border border-slate-200 p-3.5 sm:p-4 rounded-xl text-left shadow-2xs animate-fade-in"
            >
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
                Instant Shareable Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={getFullDownloadUrl(result.key)}
                  className="bg-white text-slate-800 text-xs font-mono font-medium p-2.5 rounded-lg border border-slate-200 flex-1 min-w-0 shadow-2xs"
                />
                <button
                  onClick={() => copyToClipboard(getFullDownloadUrl(result.key), true)}
                  className="p-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg border border-indigo-100 transition-all shrink-0 cursor-pointer flex items-center justify-center h-9.5 w-9.5 shadow-2xs"
                  title="Copy Link URL"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-[10px] text-slate-400 mt-2.5 flex flex-wrap items-center gap-1.5 font-bold">
                <span>Uploaded:</span>
                {(() => {
                  const SuccessFileIcon = getFileIconComponent(result.file.mimetype, result.file.filename);
                  return <SuccessFileIcon className="w-3.5 h-3.5 text-indigo-500 shrink-0" />;
                })()}
                <span className="text-slate-700 truncate max-w-[160px] sm:max-w-[240px]" title={result.file.filename}>
                  {result.file.filename}
                </span>
                <span className="text-slate-300">•</span>
                <span className="font-mono text-slate-500 shrink-0">{formatBytes(result.file.size)}</span>
              </div>
            </motion.div>

            {/* Mobile QR Code Collapser */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-slate-50/55 border border-slate-200 rounded-xl overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setShowQr(!showQr)}
                className="w-full p-3.5 flex items-center justify-between text-left text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-indigo-600" />
                  <span>Scan Mobile QR Code</span>
                </div>
                <span className="text-[9px] bg-white border border-slate-200 text-slate-500 px-2.5 py-0.5 rounded-full font-mono font-semibold">
                  {showQr ? "HIDE" : "SHOW"}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {showQr && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-4 border-t border-slate-200 bg-white flex flex-col items-center justify-center space-y-3">
                      <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-center">
                        <QRCodeSVG
                          value={getFullDownloadUrl(result.key)}
                          size={135}
                          level="M"
                          includeMargin={false}
                          className="w-32 h-32"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium leading-relaxed max-w-[240px]">
                        Point your mobile camera at this QR code to access the secure file retrieve page directly on your phone.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Revoke and Actions footer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5 justify-center max-w-sm mx-auto"
            >
              <button
                onClick={resetUploadForm}
                className="flex-1 h-9.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5 text-slate-500" />
                <span>Upload Another</span>
              </button>

              <button
                onClick={handleRevoke}
                disabled={revoking}
                className="flex-1 h-9.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 disabled:opacity-50 font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                title="Cancel sharing and purge file immediately"
              >
                {revoking ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-500" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
                <span>Revoke Access</span>
              </button>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
