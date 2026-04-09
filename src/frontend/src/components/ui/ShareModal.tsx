import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Check, Copy, ExternalLink, Image, Share2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { cn } from "../../lib/utils";
import type { ContentPublic } from "../../types/content";
import { CONTENT_TYPE_LABELS } from "../../types/content";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  content: ContentPublic;
}

export function ShareModal({ open, onClose, content }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const shareText = `${content.title}\nby ${content.author}\n\n${content.fullText.slice(0, 200)}${content.fullText.length > 200 ? "…" : ""}\n\n— Shared from Aks-e-Bilkees`;

  async function handleCopyText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Failed to copy. Please try manually.");
    }
  }

  async function handleGenerateImage() {
    setGeneratingImage(true);
    try {
      if (!cardRef.current) {
        toast.error("Could not find content to capture.");
        return;
      }

      // Use Canvas API to create a simple image card
      const card = cardRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = card.offsetWidth * 2;
      canvas.height = card.offsetHeight * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas not supported");

      ctx.scale(2, 2);
      ctx.fillStyle = "#1a1830";
      ctx.fillRect(0, 0, card.offsetWidth, card.offsetHeight);

      // Draw text content manually
      const title = content.title;
      const author = `by ${content.author}`;
      const text = content.fullText.slice(0, 160);
      const padding = 20;
      let y = padding + 16;

      ctx.fillStyle = "#c9a84c";
      ctx.font = "bold 16px serif";
      ctx.fillText(CONTENT_TYPE_LABELS[content.contentType], padding, y);
      y += 28;

      ctx.fillStyle = "#f0e8d0";
      ctx.font = "bold 18px serif";
      const wrappedTitle = wrapText(ctx, title, card.offsetWidth - padding * 2);
      for (const line of wrappedTitle) {
        ctx.fillText(line, padding, y);
        y += 24;
      }

      ctx.fillStyle = "#8a7e6a";
      ctx.font = "12px sans-serif";
      ctx.fillText(author, padding, y + 4);
      y += 24;

      ctx.fillStyle = "#c0b090";
      ctx.font = "italic 13px serif";
      const wrappedText = wrapText(ctx, text, card.offsetWidth - padding * 2);
      for (const line of wrappedText.slice(0, 5)) {
        ctx.fillText(line, padding, y);
        y += 20;
      }

      ctx.fillStyle = "#c9a84c";
      ctx.font = "11px serif";
      ctx.textAlign = "right";
      ctx.fillText(
        "— Aks-e-Bilkees",
        card.offsetWidth - padding,
        card.offsetHeight - 12,
      );

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${content.title.replace(/\s+/g, "-").toLowerCase()}.png`;
      a.click();
      toast.success("Image saved!");
    } catch {
      toast.error("Could not generate image. Try copying the text instead.");
    } finally {
      setGeneratingImage(false);
    }
  }

  function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
  ): string[] {
    const words = text.split(" ");
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function handleWhatsApp() {
    const encoded = encodeURIComponent(shareText);
    window.open(
      `https://wa.me/?text=${encoded}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function handleNativeShare() {
    if (navigator.share) {
      navigator
        .share({
          title: content.title,
          text: shareText,
        })
        .catch(() => {
          /* user cancelled */
        });
    } else {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${content.title} — Aks-e-Bilkees`)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  }

  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-md bg-card border-border"
        data-ocid="share-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg text-accent">
            Share
          </DialogTitle>
        </DialogHeader>

        {/* Shareable card preview */}
        <div
          ref={cardRef}
          className="rounded-lg p-5 bg-gradient-to-br from-card to-muted border border-accent/20 mb-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border border-accent/30 text-accent bg-accent/5">
              {typeLabel}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground mb-1">
            {content.title}
          </h3>
          <p className="text-xs text-muted-foreground mb-3">
            by {content.author}
          </p>
          <p className="text-sm text-foreground/80 leading-relaxed line-clamp-4 italic font-display">
            {content.fullText.slice(0, 180)}
            {content.fullText.length > 180 && "…"}
          </p>
          <p className="text-[10px] text-accent/60 mt-3 text-right">
            — Aks-e-Bilkees
          </p>
        </div>

        <Separator className="opacity-30" />

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 mt-1">
          <Button
            variant="outline"
            className={cn(
              "gap-2 text-sm border-border hover:border-accent/30 hover:text-accent",
              copied && "border-primary/30 text-primary",
            )}
            onClick={handleCopyText}
            data-ocid="btn-copy-text"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied!" : "Copy Text"}
          </Button>

          <Button
            variant="outline"
            className="gap-2 text-sm border-border hover:border-accent/30 hover:text-accent"
            onClick={handleGenerateImage}
            disabled={generatingImage}
            data-ocid="btn-save-image"
          >
            <Image className="h-4 w-4" />
            {generatingImage ? "Generating…" : "Save Image"}
          </Button>

          <Button
            variant="outline"
            className="gap-2 text-sm border-border hover:border-green-500/30 hover:text-green-500"
            onClick={handleWhatsApp}
            data-ocid="btn-whatsapp"
          >
            <ExternalLink className="h-4 w-4" />
            WhatsApp
          </Button>

          <Button
            variant="outline"
            className="gap-2 text-sm border-border hover:border-accent/30 hover:text-accent"
            onClick={handleNativeShare}
            data-ocid="btn-social-share"
          >
            <Share2 className="h-4 w-4" />
            Share…
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
