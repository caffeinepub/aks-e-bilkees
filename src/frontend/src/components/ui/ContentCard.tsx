import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { BookOpen, Download, Heart, Loader2, Share2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "../../lib/utils";
import { CONTENT_TYPE_COLORS, CONTENT_TYPE_LABELS } from "../../types/content";
import type { ContentPublic } from "../../types/content";
import { ShareModal } from "./ShareModal";

interface ContentCardProps {
  content: ContentPublic;
  isLiked?: boolean;
  isLikePending?: boolean;
  onLike?: (id: bigint) => void;
  onDownload?: (id: bigint) => void;
  onClick?: (id: bigint) => void;
  index?: number;
}

export function ContentCard({
  content,
  isLiked,
  isLikePending,
  onLike,
  onDownload,
  onClick,
  index = 0,
}: ContentCardProps) {
  const [shareOpen, setShareOpen] = useState(false);

  const coverUrl = content.coverImageBlob?.getDirectURL();
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
  const typeColor = CONTENT_TYPE_COLORS[content.contentType];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay: index * 0.07,
          ease: [0.4, 0, 0.2, 1],
        }}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
      >
        <Card
          className={cn(
            "group relative overflow-hidden cursor-pointer transition-smooth border border-border",
            "hover:border-accent/30 hover:shadow-elevated bg-card",
            isLiked && "border-primary/20",
          )}
          onClick={() => onClick?.(content.id)}
          data-ocid="content-card"
        >
          {/* Cover image or calligraphy placeholder */}
          {coverUrl ? (
            <div className="relative h-36 overflow-hidden">
              <img
                src={coverUrl}
                alt={content.title}
                className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
            </div>
          ) : (
            <div className="relative h-28 bg-gradient-to-br from-muted/50 to-card flex items-center justify-center overflow-hidden">
              <BookOpen className="h-10 w-10 text-muted-foreground/20" />
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, oklch(var(--accent)) 0%, transparent 70%)",
                }}
              />
            </div>
          )}

          <CardContent className="px-4 pt-3 pb-2">
            {/* Type badge */}
            <Badge
              variant="outline"
              className={cn("text-[10px] font-medium mb-2 border", typeColor)}
            >
              {typeLabel}
            </Badge>

            {/* Title */}
            <h3 className="font-display text-base font-semibold text-card-foreground line-clamp-2 mb-1 leading-snug">
              {content.title}
            </h3>

            {/* Author */}
            <p className="text-xs text-muted-foreground mb-2">
              by {content.author}
            </p>

            {/* Preview text */}
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {content.fullText.slice(0, 100)}
              {content.fullText.length > 100 && "…"}
            </p>
          </CardContent>

          <CardFooter className="px-4 pb-3 pt-2 border-t border-border/50 flex items-center justify-between">
            {/* Like button */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "gap-1.5 px-2 h-8 text-xs transition-smooth",
                isLiked
                  ? "text-primary hover:text-primary/80"
                  : "text-muted-foreground hover:text-primary",
              )}
              onClick={(e) => {
                e.stopPropagation();
                onLike?.(content.id);
              }}
              disabled={isLikePending}
              data-ocid="btn-like"
            >
              {isLikePending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Heart
                  className={cn("h-3.5 w-3.5", isLiked && "fill-current")}
                />
              )}
              <span>{content.likeCount.toString()}</span>
            </Button>

            <div className="flex gap-1">
              {/* Share */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-accent"
                onClick={(e) => {
                  e.stopPropagation();
                  setShareOpen(true);
                }}
                aria-label="Share"
                data-ocid="btn-share"
              >
                <Share2 className="h-3.5 w-3.5" />
              </Button>

              {/* Download */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  onDownload?.(content.id);
                }}
                aria-label="Download"
                data-ocid="btn-download"
              >
                <Download className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        content={content}
      />
    </>
  );
}
