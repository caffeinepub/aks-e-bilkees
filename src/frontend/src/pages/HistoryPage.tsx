import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Clock,
  Download,
  ExternalLink,
  Heart,
  History,
  Share2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ShareModal } from "../components/ui/ShareModal";
import { useBackendActor } from "../lib/backend-client";
import { cn } from "../lib/utils";
import { useAuthStore } from "../stores/auth-store";
import { CONTENT_TYPE_COLORS, CONTENT_TYPE_LABELS } from "../types/content";
import type { ContentId, ContentPublic } from "../types/content";

function timeAgo(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  const now = Date.now();
  const diff = now - ms;

  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(ms).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function groupByDay(
  items: Array<{
    entry: { viewedAt: bigint; contentId: bigint };
    content: ContentPublic;
  }>,
) {
  const groups: Map<string, typeof items> = new Map();
  for (const item of items) {
    const ms = Number(item.entry.viewedAt / 1_000_000n);
    const now = Date.now();
    const diff = now - ms;
    const days = Math.floor(diff / 86_400_000);
    let label: string;
    if (days === 0) label = "Today";
    else if (days === 1) label = "Yesterday";
    else if (days < 7) label = `${days} days ago`;
    else
      label = new Date(ms).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(item);
  }
  return groups;
}

interface ContentDetailDialogProps {
  content: ContentPublic | null;
  open: boolean;
  onClose: () => void;
  isLiked: boolean;
  onLike: (id: ContentId) => void;
  onDownload: (id: ContentId) => void;
}

function ContentDetailDialog({
  content,
  open,
  onClose,
  isLiked,
  onLike,
  onDownload,
}: ContentDetailDialogProps) {
  const [shareOpen, setShareOpen] = useState(false);
  if (!content) return null;
  const typeColor = CONTENT_TYPE_COLORS[content.contentType];
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];

  return (
    <>
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent className="max-w-xl bg-card border-border/60 p-0 overflow-hidden">
          {/* Cover or gradient header */}
          {content.coverImageBlob ? (
            <div className="relative h-40 overflow-hidden">
              <img
                src={content.coverImageBlob.getDirectURL()}
                alt={content.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
            </div>
          ) : (
            <div className="h-20 bg-gradient-to-br from-accent/10 via-primary/5 to-card relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <BookOpen className="h-16 w-16 text-accent" />
              </div>
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 30% 50%, oklch(var(--accent) / 0.15) 0%, transparent 60%)",
                }}
              />
            </div>
          )}

          <div className="px-6 pb-6 pt-4">
            <DialogHeader className="mb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <Badge
                    variant="outline"
                    className={cn("text-[10px] border mb-2", typeColor)}
                  >
                    {typeLabel}
                  </Badge>
                  <DialogTitle className="font-display text-xl text-accent italic leading-snug">
                    {content.title}
                  </DialogTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    by {content.author}
                  </p>
                </div>
              </div>
            </DialogHeader>

            <Separator className="mb-4 bg-border/40" />

            <ScrollArea className="h-52 pr-2">
              <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap font-body">
                {content.fullText}
              </p>
            </ScrollArea>

            <Separator className="my-4 bg-border/40" />

            {/* Actions */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "gap-2 text-xs",
                  isLiked
                    ? "text-primary hover:text-primary/80"
                    : "text-muted-foreground hover:text-primary",
                )}
                onClick={() => onLike(content.id)}
                data-ocid="detail-btn-like"
              >
                <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
                <span>{content.likeCount.toString()} Likes</span>
              </Button>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs text-muted-foreground hover:text-accent"
                  onClick={() => setShareOpen(true)}
                  data-ocid="detail-btn-share"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs text-muted-foreground hover:text-primary"
                  onClick={() => onDownload(content.id)}
                  data-ocid="detail-btn-download"
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        content={content}
      />
    </>
  );
}

