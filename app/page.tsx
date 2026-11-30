"use client";

import { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Upload, Sparkles, X, ImageIcon } from "lucide-react";

// ── Floating Background Elements ───────────────────────────────────────────

function FloatingElements() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Golden Hearts — kept near edges & scaled down on small screens */}
      <svg
        className="absolute top-[5%] left-[3%] sm:top-[8%] sm:left-[5%] w-6 h-6 sm:w-10 sm:h-10 animate-float opacity-10 sm:opacity-20"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animationDelay: "0s" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="url(#goldGrad1)"
        />
        <defs>
          <linearGradient id="goldGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d4a855" />
            <stop offset="100%" stopColor="#f5d47a" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="absolute top-[12%] right-[3%] sm:top-[15%] sm:right-[8%] w-5 h-5 sm:w-8 sm:h-8 animate-float-reverse opacity-10 sm:opacity-15"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animationDelay: "2s" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="url(#goldGrad2)"
        />
        <defs>
          <linearGradient id="goldGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5d47a" />
            <stop offset="100%" stopColor="#d4a855" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="hidden sm:block absolute bottom-[25%] left-[12%] w-6 h-6 animate-float-slow opacity-15"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animationDelay: "4s" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="#d4a855"
        />
      </svg>

      <svg
        className="absolute top-[55%] right-[2%] sm:top-[50%] sm:right-[4%] w-5 h-5 sm:w-7 sm:h-7 animate-float opacity-10"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animationDelay: "6s" }}
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="#f5d47a"
        />
      </svg>

      {/* Ruby Crystals (faceted diamond shapes) */}
      <svg
        className="hidden sm:block absolute top-[20%] left-[75%] w-12 h-12 animate-crystal-rotate opacity-15"
        viewBox="0 0 40 50"
        fill="none"
        style={{ animationDelay: "1s" }}
      >
        <polygon points="20,0 40,18 32,50 8,50 0,18" fill="url(#rubyGrad1)" />
        <polygon
          points="20,0 40,18 20,50 0,18"
          fill="url(#rubyGrad2)"
          opacity="0.6"
        />
        <line
          x1="20"
          y1="0"
          x2="20"
          y2="50"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.5"
        />
        <line
          x1="0"
          y1="18"
          x2="40"
          y2="18"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.5"
        />
        <defs>
          <linearGradient id="rubyGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c2185b" />
            <stop offset="50%" stopColor="#9b1b30" />
            <stop offset="100%" stopColor="#6e1023" />
          </linearGradient>
          <linearGradient id="rubyGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e91e63" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#880e4f" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="absolute bottom-[8%] right-[4%] sm:bottom-[15%] sm:right-[15%] w-6 h-8 sm:w-9 sm:h-11 animate-float-reverse opacity-10 sm:opacity-15"
        viewBox="0 0 40 50"
        fill="none"
        style={{ animationDelay: "3s" }}
      >
        <polygon points="20,0 40,18 32,50 8,50 0,18" fill="url(#rubyGrad3)" />
        <polygon
          points="20,0 28,18 20,50 12,18"
          fill="rgba(255,255,255,0.08)"
        />
        <defs>
          <linearGradient id="rubyGrad3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e91e63" />
            <stop offset="100%" stopColor="#7a1527" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="absolute bottom-[10%] left-[2%] sm:top-[65%] sm:left-[3%] w-6 h-8 sm:w-8 sm:h-10 animate-float opacity-10"
        viewBox="0 0 40 50"
        fill="none"
        style={{ animationDelay: "5s" }}
      >
        <polygon points="20,0 40,18 32,50 8,50 0,18" fill="#9b1b30" />
        <polygon points="20,0 40,18 20,25" fill="rgba(255,255,255,0.1)" />
      </svg>

      {/* Tiny twinkling dots */}
      <div
        className="hidden sm:block absolute top-[30%] left-[40%] w-1.5 h-1.5 rounded-full bg-amber-300 animate-twinkle"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="hidden sm:block absolute top-[45%] left-[60%] w-1 h-1 rounded-full bg-amber-200 animate-twinkle"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute top-[70%] left-[10%] sm:left-[30%] w-1.5 h-1.5 rounded-full bg-rose-300 animate-twinkle opacity-60 sm:opacity-100"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="absolute top-[12%] left-[50%] w-1 h-1 rounded-full bg-amber-300 animate-twinkle opacity-60 sm:opacity-100"
        style={{ animationDelay: "3.5s" }}
      />
      <div
        className="absolute top-[85%] left-[70%] w-1 h-1 rounded-full bg-rose-200 animate-twinkle opacity-60 sm:opacity-100"
        style={{ animationDelay: "4.5s" }}
      />
    </div>
  );
}

