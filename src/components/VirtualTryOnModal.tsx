'use client';

import React, { useState, useRef } from 'react';
import GarmentMockup, {
  FabricFinish,
  FontStyleKey,
  GarmentShape,
  PatternStyleKey,
  PlacementKey,
  SleeveLength,
  TechniqueKey,
} from './GarmentMockup';
import {
  X,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  UserCheck,
  SlidersHorizontal,
  Move,
  RotateCcw,
  Loader2,
  Sun,
  Moon,
} from 'lucide-react';

interface VirtualTryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  garmentConfig: {
    name: string;
    shape: GarmentShape;
    bodyColor: string;
    sleeveColor: string;
    accentColor: string;
    patternStyle: PatternStyleKey;
    sleeveLength: SleeveLength;
    hasPocket: boolean;
    fabricFinish: FabricFinish;
    placement: PlacementKey;
    technique: TechniqueKey;
    logoScale: number;
    logoRotation: number;
    logoBackdrop: 'patch' | 'transparent';
    uploadedLogo: string | null;
    brandText: string;
    textColor: string;
    fontStyle: FontStyleKey;
  };
  onRequestQuote: () => void;
}

interface FaceBoxPct {
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

interface VerificationResult {
  isHuman: boolean;
  reason: string;
  confidenceLabel: string;
  croppedHeadUrl?: string;
  skinHex?: string;
}

/**
 * Crops the detected head/face, suppresses uniform background pixels around the edges,
 * and applies a clean anatomical head-and-neck alpha mask.
 */
function createCroppedHeadDataUrl(imgEl: HTMLImageElement, box: FaceBoxPct): { url: string; skinHex: string } {
  const nw = imgEl.naturalWidth;
  const nh = imgEl.naturalHeight;

  const padX = box.wPct * 0.22;
  const padTop = box.hPct * 0.48;
  const padBottom = box.hPct * 0.34;

  const sx = Math.max(0, (box.xPct - padX) * nw);
  const sy = Math.max(0, (box.yPct - padTop) * nh);
  const sw = Math.min(nw - sx, (box.wPct + padX * 2) * nw);
  const sh = Math.min(nh - sy, (box.hPct + padTop + padBottom) * nh);

  const outW = 240;
  const outH = 290;
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { url: '', skinHex: '#d4a373' };

  ctx.drawImage(imgEl, sx, sy, sw, sh, 0, 0, outW, outH);

  const imgData = ctx.getImageData(0, 0, outW, outH);
  const d = imgData.data;

  // Sample outer top-left & top-right corner color as background reference
  const samplePixel = (px: number, py: number) => {
    const i = (py * outW + px) * 4;
    return [d[i], d[i + 1], d[i + 2]];
  };
  const c1 = samplePixel(6, 6);
  const c2 = samplePixel(outW - 7, 6);
  const bgR = (c1[0] + c2[0]) / 2;
  const bgG = (c1[1] + c2[1]) / 2;
  const bgB = (c1[2] + c2[2]) / 2;

  // Also compute average skin tone in center of face for seamless neck fill
  let skinR = 0;
  let skinG = 0;
  let skinB = 0;
  let skinCount = 0;

  for (let y = 0; y < outH; y++) {
    for (let x = 0; x < outW; x++) {
      const i = (y * outW + x) * 4;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];

      // Elliptical distance from head center
      const nx = (x - outW * 0.5) / (outW * 0.42);
      const ny = (y - outH * 0.46) / (outH * 0.44);
      const dist = Math.sqrt(nx * nx + ny * ny);

      // Sample center skin
      if (dist < 0.45) {
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        if (cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173) {
          skinR += r;
          skinG += g;
          skinB += b;
          skinCount++;
        }
      }

      // Softly fade pixels near outer border that match the sampled wall color
      const bgDist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);
      let alpha = 255;

      if (dist > 0.98) {
        alpha = 0;
      } else if (dist > 0.72) {
        const edgeFade = 1 - (dist - 0.72) / 0.26;
        alpha = Math.round(255 * Math.max(0, Math.min(1, edgeFade)));
      }

      if (dist > 0.52 && bgDist < 48) {
        const bgFade = Math.max(0, (bgDist - 18) / 30);
        alpha = Math.min(alpha, Math.round(255 * bgFade));
      }

      d[i + 3] = alpha;
    }
  }

  ctx.putImageData(imgData, 0, 0);

  const avgHex =
    skinCount > 10
      ? `#${[skinR, skinG, skinB]
          .map((v) =>
            Math.max(0, Math.min(255, Math.round(v / skinCount)))
              .toString(16)
              .padStart(2, '0')
          )
          .join('')}`
      : '#d4a373';

  return { url: canvas.toDataURL('image/png'), skinHex: avgHex };
}

