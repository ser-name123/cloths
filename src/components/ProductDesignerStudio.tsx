'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import GarmentMockup, { GarmentShape, ViewSide } from './GarmentMockup';
import { useCart } from '@/context/CartContext';
import CartDrawer from './CartDrawer';
import {
  Shirt,
  Type,
  UploadCloud,
  Sparkles,
  Layers,
  Bookmark,
  Undo2,
  Redo2,
  Download,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  ShoppingBag,
  ZoomIn,
  ZoomOut,
  RotateCw,
  ArrowLeft,
  Check,
  Grid,
  Save,
} from 'lucide-react';

type ToolTab = 'product' | 'text' | 'upload' | 'cliparts' | 'layers' | 'designs';
type MaskShape = 'none' | 'circle' | 'rounded' | 'shield';
type FilterMode = 'none' | 'grayscale' | 'contrast' | 'sepia';

interface DesignLayer {
  id: string;
  type: 'text' | 'image' | 'clipart';
  view: ViewSide;
  x: number; // % of stage width (50 = center)
  y: number; // % of stage height (50 = center)
  scale: number; // 0.5 to 2.2
  rotation: number; // -180 to 180
  visible: boolean;
  // Text properties
  text?: string;
  fontFamily?: string;
  fontSize?: number; // 12 to 64
  fontWeight?: number; // 400 to 900
  italic?: boolean;
  underline?: boolean;
  textTransform?: 'uppercase' | 'capitalize' | 'none';
  textAlign?: 'left' | 'center' | 'right';
  letterSpacing?: number; // -2 to 16
  lineHeight?: number; // 0.8 to 2.0
  color?: string;
  strokeColor?: string;
  strokeWidth?: number; // 0 to 4
  opacity?: number; // 10 to 100
  textShadow?: boolean;
  curve?: number; // -60 to 60
  // Image properties
  src?: string;
  mask?: MaskShape;
  filter?: FilterMode;
  flipX?: boolean;
  flipY?: boolean;
  blendFabric?: boolean;
  brightness?: number; // 50 to 150
  contrast?: number; // 50 to 150
  locked?: boolean;
  // Clipart properties
  clipartId?: string;
}

interface SavedDesign {
  id: string;
  name: string;
  savedAt: string;
  productId: string;
  bodyColor: string;
  accentColor: string;
  layers: DesignLayer[];
}

interface DesignerProduct {
  id: string;
  name: string;
  shape: GarmentShape;
  priceAED: number;
  fabric: string;
  image: string;
}

const DESIGNER_PRODUCTS: DesignerProduct[] = [
  { id: 'classic-tee', name: 'Classic Crew-Neck T-Shirt', shape: 'tee', priceAED: 24, fabric: '180 GSM Combed Cotton', image: '/images/efzee/sportswear-1.png' },
  { id: 'tailored-pant', name: 'Tailored Chino Trousers (Pant)', shape: 'pants', priceAED: 48, fabric: '240 GSM Stretch Cotton Twill', image: '/images/blanks/pant-front.png' },
  { id: 'factory-dress', name: 'Factory Workwear Dress (Coverall)', shape: 'coverall', priceAED: 89, fabric: '260 GSM Heavy Cotton Twill', image: '/images/blanks/factory-front.png' },
  { id: 'corp-blazer', name: 'Executive Corporate Blazer', shape: 'blazer', priceAED: 195, fabric: 'Tropical Poly-Viscose', image: '/images/efzee/hero-3.jpg' },
  { id: 'winter-jacket', name: 'Premium Winter Jacket', shape: 'jacket', priceAED: 125, fabric: 'Weather-Resistant Fleece Shell', image: '/images/efzee/feature-1.png' },
  { id: 'ind-coverall', name: 'Industrial Safety Coverall', shape: 'coverall', priceAED: 89, fabric: '260 GSM Heavy Twill + Hi-Vis', image: '/images/efzee/industrial-1.png' },
  { id: 'hosp-apron', name: 'Hospitality & F&B Uniform', shape: 'hospitality', priceAED: 65, fabric: 'Stain-Resistant Twill', image: '/images/efzee/hospitality-1.png' },
  { id: 'health-scrub', name: 'Antimicrobial Medical Scrub', shape: 'scrub', priceAED: 62, fabric: '4-Way Stretch Clinical Fabric', image: '/images/efzee/health-1.png' },
  { id: 'work-pants', name: 'Industrial Cargo Trousers', shape: 'pants', priceAED: 74, fabric: '260 GSM Reinforced Twill', image: '/images/efzee/industrial-2.png' },
  { id: 'pe-shorts', name: 'Athletic PE Shorts (Nikkar)', shape: 'shorts', priceAED: 36, fabric: 'Breathable DryFit Knit', image: '/images/efzee/sportswear-1.png' },
];