export default function HistoryPage() {
  const { actor, isFetching } = useBackendActor();
  const qc = useQueryClient();
  const { user } = useAuthStore();
  const [selectedContent, setSelectedContent] = useState<ContentPublic | null>(
    null,
  );
  const [detailOpen, setDetailOpen] = useState(false);

  const { data: historyEntries = [], isLoading: loadingHistory } = useQuery({
    queryKey: ["history"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHistory();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: contents = [], isLoading: loadingContents } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: likedIds = [] } = useQuery({
    queryKey: ["liked-ids"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLikedContentIds();
    },
    enabled: !!actor && !isFetching,
  });

  const likeMutation = useMutation({
    mutationFn: async ({ id, liked }: { id: ContentId; liked: boolean }) => {
      if (!actor) return;
      if (liked) await actor.unlikeContent(id);
      else await actor.likeContent(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      qc.invalidateQueries({ queryKey: ["liked-ids"] });
    },
    onError: () => toast.error("Could not update like."),
  });

  const downloadMutation = useMutation({
    mutationFn: async (id: ContentId) => {
      if (!actor) return;
      await actor.recordDownload(id);
    },
    onSuccess: (_, id) => {
      const content = contents.find((c) => c.id === id);
      if (content) {
        const text = `${content.title}\nby ${content.author}\n\n${content.fullText}`;
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${content.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
      toast.success("Downloaded!");
      qc.invalidateQueries({ queryKey: ["downloads"] });
    },
    onError: () => toast.error("Download failed."),
  });

  const isLoading = loadingHistory || loadingContents;

  const contentMap = new Map<string, ContentPublic>(
    contents.map((c) => [c.id.toString(), c]),
  );

  const historyWithContent = historyEntries
    .map((entry) => ({
      entry,
      content: contentMap.get(entry.contentId.toString()),
    }))
    .filter(
      (h): h is { entry: typeof h.entry; content: ContentPublic } =>
        h.content !== undefined,
    )
    .sort((a, b) => Number(b.entry.viewedAt - a.entry.viewedAt));

  const groups = groupByDay(historyWithContent);

  function openDetail(content: ContentPublic) {
    setSelectedContent(content);
    setDetailOpen(true);
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <>
      <div className="px-6 py-8 max-w-3xl mx-auto">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <History className="h-5 w-5 text-accent" />
            </div>
            <h2 className="font-display text-2xl text-accent italic">
              History
            </h2>
          </div>
          <p className="text-sm text-muted-foreground ml-[52px]">
            Your reading journey
          </p>
          {user && (
            <p className="text-xs text-muted-foreground/60 ml-[52px] mt-0.5">
              {historyWithContent.length} item
              {historyWithContent.length !== 1 ? "s" : ""} viewed
            </p>
          )}
          <div className="mt-4 h-px w-40 bg-gradient-to-r from-accent/40 to-transparent" />
        </motion.div>

        {/* Content */}
        {historyWithContent.length === 0 ? (
          <EmptyState
            icon={<History className="h-14 w-14" />}
            title="Start reading to build your history"
            description="Poetry, duas, and songs you explore will appear here as your personal reading journey."
            data-ocid="empty-state-history"
          />
        ) : (
          <div className="space-y-8" data-ocid="history-list">
            {Array.from(groups.entries()).map(([groupLabel, items], gi) => (
              <motion.div
                key={groupLabel}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: gi * 0.1, duration: 0.4 }}
              >
                {/* Group label */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                    {groupLabel}
                  </span>
                  <div className="flex-1 h-px bg-border/40" />
                </div>

                {/* Items */}
                <div className="space-y-2">
                  {items.map(({ entry, content }, i) => {
                    const isLiked = likedIds.some((id) => id === content.id);
                    const typeColor = CONTENT_TYPE_COLORS[content.contentType];
                    const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
                    const coverUrl = content.coverImageBlob?.getDirectURL();

                    return (
                      <motion.div
                        key={`${entry.contentId}-${entry.viewedAt}`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: gi * 0.1 + i * 0.04 }}
                        className={cn(
                          "group flex items-center gap-4 bg-card border border-border rounded-xl px-4 py-3.5",
                          "hover:border-accent/30 hover:shadow-elevated transition-smooth cursor-pointer",
                          "relative overflow-hidden",
                        )}
                        onClick={() => openDetail(content)}
                        data-ocid="history-item"
                      >
                        {/* Subtle left accent strip */}
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/0 via-accent/40 to-accent/0 opacity-0 group-hover:opacity-100 transition-smooth" />

                        {/* Cover thumbnail or icon */}
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden border border-border/60 bg-muted/30 flex items-center justify-center">
                          {coverUrl ? (
                            <img
                              src={coverUrl}
                              alt={content.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <BookOpen className="h-4 w-4 text-muted-foreground/50" />
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display text-sm font-medium text-foreground truncate">
                              {content.title}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-[10px] border flex-shrink-0",
                                typeColor,
                              )}
                            >
                              {typeLabel}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 truncate">
                            by {content.author}
                          </p>
                        </div>

                        {/* Right: timestamp + arrow */}
                        <div className="flex items-center gap-3 flex-shrink-0">
                          {isLiked && (
                            <Heart className="h-3 w-3 text-primary fill-current opacity-60" />
                          )}
                          <div className="text-right">
                            <div className="flex items-center gap-1 text-muted-foreground/60">
                              <Clock className="h-3 w-3" />
                              <span className="text-xs">
                                {timeAgo(entry.viewedAt)}
                              </span>
                            </div>
                          </div>
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/30 group-hover:text-accent/50 transition-smooth" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ContentDetailDialog
        content={selectedContent}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        isLiked={
          selectedContent
            ? likedIds.some((id) => id === selectedContent.id)
            : false
        }
        onLike={(id) => {
          const liked = likedIds.some((lid) => lid === id);
          likeMutation.mutate({ id, liked });
        }}
        onDownload={(id) => downloadMutation.mutate(id)}
      />
    </>
  );
}