/**
 * Detects a human face in the uploaded photo and auto-crops the head/face onto the dress.
 */
async function verifyAndCropHuman(imgEl: HTMLImageElement): Promise<VerificationResult> {
  if (imgEl.naturalWidth < 180 || imgEl.naturalHeight < 180) {
    return {
      isHuman: false,
      reason: 'Image resolution is too small. Please upload a clear photo (at least 200x200px).',
      confidenceLabel: 'Low Resolution',
    };
  }

  // 1. Try native browser FaceDetector API if supported
  if (typeof window !== 'undefined' && 'FaceDetector' in window) {
    try {
      const Detector = (
        window as unknown as {
          FaceDetector: new (opts?: { fastMode?: boolean; maxDetectedFaces?: number }) => {
            detect: (img: HTMLImageElement) => Promise<Array<{ boundingBox: DOMRectReadOnly }>>;
          };
        }
      ).FaceDetector;
      const detector = new Detector({ fastMode: true, maxDetectedFaces: 3 });
      const faces = await detector.detect(imgEl);
      if (faces.length > 0) {
        const f = faces[0].boundingBox;
        const box: FaceBoxPct = {
          xPct: f.left / imgEl.naturalWidth,
          yPct: f.top / imgEl.naturalHeight,
          wPct: f.width / imgEl.naturalWidth,
          hPct: f.height / imgEl.naturalHeight,
        };
        const { url, skinHex } = createCroppedHeadDataUrl(imgEl, box);
        return {
          isHuman: true,
          reason: 'Face detected, background cleaned, and fitted onto your customized uniform.',
          confidenceLabel: 'Face Auto-Fitted',
          croppedHeadUrl: url,
          skinHex,
        };
      }
    } catch {
      // Fall through to YCbCr skin-tone detection
    }
  }

  // 2. YCbCr skin-tone face bounding box fallback (ignores yellow/colored backgrounds)
  const canvas = document.createElement('canvas');
  const w = 160;
  const h = 160;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { isHuman: false, reason: 'Could not process image.', confidenceLabel: 'Error' };
  }

  ctx.drawImage(imgEl, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  let upperSkinPixels = 0;
  let upperTotal = 0;
  let totalSkinPixels = 0;
  let minX = w;
  let maxX = 0;
  let minY = h;
  let maxY = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      const isSkin = r > 55 && g > 35 && b > 20 && cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173;

      if (isSkin) totalSkinPixels++;
      if (y >= h * 0.06 && y <= h * 0.68 && x >= w * 0.18 && x <= w * 0.82) {
        upperTotal++;
        if (isSkin) {
          upperSkinPixels++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }

  const upperRatio = upperTotal > 0 ? upperSkinPixels / upperTotal : 0;
  const overallRatio = totalSkinPixels / (w * h);

  if ((upperRatio >= 0.035 || overallRatio >= 0.045) && maxX > minX && maxY > minY) {
    const box: FaceBoxPct = {
      xPct: minX / w,
      yPct: minY / h,
      wPct: Math.max(0.18, (maxX - minX) / w),
      hPct: Math.max(0.22, (maxY - minY) / h),
    };
    const { url, skinHex } = createCroppedHeadDataUrl(imgEl, box);
    return {
      isHuman: true,
      reason: 'Human face verified, background cleaned, and fitted onto your uniform.',
      confidenceLabel: 'Face Auto-Fitted',
      croppedHeadUrl: url,
      skinHex,
    };
  }

  return {
    isHuman: false,
    reason: 'No human face detected in this photo. Please upload a clear front-facing photo of a person.',
    confidenceLabel: 'Verification Failed',
  };
}

export default function VirtualTryOnModal({
  isOpen,
  onClose,
  garmentConfig,
  onRequestQuote,
}: VirtualTryOnModalProps) {
  const [croppedHead, setCroppedHead] = useState<string | null>(null);
  const [skinToneHex, setSkinToneHex] = useState<string>('#d4a373');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verification, setVerification] = useState<VerificationResult | null>(null);

  const [headPos, setHeadPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [headScale, setHeadScale] = useState<number>(100);
  const [headTilt, setHeadTilt] = useState<number>(0);
  const [studioTheme, setStudioTheme] = useState<'light' | 'dark'>('light');
  const [previewColor, setPreviewColor] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const draggingRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  if (!isOpen) return null;

  const isBottom = garmentConfig.shape === 'pants' || garmentConfig.shape === 'shorts';
  const activeBodyColor = previewColor || garmentConfig.bodyColor;
  const activeSleeveColor =
    previewColor && garmentConfig.sleeveColor === garmentConfig.bodyColor
      ? previewColor
      : garmentConfig.sleeveColor;

  const quickColors = ['#1e3a8a', '#0f172a', '#f8fafc', '#064e3b', '#7f1d1d', '#E2B027'];

  const processPhoto = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setVerification({
        isHuman: false,
        reason: 'Please upload a valid image file (JPG, PNG, WEBP).',
        confidenceLabel: 'Invalid File',
      });
      return;
    }

    setIsVerifying(true);
    setVerification(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const img = new Image();
      img.onload = async () => {
        const result = await verifyAndCropHuman(img);
        setIsVerifying(false);
        setVerification(result);
        if (result.isHuman && result.croppedHeadUrl) {
          setCroppedHead(result.croppedHeadUrl);
          if (result.skinHex) setSkinToneHex(result.skinHex);
          setHeadPos({ x: 0, y: 0 });
          setHeadScale(100);
          setHeadTilt(0);
        } else {
          setCroppedHead(null);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processPhoto(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processPhoto(e.dataTransfer.files[0]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: headPos.x,
      origY: headPos.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    setHeadPos({
      x: Math.max(-60, Math.min(60, draggingRef.current.origX + (e.clientX - draggingRef.current.startX))),
      y: Math.max(-50, Math.min(50, draggingRef.current.origY + (e.clientY - draggingRef.current.startY))),
    });
  };

  const handlePointerUp = () => {
    draggingRef.current = null;
  };

  const resetAlignment = () => {
    setHeadPos({ x: 0, y: 0 });
    setHeadScale(100);
    setHeadTilt(0);
    setPreviewColor(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-2xl text-slate-900 my-auto max-h-[94vh] overflow-y-auto">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          aria-label="Close virtual try-on preview"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1 pr-10 pb-4 border-b border-slate-100">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-bold text-amber-900 uppercase tracking-wider">
            <UserCheck className="w-3.5 h-3.5 text-amber-600" />
            <span>Virtual Uniform Try-On • Smart Cutout</span>
          </div>
          <h3 className="text-lg sm:text-2xl font-bold text-slate-900">
            Preview Uniform on Your Face
          </h3>
          <p className="text-xs text-slate-500">
            Upload any human photo — we verify the face, clean the outer background, match the neck tone, and fit your customized <strong className="text-slate-800">{garmentConfig.name}</strong>.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Body */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left: Studio Stage with Cropped Face + Matched Neck + Full Customized Dress (7 cols) */}
          <div className="lg:col-span-7">
            {!croppedHead ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="h-[380px] sm:h-[460px] rounded-2xl border-2 border-dashed border-slate-300 hover:border-amber-500 bg-slate-50 hover:bg-amber-50/20 flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer group"
              >
                {isVerifying ? (
                  <div className="space-y-3">
                    <Loader2 className="w-10 h-10 text-amber-500 animate-spin mx-auto" />
                    <p className="text-sm font-bold text-slate-900">Verifying &amp; fitting face...</p>
                    <p className="text-xs text-slate-500">Cleaning background &amp; matching neck tone</p>
                  </div>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <UploadCloud className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      Click or Drag &amp; Drop Human Photo
                    </p>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs">
                      Face will be automatically cropped, background cleaned, and placed onto your customized dress.
                    </p>
                    {verification && !verification.isHuman && (
                      <div className="mt-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 max-w-sm">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span className="text-left">{verification.reason}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div
                className={`relative h-[410px] sm:h-[490px] rounded-2xl overflow-hidden border flex items-end justify-center shadow-inner select-none pb-4 transition-colors duration-300 ${
                  studioTheme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
                style={{
                  backgroundColor: studioTheme === 'dark' ? '#0f172a' : '#f8fafc',
                  backgroundImage:
                    studioTheme === 'dark'
                      ? 'radial-gradient(#334155 1px, transparent 1px)'
                      : 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              >
                {/* Top Left: Verified Badge */}
                <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold shadow">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{verification?.confidenceLabel || 'Face Auto-Fitted'}</span>
                </div>

                {/* Top Right: Studio Backdrop Toggle + Drag Hint */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setStudioTheme(studioTheme === 'light' ? 'dark' : 'light')}
                    className="p-1.5 rounded-full bg-white/95 text-slate-700 border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50"
                    title="Switch studio backdrop"
                  >
                    {studioTheme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                  </button>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-slate-700 border border-slate-200 text-[10px] font-semibold shadow-sm">
                    <Move className="w-3 h-3 text-amber-600" />
                    <span>Drag face</span>
                  </div>
                </div>

                {/* Composite Person Container: Auto-Cropped Face + Skin-Matched Neck + Full Dress */}
                <div className="relative flex flex-col items-center justify-end w-full max-w-[330px]">
                  {!isBottom && (
                    <div
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      className="relative z-[5] -mb-11 sm:-mb-12 flex flex-col items-center cursor-grab active:cursor-grabbing"
                      style={{
                        transform: `translate(${headPos.x}px, ${headPos.y}px) scale(${headScale / 100}) rotate(${headTilt}deg)`,
                      }}
                    >
                      <img
                        src={croppedHead}
                        alt="Auto-Cropped Face"
                        className="w-24 sm:w-28 h-auto object-contain pointer-events-none drop-shadow-md relative z-10"
                      />
                      {/* Seamless Skin-Matched Neck Base tucked inside the collar */}
                      <div
                        className="w-11 h-8 -mt-5 rounded-b-xl shadow-inner relative z-0"
                        style={{
                          background: `linear-gradient(180deg, ${skinToneHex} 0%, rgba(0,0,0,0.22) 100%)`,
                          backgroundColor: skinToneHex,
                        }}
                      />
                    </div>
                  )}

                  {/* Full Customized Dress */}
                  <div className="relative z-10 w-[260px] sm:w-[295px]">
                    <GarmentMockup
                      shape={garmentConfig.shape}
                      view="front"
                      bodyColor={activeBodyColor}
                      sleeveColor={activeSleeveColor}
                      accentColor={garmentConfig.accentColor}
                      patternStyle={garmentConfig.patternStyle}
                      sleeveLength={garmentConfig.sleeveLength}
                      hasPocket={garmentConfig.hasPocket}
                      fabricFinish={garmentConfig.fabricFinish}
                      placement={garmentConfig.placement === 'back' ? 'chest' : garmentConfig.placement}
                      technique={garmentConfig.technique}
                      logoScale={garmentConfig.logoScale}
                      logoRotation={garmentConfig.logoRotation}
                      logoBackdrop={garmentConfig.logoBackdrop}
                      uploadedLogo={garmentConfig.uploadedLogo}
                      brandText={garmentConfig.brandText}
                      textColor={garmentConfig.textColor}
                      fontStyle={garmentConfig.fontStyle}
                      zoomed={false}
                      dragOffset={{ x: 0, y: 0 }}
                      onDragOffsetChange={() => {}}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Verification Status, Quick Color & Face Fit Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-600" />
                  <span>Face &amp; Collar Fit Controls</span>
                </span>
                {croppedHead && (
                  <button
                    type="button"
                    onClick={resetAlignment}
                    className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Fit</span>
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                    <span>Face Size</span>
                    <span className="font-mono">{headScale}%</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={145}
                    value={headScale}
                    disabled={!croppedHead}
                    onChange={(e) => setHeadScale(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                    <span>Head Tilt</span>
                    <span className="font-mono">{headTilt}°</span>
                  </div>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    value={headTilt}
                    disabled={!croppedHead}
                    onChange={(e) => setHeadTilt(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                  />
                </div>

                {croppedHead && (
                  <div className="pt-1 border-t border-slate-200/80 space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-600 block">
                      Quick Test Dress Color
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {quickColors.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setPreviewColor(hex)}
                          style={{ backgroundColor: hex }}
                          className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                            activeBodyColor === hex ? 'border-slate-900 scale-115 shadow-xs' : 'border-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {verification?.isHuman && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{verification.reason}</span>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
              >
                {croppedHead ? 'Upload Another Human Photo' : 'Select Human Photo'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote();
                }}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Order Sample of This Design</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