const CLIPARTS: { id: string; label: string; svgPath: string; defaultColor: string }[] = [
  { id: 'star', label: 'Star Crest', svgPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', defaultColor: '#E2B027' },
  { id: 'shield', label: 'Security Shield', svgPath: 'M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z', defaultColor: '#E2B027' },
  { id: 'crown', label: 'Royal Crown', svgPath: 'M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z', defaultColor: '#E2B027' },
  { id: 'bolt', label: 'Energy Bolt', svgPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z', defaultColor: '#f59e0b' },
  { id: 'medical', label: 'Medical Cross', svgPath: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 11h-3v3h-4v-3H7v-4h3V7h4v3h3v4z', defaultColor: '#10b981' },
  { id: 'heart', label: 'Care Emblem', svgPath: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z', defaultColor: '#ef4444' },
];

const BODY_COLORS = ['#1e3a8a', '#0f172a', '#ffffff', '#064e3b', '#7f1d1d', '#78350f', '#E2B027'];

export default function ProductDesignerStudio() {
  const { addToCart, totalItems, openCart } = useCart();

  const [activeTool, setActiveTool] = useState<ToolTab>('product');
  const [selectedProductId, setSelectedProductId] = useState<string>('classic-tee');
  const [viewSide, setViewSide] = useState<ViewSide>('front');
  const [bodyColor, setBodyColor] = useState<string>('#ffffff');
  const [accentColor, setAccentColor] = useState<string>('#f1f5f9');
  const [sleeveLength, setSleeveLength] = useState<'short' | 'full'>('short');
  const [hasPocket, setHasPocket] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(100);
  const [showGuides, setShowGuides] = useState<boolean>(false);

  const [layers, setLayers] = useState<DesignLayer[]>([]);
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [history, setHistory] = useState<DesignLayer[][]>([]);
  const [redoStack, setRedoStack] = useState<DesignLayer[][]>([]);

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [designNameInput, setDesignNameInput] = useState<string>('');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [sizeQuantities, setSizeQuantities] = useState<Record<string, number>>({
    XS: 0,
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    '2XL': 0,
    '3XL': 0,
  });
  const [material, setMaterial] = useState<string>('Basic');
  const [deliveryNotes, setDeliveryNotes] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [snapLines, setSnapLines] = useState<{ x: boolean; y: boolean }>({ x: false, y: false });
  const dragRef = useRef<{ layerId: string; startX: number; startY: number; origX: number; origY: number } | null>(null);
  const transformRef = useRef<{
    mode: 'scale' | 'rotate';
    layerId: string;
    centerX: number;
    centerY: number;
    startDist: number;
    origScale: number;
    startAngle: number;
    origRotation: number;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('us81_saved_designs');
      if (raw) setSavedDesigns(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const product = DESIGNER_PRODUCTS.find((p) => p.id === selectedProductId) || DESIGNER_PRODUCTS[0];
  const blankPrefix = product.id === 'tailored-pant' ? 'pant' : product.id === 'factory-dress' ? 'factory' : 'tee';
  const visibleLayers = layers.filter((l) => l.view === viewSide);
  const selectedLayer = layers.find((l) => l.id === selectedLayerId) || null;

  const commitLayers = (next: DesignLayer[]) => {
    setHistory((prev) => [...prev.slice(-19), layers]);
    setRedoStack([]);
    setLayers(next);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setRedoStack((r) => [...r, layers]);
    setHistory((h) => h.slice(0, -1));
    setLayers(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setHistory((h) => [...h, layers]);
    setRedoStack((r) => r.slice(0, -1));
    setLayers(next);
  };

  const updateSelectedLayer = (patch: Partial<DesignLayer>) => {
    if (!selectedLayerId) return;
    setLayers((prev) => prev.map((l) => (l.id === selectedLayerId ? { ...l, ...patch } : l)));
  };

  const GOOGLE_FONTS = [
    'Roboto', 'Open Sans', 'Montserrat', 'Poppins', 'Lato', 'Oswald', 'Raleway', 'Inter',
    'Nunito', 'Ubuntu', 'Playfair Display', 'Merriweather', 'Bebas Neue', 'Anton', 'Lobster',
    'Pacifico', 'Dancing Script', 'Caveat', 'Permanent Marker', 'Bangers', 'Righteous',
    'Russo One', 'Teko', 'Barlow', 'Work Sans', 'Rubik', 'DM Sans', 'Plus Jakarta Sans',
    'Space Grotesk', 'Syne', 'Outfit', 'Manrope', 'Quicksand', 'Comfortaa', 'Cinzel',
    'Cormorant Garamond', 'Libre Baskerville', 'PT Serif', 'Lora', 'Fira Code', 'JetBrains Mono',
    'Space Mono', 'Inconsolata', 'Source Code Pro', 'Shadows Into Light', 'Satisfy',
    'Great Vibes', 'Sacramento', 'Kaushan Script', 'Abril Fatface', 'Alfa Slab One',
    'Archivo Black', 'Black Ops One', 'Bungee', 'Fredoka', 'Indie Flower', 'Josefin Sans',
    'Kalam', 'Kanit', 'Karla', 'Lexend', 'Lilita One', 'Maven Pro', 'Mulish', 'Noto Sans',
    'Orbitron', 'Overpass', 'Oxygen', 'Patua One', 'Paytone One', 'Play', 'Prompt',
    'PT Sans', 'Questrial', 'Rajdhani', 'Roboto Condensed', 'Roboto Mono', 'Roboto Slab',
    'Rokkitt', 'Signika', 'Slabo 27px', 'Sora', 'Staatliches', 'Titillium Web',
    'Varela Round', 'Yanone Kaffeesatz', 'Zilla Slab', 'Chakra Petch', 'Unbounded',
    'Bricolage Grotesque', 'Instrument Serif', 'Fraunces', 'Bodoni Moda', 'Amatic SC',
    'Architects Daughter', 'Courgette', 'Creepster', 'Gloria Hallelujah', 'Lobster Two',
    'Monoton', 'Press Start 2P', 'Rock Salt', 'Special Elite', 'Ultra',
  ] as const;

  const LEGACY_FONT_MAP: Record<string, { label: string; css: string }> = {
    bold: { label: 'Modern Sans (Bold)', css: 'ui-sans-serif, system-ui, -apple-system, sans-serif' },
    impact: { label: 'Athletic Impact', css: 'Impact, "Arial Black", Haettenschweiler, sans-serif' },
    serif: { label: 'Classic Serif', css: 'Georgia, Cambria, "Times New Roman", serif' },
    mono: { label: 'Technical Mono', css: 'ui-monospace, SFMono-Regular, Menlo, monospace' },
    slab: { label: 'Editorial Courier', css: '"Courier New", Courier, monospace' },
    script: { label: 'Signature Script', css: '"Brush Script MT", "Segoe Script", cursive' },
    display: { label: 'Rounded Display', css: '"Trebuchet MS", "Segoe UI", sans-serif' },
  };

  const [fontSearch, setFontSearch] = useState<string>('');
  const [fontPickerOpen, setFontPickerOpen] = useState<boolean>(false);

  const loadGoogleFont = (fontName: string) => {
    if (typeof document === 'undefined' || !fontName || LEGACY_FONT_MAP[fontName]) return;
    const id = `gf-${fontName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,700&display=swap`;
    document.head.appendChild(link);
  };

  useEffect(() => {
    layers.forEach((l) => {
      if (l.type === 'text' && l.fontFamily) loadGoogleFont(l.fontFamily);
    });
  }, [layers]);

  const getFontFamilyCss = (id?: string) => {
    if (!id) return 'ui-sans-serif, system-ui, sans-serif';
    if (LEGACY_FONT_MAP[id]) return LEGACY_FONT_MAP[id].css;
    return `"${id}", ui-sans-serif, system-ui, sans-serif`;
  };

  const getFontDisplayLabel = (id?: string) => {
    if (!id) return 'Modern Sans (Bold)';
    return LEGACY_FONT_MAP[id]?.label || id;
  };

  const [textDraft, setTextDraft] = useState<Partial<DesignLayer>>({
    text: 'YOUR TEXT',
    fontFamily: 'bold',
    fontSize: 18,
    fontWeight: 800,
    italic: false,
    underline: false,
    textTransform: 'uppercase',
    textAlign: 'center',
    letterSpacing: 1,
    lineHeight: 1.2,
    color: '#ffffff',
    strokeColor: '#0f172a',
    strokeWidth: 0,
    opacity: 100,
    textShadow: true,
    curve: 0,
  });

  const activeText: Partial<DesignLayer> =
    selectedLayer?.type === 'text' ? selectedLayer : textDraft;

  const updateTextProps = (patch: Partial<DesignLayer>) => {
    if (selectedLayer?.type === 'text') {
      updateSelectedLayer(patch);
    } else {
      setTextDraft((prev) => ({ ...prev, ...patch }));
    }
  };

  const addTextLayer = () => {
    const newLayer: DesignLayer = {
      id: `txt-${Date.now()}`,
      type: 'text',
      view: viewSide,
      x: 50,
      y: 42,
      scale: 1,
      rotation: 0,
      visible: true,
      text: textDraft.text ?? 'YOUR TEXT',
      fontFamily: textDraft.fontFamily ?? 'bold',
      fontSize: textDraft.fontSize ?? 18,
      fontWeight: textDraft.fontWeight ?? 800,
      italic: textDraft.italic ?? false,
      underline: textDraft.underline ?? false,
      textTransform: textDraft.textTransform ?? 'uppercase',
      textAlign: textDraft.textAlign ?? 'center',
      letterSpacing: textDraft.letterSpacing ?? 1,
      lineHeight: textDraft.lineHeight ?? 1.2,
      color: textDraft.color ?? '#ffffff',
      strokeColor: textDraft.strokeColor ?? '#0f172a',
      strokeWidth: textDraft.strokeWidth ?? 0,
      opacity: textDraft.opacity ?? 100,
      textShadow: textDraft.textShadow ?? true,
      curve: textDraft.curve ?? 0,
    };
    commitLayers([...layers, newLayer]);
    setSelectedLayerId(newLayer.id);
    setActiveTool('text');
  };

  const addClipartLayer = (clipartId: string, defaultColor: string) => {
    const newLayer: DesignLayer = {
      id: `clip-${Date.now()}`,
      type: 'clipart',
      view: viewSide,
      x: 50,
      y: 36,
      scale: 1,
      rotation: 0,
      visible: true,
      clipartId,
      color: defaultColor,
    };
    commitLayers([...layers, newLayer]);
    setSelectedLayerId(newLayer.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const newLayer: DesignLayer = {
        id: `img-${Date.now()}`,
        type: 'image',
        view: viewSide,
        x: 50,
        y: 38,
        scale: 1,
        rotation: 0,
        visible: true,
        src: ev.target?.result as string,
        mask: 'none',
        filter: 'none',
      };
      commitLayers([...layers, newLayer]);
      setSelectedLayerId(newLayer.id);
    };
    reader.readAsDataURL(file);
  };

  const deleteLayer = (id: string) => {
    commitLayers(layers.filter((l) => l.id !== id));
    if (selectedLayerId === id) setSelectedLayerId(null);
  };

  const duplicateLayer = (layer: DesignLayer) => {
    const copy: DesignLayer = {
      ...layer,
      id: `${layer.type}-${Date.now()}`,
      x: Math.min(82, layer.x + 5),
      y: Math.min(82, layer.y + 5),
    };
    commitLayers([...layers, copy]);
    setSelectedLayerId(copy.id);
  };

  const moveLayerOrder = (id: string, dir: 'up' | 'down') => {
    const idx = layers.findIndex((l) => l.id === id);
    if (idx < 0) return;
    const target = dir === 'up' ? idx + 1 : idx - 1;
    if (target < 0 || target >= layers.length) return;
    const next = [...layers];
    [next[idx], next[target]] = [next[target], next[idx]];
    commitLayers(next);
  };

  const handleSaveDesign = () => {
    const name = designNameInput.trim() || `${product.name} (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;
    const entry: SavedDesign = {
      id: `des-${Date.now()}`,
      name,
      savedAt: new Date().toLocaleDateString(),
      productId: selectedProductId,
      bodyColor,
      accentColor,
      layers,
    };
    const next = [entry, ...savedDesigns].slice(0, 12);
    setSavedDesigns(next);
    setDesignNameInput('');
    try {
      localStorage.setItem('us81_saved_designs', JSON.stringify(next));
    } catch {
      // Ignore quota
    }
    setSaveToast('Design saved to My Designs!');
    setTimeout(() => setSaveToast(null), 2500);
  };

  const handleLoadDesign = (d: SavedDesign) => {
    setSelectedProductId(d.productId);
    setBodyColor(d.bodyColor);
    setAccentColor(d.accentColor);
    commitLayers(d.layers);
    setSelectedLayerId(d.layers[0]?.id || null);
  };

  const handleExportPng = () => {
    const svgEl = document.getElementById('us81-garment-svg');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 880;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `us81-design-${product.id}-${viewSide}.png`;
        link.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const totalQty = Object.values(sizeQuantities).reduce((acc, q) => acc + (q || 0), 0);
  const discountRate = totalQty >= 100 ? 0.18 : totalQty >= 50 ? 0.1 : totalQty >= 20 ? 0.05 : 0;
  const unitPrice = Math.round(product.priceAED * (1 - discountRate));
  const totalPrice = unitPrice * Math.max(1, totalQty);

  const handleAddToCart = () => {
    const qty = Math.max(1, totalQty);
    addToCart({
      productId: `custom-${product.id}`,
      title: `Custom ${product.name}`,
      category: 'Custom Design Studio',
      priceAED: unitPrice,
      quantity: qty,
      color: bodyColor,
      size: Object.entries(sizeQuantities)
        .filter(([, v]) => v > 0)
        .map(([k, v]) => `${k}:${v}`)
        .join(', ') || 'M:1',
      image: product.image,
      isSample: qty < 10,
    });
    openCart();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!selectedLayerId) return;
      const current = layers.find((l) => l.id === selectedLayerId);
      if (!current) return;

      if ((e.key === 'Delete' || e.key === 'Backspace') && !current.locked) {
        e.preventDefault();
        commitLayers(layers.filter((l) => l.id !== current.id));
        setSelectedLayerId(null);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        const copy: DesignLayer = {
          ...current,
          id: `${current.type}-${Date.now()}`,
          x: Math.min(85, current.x + 4),
          y: Math.min(85, current.y + 4),
          locked: false,
        };
        commitLayers([...layers, copy]);
        setSelectedLayerId(copy.id);
      } else if (!current.locked && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 2 : 0.5;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        setLayers((prev) =>
          prev.map((l) =>
            l.id === current.id
              ? { ...l, x: Math.max(12, Math.min(88, l.x + dx)), y: Math.max(12, Math.min(88, l.y + dy)) }
              : l
          )
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLayerId, layers]);

  const handleLayerPointerDown = (e: React.PointerEvent<HTMLDivElement>, layer: DesignLayer) => {
    e.stopPropagation();
    setSelectedLayerId(layer.id);
    if (layer.locked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      layerId: layer.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: layer.x,
      origY: layer.y,
    };
  };

  const handleLayerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const dxPct = ((e.clientX - dragRef.current.startX) / rect.width) * 100;
    const dyPct = ((e.clientY - dragRef.current.startY) / rect.height) * 100;
    let nextX = Math.max(12, Math.min(88, dragRef.current.origX + dxPct));
    let nextY = Math.max(12, Math.min(88, dragRef.current.origY + dyPct));
    const snapX = Math.abs(nextX - 50) < 1.8;
    const snapY = Math.abs(nextY - 50) < 1.8;
    if (snapX) nextX = 50;
    if (snapY) nextY = 50;
    setSnapLines({ x: snapX, y: snapY });
    setLayers((prev) =>
      prev.map((l) => (l.id === dragRef.current?.layerId ? { ...l, x: nextX, y: nextY } : l))
    );
  };

  const handleLayerPointerUp = () => {
    dragRef.current = null;
    setSnapLines({ x: false, y: false });
  };

  const handleTransformPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    layer: DesignLayer,
    mode: 'scale' | 'rotate'
  ) => {
    e.stopPropagation();
    if (layer.locked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const parent = e.currentTarget.parentElement;
    if (!parent) return;
    const box = parent.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    const startDist = Math.max(10, Math.hypot(e.clientX - centerX, e.clientY - centerY));
    const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
    transformRef.current = {
      mode,
      layerId: layer.id,
      centerX,
      centerY,
      startDist,
      origScale: layer.scale,
      startAngle,
      origRotation: layer.rotation,
    };
  };

  const handleTransformPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const t = transformRef.current;
    if (!t) return;
    e.stopPropagation();
    if (t.mode === 'scale') {
      const dist = Math.hypot(e.clientX - t.centerX, e.clientY - t.centerY);
      const nextScale = Math.max(0.3, Math.min(3.5, Number((t.origScale * (dist / t.startDist)).toFixed(2))));
      setLayers((prev) => prev.map((l) => (l.id === t.layerId ? { ...l, scale: nextScale } : l)));
    } else {
      const angle = Math.atan2(e.clientY - t.centerY, e.clientX - t.centerX) * (180 / Math.PI);
      let nextRot = Math.round(t.origRotation + (angle - t.startAngle));
      while (nextRot > 180) nextRot -= 360;
      while (nextRot < -180) nextRot += 360;
      setLayers((prev) => prev.map((l) => (l.id === t.layerId ? { ...l, rotation: nextRot } : l)));
    }
  };

  const handleTransformPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    transformRef.current = null;
  };

  const getMaskClass = (mask?: MaskShape) => {
    if (mask === 'circle') return 'rounded-full overflow-hidden';
    if (mask === 'rounded') return 'rounded-2xl overflow-hidden';
    if (mask === 'shield') return '[clip-path:polygon(50%_0%,100%_15%,100%_70%,50%_100%,0%_70%,0%_15%)]';
    return '';
  };

  const getFilterStyle = (filter?: FilterMode) => {
    if (filter === 'grayscale') return 'grayscale(100%)';
    if (filter === 'contrast') return 'contrast(145%) saturate(120%)';
    if (filter === 'sepia') return 'sepia(85%)';
    return 'none';
  };

  const toolItems: { id: ToolTab; label: string; icon: React.ElementType }[] = [
    { id: 'product', label: 'Product', icon: Shirt },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'upload', label: 'Upload', icon: UploadCloud },
    { id: 'cliparts', label: 'Cliparts', icon: Sparkles },
    { id: 'layers', label: 'Layers', icon: Layers },
    { id: 'designs', label: 'Saved', icon: Bookmark },
  ];

  return (
    <div className="min-h-screen lg:fixed lg:inset-0 lg:h-screen lg:w-screen lg:overflow-hidden bg-[#f4f6f9] text-slate-900 flex flex-col">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-3 sm:px-6 h-15 flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          <Logo variant="light" size="sm" />
          <span className="hidden md:inline-flex px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-800 uppercase tracking-wider">
            Design Studio
          </span>
        </div>

        {/* Center Undo/Redo/Zoom/Clear */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1 rounded-full border border-slate-200">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            className="p-1.5 rounded-full hover:bg-white disabled:opacity-35 text-slate-700 cursor-pointer"
            title="Undo"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="p-1.5 rounded-full hover:bg-white disabled:opacity-35 text-slate-700 cursor-pointer"
            title="Redo"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-4 bg-slate-300 mx-0.5" />
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(75, z - 15))}
            className="p-1.5 rounded-full hover:bg-white text-slate-700 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono font-bold px-1.5">{zoom}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(135, z + 15))}
            className="p-1.5 rounded-full hover:bg-white text-slate-700 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-4 bg-slate-300 mx-0.5" />
          <button
            type="button"
            onClick={() => setShowGuides(!showGuides)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${showGuides ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
          >
            <Grid className="w-3 h-3" />
            <span>Guides</span>
          </button>
          <button
            type="button"
            onClick={() => {
              commitLayers([]);
              setSelectedLayerId(null);
            }}
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-red-600 hover:bg-white cursor-pointer"
          >
            Clear All
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportPng}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-amber-600" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            <span>Add to Cart • AED {totalPrice.toLocaleString()}</span>
          </button>
        </div>
      </header>

      {saveToast && (
        <div className="fixed top-18 right-6 z-50 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
          <Check className="w-4 h-4" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Main 3-Pane Studio Workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">

        {/* Left Tool Rail + Balanced Inspector Drawer */}
        <aside className="w-full lg:w-[390px] xl:w-[415px] lg:h-full shrink-0 bg-white border-r border-slate-200 flex flex-col sm:flex-row overflow-hidden">
          {/* Vertical Icon Rail */}
          <nav className="flex sm:flex-col items-center justify-around sm:justify-start gap-1 p-1.5 sm:py-3 border-b sm:border-b-0 sm:border-r border-slate-200 bg-slate-50/70 sm:w-18 shrink-0 overflow-x-auto">
            {toolItems.map((item) => {
              const Icon = item.icon;
              const active = activeTool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTool(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 w-13 py-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer shrink-0 ${active
                    ? 'bg-slate-900 text-amber-400 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Tool Panel */}
          <div className="flex-1 min-h-0 p-3.5 overflow-y-auto space-y-4">

            {/* TOOL 1: PRODUCT */}
            {activeTool === 'product' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">Select Base Product</h3>
                  <p className="text-[11px] text-slate-500">Uniform Studio 81 customizable blanks</p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {DESIGNER_PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSelectedProductId(p.id);
                        if (p.shape === 'pants') setSleeveLength('full');
                        else if (p.shape === 'shorts') setSleeveLength('short');
                      }}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${selectedProductId === p.id
                        ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                        }`}
                    >
                      <img src={p.image} alt={p.name} className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate">{p.name}</p>
                        <p className={`text-[10px] truncate ${selectedProductId === p.id ? 'text-slate-300' : 'text-slate-500'}`}>
                          {p.fabric}
                        </p>
                      </div>
                      <span className={`text-xs font-mono font-bold shrink-0 ${selectedProductId === p.id ? 'text-amber-400' : 'text-slate-700'}`}>
                        AED {p.priceAED}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TOOL 2: TEXT (WITH CURVED TEXT) */}
            {activeTool === 'text' && (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={addTextLayer}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Type className="w-4 h-4" />
                  <span>+ Add New Text Layer</span>
                </button>

                <div className="space-y-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600">Text Content</label>
                    <textarea
                      rows={2}
                      value={activeText.text || ''}
                      onChange={(e) => updateTextProps({ text: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold focus:outline-none focus:border-amber-400 resize-y"
                    />
                  </div>

                  <div className="space-y-1.5 relative">
                    <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                      <span>Google Font Family</span>
                      <span className="text-[10px] font-normal text-slate-400">100+ &amp; Custom</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setFontPickerOpen((o) => !o)}
                      style={{ fontFamily: getFontFamilyCss(activeText.fontFamily) }}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900 flex items-center justify-between hover:border-amber-400 cursor-pointer"
                    >
                      <span className="truncate">{getFontDisplayLabel(activeText.fontFamily)}</span>
                      <span className="text-[10px] text-slate-400 ml-2">{fontPickerOpen ? '▲' : '▼'}</span>
                    </button>

                    {fontPickerOpen && (
                      <div className="mt-1 p-2 rounded-xl bg-white border border-slate-200 shadow-lg space-y-2 z-40">
                        <input
                          type="text"
                          value={fontSearch}
                          onChange={(e) => setFontSearch(e.target.value)}
                          placeholder="Search any Google Font (e.g. Poppins)..."
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] focus:outline-none focus:border-amber-400"
                        />
                        {fontSearch.trim() &&
                          !GOOGLE_FONTS.some((f) => f.toLowerCase() === fontSearch.trim().toLowerCase()) && (
                            <button
                              type="button"
                              onClick={() => {
                                const custom = fontSearch.trim();
                                loadGoogleFont(custom);
                                updateTextProps({ fontFamily: custom });
                                setFontPickerOpen(false);
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[11px] font-bold text-amber-900 text-left cursor-pointer"
                            >
                              + Load Google Font &ldquo;{fontSearch.trim()}&rdquo;
                            </button>
                          )}
                        <div className="max-h-48 overflow-y-auto space-y-0.5 pr-1">
                          {GOOGLE_FONTS.filter((f) =>
                            f.toLowerCase().includes(fontSearch.trim().toLowerCase())
                          ).map((fontName) => {
                            const isActive = activeText.fontFamily === fontName;
                            return (
                              <button
                                key={fontName}
                                type="button"
                                onMouseEnter={() => loadGoogleFont(fontName)}
                                onClick={() => {
                                  loadGoogleFont(fontName);
                                  updateTextProps({ fontFamily: fontName });
                                  setFontPickerOpen(false);
                                }}
                                style={{ fontFamily: `"${fontName}", sans-serif` }}
                                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between cursor-pointer transition-colors ${isActive
                                  ? 'bg-slate-900 text-white font-bold'
                                  : 'hover:bg-slate-100 text-slate-800'
                                  }`}
                              >
                                <span className="truncate">{fontName}</span>
                                {isActive && <span className="text-[10px] text-amber-400">✓</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                      <span>Font Size</span>
                      <span className="font-mono">{activeText.fontSize ?? 18}px</span>
                    </label>
                    <input
                      type="range"
                      min={12}
                      max={64}
                      value={activeText.fontSize ?? 18}
                      onChange={(e) => updateTextProps({ fontSize: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Formatting & Alignment Row */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600">Style &amp; Alignment</label>
                    <div className="grid grid-cols-4 gap-1">
                      <button
                        type="button"
                        onClick={() => updateTextProps({ fontWeight: (activeText.fontWeight ?? 800) >= 700 ? 400 : 900 })}
                        className={`py-1.5 rounded-lg text-xs font-black cursor-pointer ${(activeText.fontWeight ?? 800) >= 700 ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        title="Bold"
                      >
                        B
                      </button>
                      <button
                        type="button"
                        onClick={() => updateTextProps({ italic: !activeText.italic })}
                        className={`py-1.5 rounded-lg text-xs italic font-serif font-bold cursor-pointer ${activeText.italic ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        title="Italic"
                      >
                        I
                      </button>
                      <button
                        type="button"
                        onClick={() => updateTextProps({ underline: !activeText.underline })}
                        className={`py-1.5 rounded-lg text-xs underline font-bold cursor-pointer ${activeText.underline ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        title="Underline"
                      >
                        U
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateTextProps({
                            textTransform: (activeText.textTransform ?? 'uppercase') === 'uppercase' ? 'none' : 'uppercase',
                          })
                        }
                        className={`py-1.5 rounded-lg text-[10px] font-bold cursor-pointer ${(activeText.textTransform ?? 'uppercase') === 'uppercase' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        title="Uppercase Toggle"
                      >
                        AA
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-1 pt-1">
                      {(['left', 'center', 'right'] as const).map((al) => (
                        <button
                          key={al}
                          type="button"
                          onClick={() => updateTextProps({ textAlign: al })}
                          className={`py-1 rounded-lg text-[10px] font-bold capitalize cursor-pointer ${(activeText.textAlign ?? 'center') === al ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        >
                          {al}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => updateTextProps({ textShadow: !(activeText.textShadow ?? true) })}
                        className={`py-1 rounded-lg text-[10px] font-bold cursor-pointer ${(activeText.textShadow ?? true) ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                        title="Drop Shadow"
                      >
                        Shadow
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-600 flex justify-between">
                        <span>Spacing</span>
                        <span className="font-mono">{activeText.letterSpacing ?? 1}px</span>
                      </label>
                      <input
                        type="range"
                        min={-2}
                        max={16}
                        value={activeText.letterSpacing ?? 1}
                        onChange={(e) => updateTextProps({ letterSpacing: Number(e.target.value) })}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-600 flex justify-between">
                        <span>Line Height</span>
                        <span className="font-mono">{(activeText.lineHeight ?? 1.2).toFixed(1)}</span>
                      </label>
                      <input
                        type="range"
                        min={0.8}
                        max={2.0}
                        step={0.1}
                        value={activeText.lineHeight ?? 1.2}
                        onChange={(e) => updateTextProps({ lineHeight: Number(e.target.value) })}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                      <span>Curved Text Arc</span>
                      <span className="font-mono">{activeText.curve || 0}°</span>
                    </label>
                    <input
                      type="range"
                      min={-50}
                      max={50}
                      value={activeText.curve || 0}
                      onChange={(e) => updateTextProps({ curve: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600">Text Fill Color</label>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {['#ffffff', '#E2B027', '#0f172a', '#ef4444', '#38bdf8'].map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => updateTextProps({ color: hex })}
                          style={{ backgroundColor: hex }}
                          className={`w-6 h-6 rounded-full border-2 cursor-pointer ${activeText.color === hex ? 'border-slate-900 scale-115' : 'border-slate-300'
                            }`}
                        />
                      ))}
                      <label
                        className="w-6 h-6 rounded-full border-2 border-slate-300 cursor-pointer flex items-center justify-center overflow-hidden"
                        style={{ background: 'conic-gradient(#ef4444, #eab308, #22c55e, #3b82f6, #a855f7, #ef4444)' }}
                      >
                        <span className="w-3 h-3 rounded-full bg-white text-[9px] font-black flex items-center justify-center">+</span>
                        <input
                          type="color"
                          value={activeText.color || '#ffffff'}
                          onChange={(e) => updateTextProps({ color: e.target.value })}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Outline / Stroke & Opacity */}
                  <div className="space-y-1.5 pt-1 border-t border-slate-200/80">
                    <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                      <span>Outline / Stroke</span>
                      <span className="font-mono">{activeText.strokeWidth ?? 0}px</span>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={4}
                      step={0.5}
                      value={activeText.strokeWidth ?? 0}
                      onChange={(e) => updateTextProps({ strokeWidth: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    {(activeText.strokeWidth ?? 0) > 0 && (
                      <div className="flex items-center gap-1.5 pt-0.5">
                        {['#0f172a', '#ffffff', '#E2B027', '#ef4444', '#1e3a8a'].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => updateTextProps({ strokeColor: hex })}
                            style={{ backgroundColor: hex }}
                            className={`w-5 h-5 rounded-full border-2 cursor-pointer ${(activeText.strokeColor || '#0f172a') === hex ? 'border-slate-900 scale-110' : 'border-slate-300'}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                      <span>Text Opacity</span>
                      <span className="font-mono">{activeText.opacity ?? 100}%</span>
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={activeText.opacity ?? 100}
                      onChange={(e) => updateTextProps({ opacity: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TOOL 3: UPLOAD + MASKS + FILTERS */}
            {activeTool === 'upload' && (
              <div className="space-y-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml, image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-amber-500 bg-slate-50 hover:bg-amber-50/20 rounded-2xl p-6 text-center cursor-pointer transition-all"
                >
                  <UploadCloud className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-900">Upload Artwork / Logo</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">PNG, SVG, JPG, WEBP</p>
                </div>

                {selectedLayer?.type === 'image' && (
                  <div className="space-y-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-600">Shape Mask</label>
                      <div className="grid grid-cols-4 gap-1">
                        {(['none', 'circle', 'rounded', 'shield'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => updateSelectedLayer({ mask: m })}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold capitalize cursor-pointer ${selectedLayer.mask === m ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
                              }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-600">Image Filter</label>
                      <div className="grid grid-cols-4 gap-1">
                        {(['none', 'grayscale', 'contrast', 'sepia'] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => updateSelectedLayer({ filter: f })}
                            className={`py-1.5 rounded-lg text-[11px] font-semibold capitalize cursor-pointer ${selectedLayer.filter === f ? 'bg-amber-500 text-slate-950' : 'bg-white border border-slate-200 text-slate-600'
                              }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-600">Quick Placement</label>
                      <div className="grid grid-cols-2 gap-1">
                        {[
                          { label: 'Center Chest', x: 50, y: 38, scale: 1 },
                          { label: 'Left Chest', x: 61, y: 31, scale: 0.55 },
                          { label: 'Full Print', x: 50, y: 48, scale: 1.75 },
                          { label: 'Center X / Y', x: 50, y: 50, scale: selectedLayer.scale },
                        ].map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => updateSelectedLayer({ x: p.x, y: p.y, scale: p.scale })}
                            className="py-1.5 px-2 rounded-lg bg-white border border-slate-200 hover:border-amber-400 text-[10.5px] font-semibold text-slate-700 cursor-pointer"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase text-slate-600">Flip, Blend &amp; Lock</label>
                      <div className="grid grid-cols-4 gap-1">
                        <button
                          type="button"
                          onClick={() => updateSelectedLayer({ flipX: !selectedLayer.flipX })}
                          className={`py-1.5 rounded-lg text-[10.5px] font-bold cursor-pointer ${selectedLayer.flipX ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        >
                          Flip ↔
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSelectedLayer({ flipY: !selectedLayer.flipY })}
                          className={`py-1.5 rounded-lg text-[10.5px] font-bold cursor-pointer ${selectedLayer.flipY ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        >
                          Flip ↕
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSelectedLayer({ blendFabric: !selectedLayer.blendFabric })}
                          className={`py-1.5 rounded-lg text-[10.5px] font-bold cursor-pointer ${selectedLayer.blendFabric ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                          title="Blend artwork into garment fabric"
                        >
                          Blend
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSelectedLayer({ locked: !selectedLayer.locked })}
                          className={`py-1.5 rounded-lg text-[10.5px] font-bold cursor-pointer ${selectedLayer.locked ? 'bg-red-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                        >
                          {selectedLayer.locked ? 'Locked' : 'Lock'}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] font-bold uppercase text-slate-600 flex justify-between">
                        <span>Opacity</span>
                        <span className="font-mono">{selectedLayer.opacity ?? 100}%</span>
                      </label>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={selectedLayer.opacity ?? 100}
                        onChange={(e) => updateSelectedLayer({ opacity: Number(e.target.value) })}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-slate-600 flex justify-between">
                          <span>Brightness</span>
                          <span className="font-mono">{selectedLayer.brightness ?? 100}%</span>
                        </label>
                        <input
                          type="range"
                          min={50}
                          max={150}
                          value={selectedLayer.brightness ?? 100}
                          onChange={(e) => updateSelectedLayer({ brightness: Number(e.target.value) })}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-slate-600 flex justify-between">
                          <span>Contrast</span>
                          <span className="font-mono">{selectedLayer.contrast ?? 100}%</span>
                        </label>
                        <input
                          type="range"
                          min={50}
                          max={150}
                          value={selectedLayer.contrast ?? 100}
                          onChange={(e) => updateSelectedLayer({ contrast: Number(e.target.value) })}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TOOL 4: CLIPARTS */}
            {activeTool === 'cliparts' && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">Uniform Badges &amp; Emblems</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {CLIPARTS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => addClipartLayer(c.id, c.defaultColor)}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50/40 hover:border-amber-400 flex flex-col items-center gap-2 cursor-pointer transition-all"
                    >
                      <svg viewBox="0 0 24 24" className="w-8 h-8" fill={c.defaultColor}>
                        <path d={c.svgPath} />
                      </svg>
                      <span className="text-[11px] font-semibold text-slate-700">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TOOL 5: LAYERS */}
            {activeTool === 'layers' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Canvas Layers ({visibleLayers.length})
                  </h3>
                  <span className="text-[10px] font-mono uppercase text-slate-400">{viewSide} view</span>
                </div>

                {visibleLayers.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">No layers on {viewSide} view yet.</p>
                ) : (
                  <div className="space-y-2">
                    {[...visibleLayers].reverse().map((layer) => (
                      <div
                        key={layer.id}
                        onClick={() => setSelectedLayerId(layer.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer ${selectedLayerId === layer.id
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800'
                          }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold truncate">
                            {layer.type === 'text' ? layer.text || 'Text' : layer.type === 'clipart' ? `Emblem: ${layer.clipartId}` : 'Uploaded Image'}
                          </p>
                          <p className="text-[10px] opacity-70 capitalize">{layer.type}</p>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLayers((prev) => prev.map((l) => (l.id === layer.id ? { ...l, visible: !l.visible } : l)));
                            }}
                            className="p-1 rounded hover:bg-white/20"
                            title="Toggle visibility"
                          >
                            {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveLayerOrder(layer.id, 'up');
                            }}
                            className="p-1 rounded hover:bg-white/20"
                            title="Bring Forward"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveLayerOrder(layer.id, 'down');
                            }}
                            className="p-1 rounded hover:bg-white/20"
                            title="Send Backward"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateLayer(layer);
                            }}
                            className="p-1 rounded hover:bg-white/20"
                            title="Duplicate"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteLayer(layer.id);
                            }}
                            className="p-1 rounded hover:bg-red-500/20 text-red-400"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TOOL 6: SAVED DESIGNS */}
            {activeTool === 'designs' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-800 block">Save Current Design</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={designNameInput}
                      onChange={(e) => setDesignNameInput(e.target.value)}
                      placeholder="Design name..."
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={handleSaveDesign}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5 text-amber-400" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <h4 className="text-[11px] font-bold uppercase text-slate-500">My Saved Designs ({savedDesigns.length})</h4>
                  {savedDesigns.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">No saved designs yet.</p>
                  ) : (
                    savedDesigns.map((d) => (
                      <div
                        key={d.id}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900">{d.name}</p>
                          <p className="text-[10px] text-slate-500">{d.savedAt} • {d.layers.length} layers</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleLoadDesign(d)}
                          className="px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-amber-400 text-[11px] font-bold text-slate-800 cursor-pointer"
                        >
                          Load
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Selected Layer Quick Transform Bar (Scale & Rotation) */}
            {selectedLayer && (
              <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-amber-950">
                  <span>Selected Layer Transform</span>
                  <button
                    type="button"
                    onClick={() => deleteLayer(selectedLayer.id)}
                    className="text-red-600 hover:text-red-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                    <span>Scale</span>
                    <span className="font-mono">{Math.round(selectedLayer.scale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.2}
                    step={0.05}
                    value={selectedLayer.scale}
                    onChange={(e) => updateSelectedLayer({ scale: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                    <span>Rotation</span>
                    <span className="font-mono">{selectedLayer.rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    value={selectedLayer.rotation}
                    onChange={(e) => updateSelectedLayer({ rotation: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Center/Right Interactive Canvas */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col p-1 sm:p-2 bg-[#ebebeb] overflow-hidden">
          {/* Interactive Canvas Stage */}
          <div
            ref={stageRef}
            onClick={() => setSelectedLayerId(null)}
            className="relative flex-1 min-h-[440px] lg:min-h-0 w-full h-full rounded-2xl bg-[#ebebeb] overflow-hidden flex items-center justify-center select-none"
          >
            {/* Left Floating Garment Variant Card (Colors, Quantity, Material, Delivery Notes) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="hidden lg:flex absolute left-3 xl:left-4 top-1/2 -translate-y-1/2 z-30 w-64 xl:w-72 max-h-[calc(100%-20px)] overflow-y-auto bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl shadow-sm p-3.5 flex-col gap-3"
            >
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-600 flex justify-between">
                  <span>Garment Color</span>
                  <span className="font-mono text-slate-400">{bodyColor}</span>
                </label>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {BODY_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setBodyColor(hex)}
                      style={{ backgroundColor: hex }}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer ${bodyColor === hex ? 'border-slate-900 scale-115 shadow-xs' : 'border-slate-300'
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity by Size */}
              <div className="bg-slate-100/90 rounded-xl p-2.5 space-y-2">
                <div className="text-[11px] font-semibold text-slate-700">Quantity:</div>
                <div className="grid grid-cols-2 gap-x-2.5 gap-y-2">
                  {(['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'] as const).map((sz) => {
                    const qty = sizeQuantities[sz] ?? 0;
                    return (
                      <div key={sz} className="flex items-center justify-between gap-1.5">
                        <span className="text-[11px] font-bold text-slate-900 w-7">{sz}</span>
                        <div className="flex items-center justify-between bg-white border border-slate-300 rounded-lg px-1.5 py-0.5 flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              setSizeQuantities((prev) => ({
                                ...prev,
                                [sz]: Math.max(0, (prev[sz] ?? 0) - 1),
                              }))
                            }
                            className="text-slate-400 hover:text-slate-800 text-xs font-bold px-1 cursor-pointer"
                            aria-label={`Decrease ${sz}`}
                          >
                            −
                          </button>
                          <span className="text-[11px] font-semibold text-slate-900 tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setSizeQuantities((prev) => ({
                                ...prev,
                                [sz]: (prev[sz] ?? 0) + 1,
                              }))
                            }
                            className="text-slate-400 hover:text-slate-800 text-xs font-bold px-1 cursor-pointer"
                            aria-label={`Increase ${sz}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Material */}
              <div className="bg-slate-100/90 rounded-xl p-2.5 space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-700">Material:</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-400 cursor-pointer"
                >
                  <option value="Basic">Basic</option>
                  <option value="180 GSM Combed Cotton">180 GSM Combed Cotton</option>
                  <option value="220 GSM Heavy Cotton">220 GSM Heavy Cotton</option>
                  <option value="Dri-Fit Micro-Mesh">Dri-Fit Micro-Mesh</option>
                </select>
              </div>

              {/* Special Notes For Delivery */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-slate-900">Special Notes For Delivery:</label>
                <textarea
                  rows={2}
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Add delivery or sizing instructions..."
                  className="w-full bg-slate-100/90 border border-slate-200/80 rounded-lg p-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400 resize-y"
                />
              </div>
            </div>

            {/* 4-Side Vertical Thumbnail Selector (Front Side, Back Side, Right Side, Left Side) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2"
            >
              {([
                { id: 'front', label: 'Front Side' },
                { id: 'back', label: 'Back Side' },
                { id: 'right', label: 'Right Side' },
                { id: 'left', label: 'Left Side' },
              ] as const).map((side) => {
                const isActive = viewSide === side.id;
                return (
                  <button
                    key={side.id}
                    type="button"
                    onClick={() => setViewSide(side.id)}
                    className={`w-16 sm:w-20 p-1.5 rounded-xl bg-white flex flex-col items-center gap-1 transition-all cursor-pointer shadow-sm ${isActive
                      ? 'ring-2 ring-slate-950'
                      : 'border border-slate-200/90 hover:border-slate-400 opacity-90 hover:opacity-100'
                      }`}
                  >
                    <div className="w-11 h-12 sm:w-12 sm:h-14 pointer-events-none flex items-center justify-center overflow-hidden">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img
                          src={`/images/blanks/${blankPrefix}-${side.id}.png`}
                          alt={side.label}
                          className="w-full h-full object-contain"
                        />
                        {bodyColor.toLowerCase() !== '#ffffff' && (
                          <div
                            className="absolute inset-0 mix-blend-multiply opacity-85 pointer-events-none"
                            style={{
                              backgroundColor: bodyColor,
                              WebkitMaskImage: `url(/images/blanks/${blankPrefix}-${side.id}.png)`,
                              maskImage: `url(/images/blanks/${blankPrefix}-${side.id}.png)`,
                              WebkitMaskSize: 'contain',
                              maskSize: 'contain',
                              WebkitMaskRepeat: 'no-repeat',
                              maskRepeat: 'no-repeat',
                              WebkitMaskPosition: 'center',
                              maskPosition: 'center',
                            }}
                          />
                        )}
                      </div>
                    </div>
                    <span className="text-[9.5px] sm:text-[10px] font-semibold text-slate-800 whitespace-nowrap">
                      {side.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom-Right Floating Dark Zoom Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-3 right-3 z-30 flex items-center gap-2 bg-[#333842] text-white px-3 py-1.5 rounded-lg shadow-lg text-xs font-mono"
            >
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(75, z - 10))}
                className="px-1.5 hover:text-amber-400 font-bold cursor-pointer"
                aria-label="Zoom out"
              >
                −
              </button>
              <input
                type="range"
                min={75}
                max={135}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-20 sm:w-24 accent-white cursor-pointer"
                aria-label="Zoom level"
              />
              <span className="w-10 text-center text-[11px]">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(135, z + 10))}
                className="px-1.5 hover:text-amber-400 font-bold cursor-pointer"
                aria-label="Zoom in"
              >
                +
              </button>
            </div>

            {/* Pure White Centered Artboard + Garment + Multi-Layer Overlay */}
            <div
              className="relative h-[min(96%,860px)] aspect-square max-w-[88%] bg-white shadow-sm flex items-center justify-center transition-transform duration-300"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={`/images/blanks/${blankPrefix}-${viewSide}.png`}
                  alt={`${product.name} - ${viewSide}`}
                  className="w-full h-full object-contain pointer-events-none"
                />
                {bodyColor.toLowerCase() !== '#ffffff' && (
                  <div
                    className="absolute inset-0 mix-blend-multiply opacity-85 pointer-events-none"
                    style={{
                      backgroundColor: bodyColor,
                      WebkitMaskImage: `url(/images/blanks/${blankPrefix}-${viewSide}.png)`,
                      maskImage: `url(/images/blanks/${blankPrefix}-${viewSide}.png)`,
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                    }}
                  />
                )}
              </div>

              {/* Smart Center Snap Guides on Drag */}
              {snapLines.x && (
                <div className="absolute left-1/2 top-0 bottom-0 z-25 border-l border-dashed border-fuchsia-500 pointer-events-none" />
              )}
              {snapLines.y && (
                <div className="absolute top-1/2 left-0 right-0 z-25 border-t border-dashed border-fuchsia-500 pointer-events-none" />
              )}

              {/* Print-Safe Bounding & Alignment Guides */}
              {showGuides && (
                <div className="absolute inset-0 z-20 pointer-events-none">
                  {viewSide === 'front' || viewSide === 'back' ? (
                    <div className="absolute inset-[24%_29%_20%_29%] border-[1.5px] border-dashed border-sky-500/80 bg-sky-400/[0.04] rounded-lg">
                      <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-sky-600 text-white text-[9px] font-bold tracking-wider uppercase shadow-xs">
                        {viewSide === 'front' ? 'Front Print Area • 12" × 16"' : 'Back Print Area • 12" × 16"'}
                      </span>
                      {/* Center Vertical & Horizontal Alignment Lines */}
                      <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-sky-500/60" />
                      <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-sky-500/60" />
                      {/* Left Chest Badge Zone (Front Only) */}
                      {viewSide === 'front' && (
                        <div className="absolute top-[6%] right-[8%] w-[28%] h-[22%] border border-dashed border-amber-500/85 bg-amber-400/[0.06] rounded">
                          <span className="absolute -bottom-4 right-0 px-1 py-0.2 rounded bg-amber-500 text-white text-[8px] font-bold tracking-wider uppercase">
                            Left Chest
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="absolute inset-[32%_38%_46%_38%] border-[1.5px] border-dashed border-sky-500/80 bg-sky-400/[0.04] rounded-lg">
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-sky-600 text-white text-[9px] font-bold tracking-wider uppercase shadow-xs">
                        Sleeve Print • 4" × 4"
                      </span>
                      <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-sky-500/60" />
                      <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-sky-500/60" />
                    </div>
                  )}
                </div>
              )}

              {/* Free-Form Draggable Layers */}
              {visibleLayers.map((layer) => {
                if (!layer.visible) return null;
                const isSelected = selectedLayerId === layer.id;
                const curve = layer.curve || 0;

                return (
                  <div
                    key={layer.id}
                    onPointerDown={(e) => handleLayerPointerDown(e, layer)}
                    onPointerMove={handleLayerPointerMove}
                    onPointerUp={handleLayerPointerUp}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      top: `${layer.y}%`,
                      left: `${layer.x}%`,
                      transform: `translate(-50%, -50%) scale(${layer.scale}) rotate(${layer.rotation}deg)`,
                    }}
                    className={`absolute z-20 cursor-grab active:cursor-grabbing px-2 py-1 rounded-lg transition-shadow ${isSelected ? 'ring-2 ring-amber-500 bg-white/10 shadow-md' : 'hover:ring-1 hover:ring-amber-400/60'
                      }`}
                  >
                    {isSelected && (
                      <>
                        {/* Top-Center Rotate Handle */}
                        <button
                          type="button"
                          onPointerDown={(e) => handleTransformPointerDown(e, layer, 'rotate')}
                          onPointerMove={handleTransformPointerMove}
                          onPointerUp={handleTransformPointerUp}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute -top-7 left-1/2 -translate-x-1/2 z-30 w-5 h-5 rounded-full bg-white border border-amber-500 text-slate-800 shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing hover:bg-amber-50"
                          title="Drag to rotate"
                          aria-label="Rotate layer"
                        >
                          <RotateCw className="w-3 h-3" />
                        </button>

                        {/* Top-Right Delete Button */}
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            commitLayers(layers.filter((l) => l.id !== layer.id));
                            setSelectedLayerId(null);
                          }}
                          className="absolute -top-2.5 -right-2.5 z-30 w-5 h-5 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-md flex items-center justify-center cursor-pointer"
                          title="Delete layer"
                          aria-label="Delete layer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>

                        {/* Bottom-Left Duplicate Button */}
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            const copy: DesignLayer = {
                              ...layer,
                              id: `${layer.type}-${Date.now()}`,
                              x: Math.min(85, layer.x + 4),
                              y: Math.min(85, layer.y + 4),
                            };
                            commitLayers([...layers, copy]);
                            setSelectedLayerId(copy.id);
                          }}
                          className="absolute -bottom-2.5 -left-2.5 z-30 w-5 h-5 rounded-full bg-white border border-slate-300 hover:border-slate-600 text-slate-700 shadow-md flex items-center justify-center cursor-pointer"
                          title="Duplicate layer"
                          aria-label="Duplicate layer"
                        >
                          <Copy className="w-2.5 h-2.5" />
                        </button>

                        {/* Bottom-Right Resize / Scale Handle */}
                        <button
                          type="button"
                          onPointerDown={(e) => handleTransformPointerDown(e, layer, 'scale')}
                          onPointerMove={handleTransformPointerMove}
                          onPointerUp={handleTransformPointerUp}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute -bottom-2.5 -right-2.5 z-30 w-5 h-5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 border border-white shadow-md flex items-center justify-center cursor-nwse-resize"
                          title="Drag to resize"
                          aria-label="Resize layer"
                        >
                          <span className="text-[10px] font-black leading-none">↘</span>
                        </button>
                      </>
                    )}
                    {layer.type === 'text' && (
                      curve !== 0 ? (
                        <svg
                          viewBox="0 0 240 100"
                          className="w-48 h-20 overflow-visible pointer-events-none"
                          style={{ opacity: (layer.opacity ?? 100) / 100 }}
                        >
                          <defs>
                            <path
                              id={`curve-${layer.id}`}
                              d={`M 10,60 Q 120,${60 - curve} 230,60`}
                            />
                          </defs>
                          <text
                            fill={layer.color || '#ffffff'}
                            stroke={(layer.strokeWidth ?? 0) > 0 ? (layer.strokeColor || '#0f172a') : 'none'}
                            strokeWidth={layer.strokeWidth ?? 0}
                            paintOrder="stroke fill"
                            fontSize={layer.fontSize ?? 18}
                            fontWeight={layer.fontWeight ?? 800}
                            fontStyle={layer.italic ? 'italic' : 'normal'}
                            textDecoration={layer.underline ? 'underline' : 'none'}
                            letterSpacing={layer.letterSpacing ?? 1}
                            textAnchor="middle"
                            style={{
                              fontFamily: getFontFamilyCss(layer.fontFamily),
                              textTransform: layer.textTransform ?? 'uppercase',
                            }}
                          >
                            <textPath href={`#curve-${layer.id}`} startOffset="50%">
                              {layer.text}
                            </textPath>
                          </text>
                        </svg>
                      ) : (
                        <span
                          style={{
                            color: layer.color || '#ffffff',
                            fontFamily: getFontFamilyCss(layer.fontFamily),
                            fontSize: `${layer.fontSize ?? 18}px`,
                            fontWeight: layer.fontWeight ?? 800,
                            fontStyle: layer.italic ? 'italic' : 'normal',
                            textDecoration: layer.underline ? 'underline' : 'none',
                            textTransform: layer.textTransform ?? 'uppercase',
                            textAlign: layer.textAlign ?? 'center',
                            letterSpacing: `${layer.letterSpacing ?? 1}px`,
                            lineHeight: layer.lineHeight ?? 1.2,
                            opacity: (layer.opacity ?? 100) / 100,
                            WebkitTextStroke:
                              (layer.strokeWidth ?? 0) > 0
                                ? `${layer.strokeWidth}px ${layer.strokeColor || '#0f172a'}`
                                : undefined,
                            paintOrder: 'stroke fill',
                            textShadow:
                              (layer.textShadow ?? true)
                                ? '0 1px 3px rgba(0,0,0,0.45)'
                                : 'none',
                          }}
                          className="block whitespace-pre-wrap"
                        >
                          {layer.text}
                        </span>
                      )
                    )}

                    {layer.type === 'image' && layer.src && (
                      <div
                        className={`${getMaskClass(layer.mask)} ${layer.blendFabric ? 'mix-blend-multiply' : ''}`}
                        style={{
                          opacity: (layer.opacity ?? 100) / 100,
                          transform: `scaleX(${layer.flipX ? -1 : 1}) scaleY(${layer.flipY ? -1 : 1})`,
                        }}
                      >
                        <img
                          src={layer.src}
                          alt="Uploaded Artwork"
                          style={{
                            filter: `${getFilterStyle(layer.filter) === 'none' ? '' : getFilterStyle(layer.filter) + ' '}brightness(${layer.brightness ?? 100}%) contrast(${layer.contrast ?? 100}%)`.trim(),
                          }}
                          className="max-h-24 max-w-[120px] object-contain pointer-events-none"
                        />
                      </div>
                    )}

                    {layer.type === 'clipart' && (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-12 h-12 drop-shadow pointer-events-none"
                        fill={layer.color || '#E2B027'}
                      >
                        <path d={CLIPARTS.find((c) => c.id === layer.clipartId)?.svgPath || CLIPARTS[0].svgPath} />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      <CartDrawer currentCurrency="AED" onOpenQuoteModal={() => { }} />
    </div>
  );
}
