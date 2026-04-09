import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Download, FileText } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useBackendActor } from "../lib/backend-client";
import { CONTENT_TYPE_COLORS, CONTENT_TYPE_LABELS } from "../types/content";
import type { ContentPublic } from "../types/content";

export default function DownloadsPage() {
  const { actor, isFetching } = useBackendActor();

  const { data: downloadEntries = [], isLoading: loadingDownloads } = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDownloads();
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

  const isLoading = loadingDownloads || loadingContents;
  const contentMap = new Map<string, ContentPublic>(
    contents.map((c) => [c.id.toString(), c]),
  );

  const downloadsWithContent = downloadEntries
    .map((entry) => ({
      entry,
      content: contentMap.get(entry.contentId.toString()),
    }))
    .filter((d) => d.content !== undefined)
    .sort((a, b) => Number(b.entry.downloadedAt - a.entry.downloadedAt));

  function downloadContent(content: ContentPublic) {
    const text = `${content.title}\nby ${content.author}\n\n${content.fullText}`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${content.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded successfully!");
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="px-6 py-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent/10 border border-accent/20">
            <Download className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="font-display text-3xl italic gold-shimmer leading-tight">
              Downloads
            </h1>
            <p className="text-xs text-muted-foreground tracking-wider uppercase font-body mt-0.5">
              Your saved collection
            </p>
          </div>
        </div>
        {/* Decorative divider */}
        <div className="mt-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-accent/40 via-accent/10 to-transparent" />
          <span className="text-accent/40 text-xs font-mono">
            {downloadsWithContent.length} item
            {downloadsWithContent.length !== 1 ? "s" : ""}
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent/20" />
        </div>
      </motion.div>

      {/* Content */}
      {downloadsWithContent.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <EmptyState
            icon={<Download className="h-14 w-14" />}
            title="No downloads yet"
            description="Tap the download icon on any content to save it here for offline access."
            data-ocid="empty-state-downloads"
          />
        </motion.div>
      ) : (
        <div className="space-y-3" data-ocid="downloads-list">
          {downloadsWithContent.map(({ entry, content }, i) => {
            if (!content) return null;
            const date = new Date(Number(entry.downloadedAt / 1_000_000n));
            const formattedDate = date.toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });

            return (
              <motion.div
                key={`${entry.contentId}-${entry.downloadedAt}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="group relative flex items-start gap-4 bg-card border border-border rounded-xl px-5 py-4 hover:border-accent/30 hover:bg-card/80 transition-smooth shadow-subtle"
                data-ocid="download-item"
              >
                {/* Left icon */}
                <div className="flex-shrink-0 mt-0.5">
                  <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-accent/8 border border-accent/15 group-hover:border-accent/30 transition-smooth">
                    <FileText className="h-4 w-4 text-accent/70 group-hover:text-accent transition-smooth" />
                  </div>
                </div>

                {/* Content info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 flex-wrap mb-1">
                    <span className="font-display text-base font-medium text-foreground leading-snug truncate max-w-xs italic">
                      {content.title}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] px-1.5 py-0 h-5 border font-body shrink-0 ${CONTENT_TYPE_COLORS[content.contentType]}`}
                    >
                      {CONTENT_TYPE_LABELS[content.contentType]}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground font-body">
                    <span>by {content.author}</span>
                    <span className="text-border">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formattedDate}
                    </span>
                  </div>

                  {/* Preview snippet from full text */}
                  {content.fullText && (
                    <p className="mt-2 text-xs text-muted-foreground/70 font-body line-clamp-1 italic">
                      {content.fullText.slice(0, 80)}…
                    </p>
                  )}
                </div>

                {/* Re-download button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-accent hover:bg-accent/10 flex-shrink-0 rounded-lg transition-smooth"
                  onClick={() => downloadContent(content)}
                  aria-label="Download again"
                  data-ocid="btn-redownload"
                >
                  <Download className="h-4 w-4" />
                </Button>

                {/* Gold accent line on left edge */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-0.5 rounded-full bg-accent/0 group-hover:bg-accent/40 transition-smooth" />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
