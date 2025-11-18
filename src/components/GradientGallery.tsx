import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { cn } from './ui/utils';
import { Button } from './ui/button';

interface Gradient {
  id: number;
  name: string;
  css: string;
  description: string;
  hex: string[];
  tags: string[];
}

const gradients: Gradient[] = [
  {
    id: 1,
    name: "Hyper",
    css: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    description: "A vibrant blend of pink and purple, evoking a sense of high energy and futuristic creativity. Perfect for modern SaaS dashboards or eye-catching buttons.",
    hex: ["#ec4899", "#8b5cf6"],
    tags: ["Vibrant", "Neon", "Pink"]
  },
  {
    id: 2,
    name: "Oceanic",
    css: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    description: "Calm and deep, this gradient shifts from cyan to blue like the open sea. Ideal for productivity tools and calming user interfaces.",
    hex: ["#06b6d4", "#3b82f6"],
    tags: ["Cool", "Blue", "Fresh"]
  },
  {
    id: 3,
    name: "Sunset",
    css: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    description: "Warm and inviting, capturing the golden hour with amber transitions into bold red. Great for call-to-actions or highlighting important alerts.",
    hex: ["#f59e0b", "#ef4444"],
    tags: ["Warm", "Orange", "Red"]
  },
  {
    id: 4,
    name: "Emerald",
    css: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
    description: "A lush, natural gradient moving from light mint to deep emerald green. Symbolizes growth, success, and financial stability.",
    hex: ["#34d399", "#059669"],
    tags: ["Nature", "Green", "Growth"]
  },
  {
    id: 5,
    name: "Dusk",
    css: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    description: "Mysterious and elegant, blending indigo into a rich purple. This gradient works beautifully for dark mode themes and premium products.",
    hex: ["#6366f1", "#a855f7"],
    tags: ["Dark", "Purple", "Elegant"]
  },
  {
    id: 6,
    name: "Lemonade",
    css: "linear-gradient(135deg, #fcd34d 0%, #f97316 100%)",
    description: "Zesty and fresh, a bright yellow shifting into energetic orange. Brings a cheerful and optimistic vibe to any layout.",
    hex: ["#fcd34d", "#f97316"],
    tags: ["Bright", "Citrus", "Fun"]
  },
  {
    id: 7,
    name: "Glacier",
    css: "linear-gradient(135deg, #e0f2fe 0%, #7dd3fc 100%)",
    description: "Subtle and airy, a very light blue gradient that feels like ice and sky. Excellent for backgrounds and minimalist designs.",
    hex: ["#e0f2fe", "#7dd3fc"],
    tags: ["Light", "Subtle", "Clean"]
  },
  {
    id: 8,
    name: "Midnight",
    css: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
    description: "Deep slate tones that provide a solid, neutral foundation. A sophisticated choice for footers or dark interfaces.",
    hex: ["#1e293b", "#0f172a"],
    tags: ["Dark", "Neutral", "Corporate"]
  }
];

export function GradientGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    toast.success(`Copied ${hex} to clipboard`);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-4">
        {gradients.map((grad) => (
          <motion.div
            key={grad.id}
            layoutId={`card-container-${grad.id}`}
            onClick={() => setSelectedId(grad.id)}
            className="cursor-pointer group relative aspect-[4/3] rounded-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div
              layoutId={`gradient-bg-${grad.id}`}
              className="w-full h-full"
              style={{ background: grad.css }}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Card */}
            <motion.div
              layoutId={`card-container-${selectedId}`}
              className="w-full max-w-lg bg-card rounded-card overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(null);
                }}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 text-white hover:bg-black/30 transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Gradient Header */}
              <motion.div
                layoutId={`gradient-bg-${selectedId}`}
                className="w-full h-64 shrink-0"
                style={{ background: gradients.find(g => g.id === selectedId)?.css }}
              />

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.1 }}
                className="p-6 md:p-8 overflow-y-auto bg-card"
              >
                {(() => {
                  const grad = gradients.find((g) => g.id === selectedId);
                  if (!grad) return null;
                  
                  return (
                    <div className="space-y-6">
                      <div>
                        <h2 className="mb-2">{grad.name}</h2>
                        <p className="text-muted-foreground">{grad.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {grad.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <label className="text-muted-foreground uppercase tracking-wider text-xs font-semibold">Color Stops</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {grad.hex.map((hex, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border bg-background/50">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-md shadow-sm" style={{ backgroundColor: hex }} />
                                <span className="font-mono text-sm">{hex}</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleCopy(hex)}
                              >
                                {copiedHex === hex ? (
                                  <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                  <Copy className="w-4 h-4 text-muted-foreground" />
                                )}
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                         <label className="text-muted-foreground uppercase tracking-wider text-xs font-semibold mb-2 block">CSS Code</label>
                         <div className="p-4 rounded-lg bg-secondary/50 font-mono text-xs text-secondary-foreground break-all relative group">
                            {grad.css}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => handleCopy(grad.css)}
                              >
                                 <Copy className="w-4 h-4" />
                            </Button>
                         </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
