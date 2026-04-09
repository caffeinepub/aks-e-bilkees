import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Download,
  Heart,
  Loader2,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ContentCard } from "../components/ui/ContentCard";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ShareModal } from "../components/ui/ShareModal";
import { useBackendActor } from "../lib/backend-client";
import { cn } from "../lib/utils";
import { useAuthStore } from "../stores/auth-store";
import {
  CONTENT_TYPE_COLORS,
  CONTENT_TYPE_LABELS,
  type ContentId,
  type ContentPublic,
  ContentType,
} from "../types/content";

type FilterTab = "all" | ContentType;

const FILTER_TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: ContentType.poetry, label: "Poetry" },
  { value: ContentType.dua, label: "Dua" },
  { value: ContentType.song, label: "Song" },
];

// 5 min stale, 10 min gc — content stays cached between tab switches
const QUERY_OPTIONS = {
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
} as const;

interface DetailDrawerProps {
  content: ContentPublic | null;
  isLiked: boolean;
  isLikePending: boolean;
  isDownloadPending: boolean;
  onClose: () => void;
  onLike: (id: ContentId) => void;
  onDownload: (id: ContentId) => void;
}

function DetailDrawer({
  content,
  isLiked,
  isLikePending,
  isDownloadPending,
  onClose,
  onLike,
  onDownload,
}: DetailDrawerProps) {
  const [shareOpen, setShareOpen] = useState(false);

  if (!content) return null;

  const typeColor = CONTENT_TYPE_COLORS[content.contentType];
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
  const coverUrl = content.coverImageBlob?.getDirectURL();

  return (
    <>
      <Sheet open={!!content} onOpenChange={(v) => !v && onClose()}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg bg-card border-border p-0 flex flex-col"
          data-ocid="detail-drawer"
        >
          {/* Cover / hero */}
          {coverUrl ? (
            <div className="relative h-48 overflow-hidden flex-shrink-0">
              <img
                src={coverUrl}
                alt={content.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-smooth"
                aria-label="Close"
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="relative h-32 bg-gradient-to-br from-muted/60 to-card flex items-center justify-center flex-shrink-0">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 50% 50%, oklch(var(--accent)) 0%, transparent 65%)",
                }}
              />
              <Sparkles className="h-12 w-12 text-accent/30" />
              <button
                onClick={onClose}
                type="button"
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-smooth"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <Badge
              variant="outline"
              className={cn("text-[10px] font-medium mb-3 border", typeColor)}
            >
              {typeLabel}
            </Badge>

            <h2 className="font-display text-2xl font-semibold text-foreground leading-snug mb-1">
              {content.title}
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              by {content.author}
            </p>

            <Separator className="opacity-20 mb-5" />

            <p className="font-display text-base leading-[1.9] text-foreground/90 whitespace-pre-wrap">
              {content.fullText}
            </p>
          </div>

          {/* Footer actions */}
          <div className="border-t border-border bg-card px-6 py-4 flex items-center justify-between gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              className={cn(
                "gap-2 text-sm transition-smooth",
                isLiked
                  ? "text-primary hover:text-primary/80"
                  : "text-muted-foreground hover:text-primary",
              )}
              onClick={() => onLike(content.id)}
              disabled={isLikePending}
              data-ocid="detail-btn-like"
            >
              {isLikePending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
              )}
              <span>{content.likeCount.toString()}</span>
            </Button>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-border hover:border-accent/30 hover:text-accent text-sm"
                onClick={() => setShareOpen(true)}
                data-ocid="detail-btn-share"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-border hover:border-primary/30 hover:text-primary text-sm"
                onClick={() => onDownload(content.id)}
                disabled={isDownloadPending}
                data-ocid="detail-btn-download"
              >
                {isDownloadPending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                Download
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {shareOpen && (
        <ShareModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          content={content}
        />
      )}
    </>
  );
}