// ── Loading Animation ──────────────────────────────────────────────────────

function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-8 sm:py-12 px-2 text-center animate-fade-in-up">
      <div className="loading-crystal mb-5 sm:mb-6">
        <svg
          className="w-12 h-12 sm:w-16 sm:h-16 animate-heart-beat"
          viewBox="0 0 40 50"
          fill="none"
        >
          <polygon points="20,0 40,18 32,50 8,50 0,18" fill="url(#loadRuby)" />
          <polygon
            points="20,0 40,18 20,50 0,18"
            fill="url(#loadRuby2)"
            opacity="0.5"
          />
          <polygon
            points="20,0 28,18 20,30 12,18"
            fill="rgba(255,255,255,0.15)"
          />
          <defs>
            <linearGradient id="loadRuby" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e91e63" />
              <stop offset="50%" stopColor="#c2185b" />
              <stop offset="100%" stopColor="#9b1b30" />
            </linearGradient>
            <linearGradient id="loadRuby2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f48fb1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#880e4f" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <p
        className="text-base sm:text-lg font-medium"
        style={{
          fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
          color: "var(--gold-shimmer)",
        }}
      >
        Decoding your handwriting&apos;s secrets…
      </p>
      <p
        className="text-xs sm:text-sm mt-1.5 sm:mt-2"
        style={{ color: "var(--text-secondary)" }}
      >
        Our AI graphologist is analyzing your personality
      </p>
    </div>
  );
}