export default function HomePage() {
  const { actor, isFetching } = useBackendActor();
  const qc = useQueryClient();
  const { user, setAdmin } = useAuthStore();

  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [detailContent, setDetailContent] = useState<ContentPublic | null>(
    null,
  );

  // Sync user profile to backend once actor is ready
  useEffect(() => {
    if (!actor || isFetching || !user?.name) return;
    actor.saveCallerUserProfile(user.name).catch(() => {});
    actor
      .isCallerAdmin()
      .then((isAdmin) => {
        if (isAdmin !== user.isAdmin) setAdmin(isAdmin);
      })
      .catch(() => {});
  }, [actor, isFetching, user?.name, user?.isAdmin, setAdmin]);

  // FIX: enabled as soon as !!actor — do NOT block on isFetching
  const { data: contents = [], isLoading } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor,
    ...QUERY_OPTIONS,
  });

  const { data: likedIds = [] } = useQuery({
    queryKey: ["liked-ids"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLikedContentIds();
    },
    enabled: !!actor,
    ...QUERY_OPTIONS,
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
        toast.success("Downloaded!");
      }
    },
    onError: () => toast.error("Download failed."),
  });

  function handleCardClick(id: ContentId) {
    const content = contents.find((c) => c.id === id);
    if (content) {
      setDetailContent(content);
      actor?.recordView(id).catch(() => {});
    }
  }

  function handleLike(id: ContentId) {
    const liked = likedIds.some((lid) => lid === id);
    likeMutation.mutate({ id, liked });
  }

  const filteredContents =
    activeFilter === "all"
      ? contents
      : contents.filter((c) => c.contentType === activeFilter);

  const detailIsLiked = detailContent
    ? likedIds.some((id) => id === detailContent.id)
    : false;

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="relative px-6 pt-10 pb-8 text-center border-b border-border/40 bg-gradient-to-b from-card/80 to-background overflow-hidden"
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 50% at 50% 0%, oklch(var(--accent)) 0%, transparent 70%)",
          }}
        />
        <h1 className="font-display text-4xl md:text-5xl italic gold-shimmer mb-2 relative">
          Aks-e-bilkees
        </h1>
        {user && (
          <p className="text-muted-foreground text-sm md:text-base relative">
            Welcome,{" "}
            <span className="text-foreground font-medium">{user.name}</span> ·{" "}
            <span className="italic">Explorations in Faith &amp; Love</span>
          </p>
        )}
        <div className="mt-4 flex justify-center">
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        </div>
      </motion.div>

      {/* Filter tabs */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border/40 px-6 py-3">
        <Tabs
          value={activeFilter}
          onValueChange={(v) => setActiveFilter(v as FilterTab)}
        >
          <TabsList
            className="bg-muted/50 border border-border/40 h-9"
            data-ocid="filter-tabs"
          >
            {FILTER_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-xs px-4 data-[state=active]:bg-card data-[state=active]:text-accent data-[state=active]:shadow-sm"
                data-ocid={`filter-${tab.value}`}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Content area */}
      <div className="flex-1 px-6 py-6">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center py-24"
            data-ocid="loading-spinner"
          >
            <LoadingSpinner
              size="lg"
              message="Loading your poetry collection..."
            />
          </motion.div>
        ) : filteredContents.length === 0 ? (
          <AnimatePresence mode="wait">
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <EmptyState
                icon={<BookOpen className="h-16 w-16" />}
                title={
                  activeFilter === "all"
                    ? "No content yet. Check back soon!"
                    : `No ${CONTENT_TYPE_LABELS[activeFilter as ContentType]} yet`
                }
                description={
                  activeFilter === "all"
                    ? "Poetry, duas, and songs will appear here once the admin begins uploading content."
                    : `Check back soon — ${CONTENT_TYPE_LABELS[activeFilter as ContentType].toLowerCase()} content is on its way.`
                }
                data-ocid="empty-state-home"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
              data-ocid="content-grid"
            >
              {filteredContents.map((content, i) => (
                <ContentCard
                  key={content.id.toString()}
                  content={content}
                  isLiked={likedIds.some((id) => id === content.id)}
                  isLikePending={
                    likeMutation.isPending &&
                    likeMutation.variables?.id === content.id
                  }
                  onLike={handleLike}
                  onDownload={(id) => downloadMutation.mutate(id)}
                  onClick={handleCardClick}
                  index={i}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Detail drawer */}
      <DetailDrawer
        content={detailContent}
        isLiked={detailIsLiked}
        isLikePending={
          likeMutation.isPending &&
          likeMutation.variables?.id === detailContent?.id
        }
        isDownloadPending={
          downloadMutation.isPending &&
          downloadMutation.variables === detailContent?.id
        }
        onClose={() => setDetailContent(null)}
        onLike={handleLike}
        onDownload={(id) => downloadMutation.mutate(id)}
      />
    </div>
  );
}