// ── Main Page Component ────────────────────────────────────────────────────

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    const name = file.name.toLowerCase();
    const hasAllowedExt =
      name.endsWith(".jpg") ||
      name.endsWith(".jpeg") ||
      name.endsWith(".png") ||
      name.endsWith(".webp");

    if (!allowed.includes(file.type) && !hasAllowedExt) {
      setError("Please upload a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File too large. Maximum size is 10MB.");
      return;
    }
    setError(null);
    setResult(null);
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave() {
    setDragActive(false);
  }

  function clearFile() {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function compressImage(file: File): Promise<File> {
    return new Promise((resolve) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const MAX_WIDTH = 1024;
        let { width, height } = img;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            const compressed = new File(
              [blob],
              file.name.replace(/\.[^.]+$/, ".jpg"),
              { type: "image/jpeg" }
            );
            resolve(compressed);
          },
          "image/jpeg",
          0.8
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      };

      img.src = objectUrl;
    });
  }

  async function analyzeHandwriting() {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const optimizedFile = await compressImage(selectedFile);
      const formData = new FormData();
      formData.append("image", optimizedFile);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Analysis failed. Please try again.");
      } else {
        setResult(data.result);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-aura relative min-h-screen w-full overflow-x-hidden">
      <FloatingElements />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-3.5 sm:px-6 py-7 sm:py-14">
        {/* ── Header ──────────────────────────────────────── */}
        <header className="text-center mb-6 sm:mb-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-4">
            <Sparkles
              className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              style={{ color: "var(--gold)" }}
            />
            <span
              className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] font-medium"
              style={{ color: "var(--gold)" }}
            >
              AI Graphology
            </span>
            <Sparkles
              className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              style={{ color: "var(--gold)" }}
            />
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 sm:mb-3 leading-tight"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              background:
                "linear-gradient(135deg, #f5d47a 0%, #d4a855 40%, #faecc8 60%, #d4a855 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            AuraScript
          </h1>

          <p
            className="text-sm sm:text-base md:text-lg max-w-md mx-auto px-2 leading-relaxed"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif",
              color: "var(--text-secondary)",
              fontWeight: 400,
            }}
          >
            Upload your handwriting &amp; unveil the hidden personality
            archetype written in your strokes
          </p>
        </header>

        {/* ── Upload Card ─────────────────────────────────── */}
        <div
          className="glass-card p-4 sm:p-8 mb-6 sm:mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          {/* Dropzone */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Upload handwriting image"
            className={`dropzone rounded-xl p-5 sm:p-8 text-center transition-all ${
              dragActive ? "active" : ""
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFile(e.target.files[0]);
              }}
            />

            {preview ? (
              <div className="w-full">
                <div className="image-preview-container mx-auto w-full max-w-sm mb-3 sm:mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt="Handwriting preview" />
                </div>
                <p
                  className="text-xs sm:text-sm truncate max-w-full px-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {selectedFile?.name}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearFile();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 mt-3 text-xs sm:text-sm px-4 py-2 min-h-[38px] rounded-full transition-colors active:scale-95"
                  style={{
                    color: "var(--rose-blush)",
                    background: "rgba(155, 27, 48, 0.25)",
                    border: "1px solid rgba(155, 27, 48, 0.4)",
                  }}
                >
                  <X className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-3 sm:mb-4 flex items-center justify-center"
                  style={{
                    background: "rgba(212, 168, 85, 0.1)",
                    border: "1px solid rgba(212, 168, 85, 0.2)",
                  }}
                >
                  <Upload
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    style={{ color: "var(--gold)" }}
                  />
                </div>
                <p
                  className="text-base sm:text-lg mb-1 font-medium"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', serif",
                    color: "var(--text-primary)",
                  }}
                >
                  Tap or drop your handwriting here
                </p>
                <p
                  className="text-xs sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  JPG, PNG, WebP · Max 10MB
                </p>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-4 px-3.5 sm:px-4 py-3 rounded-lg text-xs sm:text-sm break-words animate-fade-in-up"
              style={{
                background: "rgba(155, 27, 48, 0.18)",
                border: "1px solid rgba(155, 27, 48, 0.35)",
                color: "var(--rose-blush)",
              }}
            >
              {error}
            </div>
          )}

          {/* Analyze Button — thumb-friendly 48px+ tap target */}
          <button
            type="button"
            onClick={analyzeHandwriting}
            disabled={!selectedFile || loading}
            className="btn-shimmer w-full min-h-[48px] mt-5 sm:mt-6 py-3.5 px-5 sm:px-6 rounded-xl text-white font-semibold text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="31.4 31.4"
                    strokeDashoffset="10"
                  />
                </svg>
                Analyzing…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 shrink-0" />
                Analyze Handwriting
              </>
            )}
          </button>
        </div>

        {/* ── Loading State ───────────────────────────────── */}
        {loading && (
          <div className="glass-card p-4 sm:p-6 mb-6 sm:mb-8">
            <LoadingAnimation />
          </div>
        )}

        {/* ── Result Card ─────────────────────────────────── */}
        {result && !loading && (
          <div
            className="glass-card-result p-4 sm:p-8 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <ImageIcon
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                style={{ color: "var(--gold)" }}
              />
              <h2
                className="text-lg sm:text-xl font-semibold"
                style={{
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', serif",
                  color: "var(--gold-shimmer)",
                }}
              >
                Your Personality Reading
              </h2>
            </div>
            <div className="markdown-result">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* ── Footer ──────────────────────────────────────── */}
        <footer className="text-center mt-8 sm:mt-12 pb-6 sm:pb-8 px-2">
          <p
            className="text-[11px] sm:text-xs"
            style={{ color: "rgba(240, 192, 204, 0.45)" }}
          >
            AuraScript · AI-powered graphology · For entertainment &amp;
            self-reflection
          </p>
        </footer>
      </div>
    </main>
  );
}
