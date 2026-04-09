import { j as jsxRuntimeExports, c as cn, r as reactExports, m as motion, B as Button, D as Download, d as useQueryClient, u as useAuthStore, L as LoadingSpinner, A as AnimatePresence, b as ue, S as Sheet, e as SheetContent, X } from "./index-Ca4AP_QX.js";
import { C as CONTENT_TYPE_LABELS, a as CONTENT_TYPE_COLORS, B as Badge } from "./content-Ds6qo58C.js";
import { S as Separator } from "./separator-FeYFcyw6.js";
import { L as LoaderCircle, T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-CLJkX6oQ.js";
import { u as useBackendActor, a as useQuery, C as ContentType } from "./backend-client-DwCGXhYx.js";
import { u as useMutation } from "./useMutation-BuWWrO0L.js";
import { S as ShareModal } from "./ShareModal-EN8iyANY.js";
import { B as BookOpen } from "./image-BbHx0YgP.js";
import { H as Heart } from "./heart-SVtP3uWN.js";
import { S as Share2 } from "./share-2-CHeYQjcC.js";
import { E as EmptyState } from "./EmptyState-D3r_SaxV.js";
import { S as Sparkles } from "./sparkles-CHUJ0IfD.js";
import "./index-ws5JCnVl.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-footer",
      className: cn("flex items-center px-6 [.border-t]:pt-6", className),
      ...props
    }
  );
}
function ContentCard({
  content,
  isLiked,
  isLikePending,
  onLike,
  onDownload,
  onClick,
  index = 0
}) {
  var _a;
  const [shareOpen, setShareOpen] = reactExports.useState(false);
  const coverUrl = (_a = content.coverImageBlob) == null ? void 0 : _a.getDirectURL();
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
  const typeColor = CONTENT_TYPE_COLORS[content.contentType];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.4,
          delay: index * 0.07,
          ease: [0.4, 0, 0.2, 1]
        },
        whileHover: { y: -3, transition: { duration: 0.2 } },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: cn(
              "group relative overflow-hidden cursor-pointer transition-smooth border border-border",
              "hover:border-accent/30 hover:shadow-elevated bg-card",
              isLiked && "border-primary/20"
            ),
            onClick: () => onClick == null ? void 0 : onClick(content.id),
            "data-ocid": "content-card",
            children: [
              coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-36 overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: coverUrl,
                    alt: content.title,
                    className: "w-full h-full object-cover transition-smooth group-hover:scale-105"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 bg-gradient-to-br from-muted/50 to-card flex items-center justify-center overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 text-muted-foreground/20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0 opacity-5",
                    style: {
                      backgroundImage: "radial-gradient(circle at 50% 50%, oklch(var(--accent)) 0%, transparent 70%)"
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-4 pt-3 pb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn("text-[10px] font-medium mb-2 border", typeColor),
                    children: typeLabel
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-card-foreground line-clamp-2 mb-1 leading-snug", children: content.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-2", children: [
                  "by ",
                  content.author
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: [
                  content.fullText.slice(0, 100),
                  content.fullText.length > 100 && "…"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardFooter, { className: "px-4 pb-3 pt-2 border-t border-border/50 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: cn(
                      "gap-1.5 px-2 h-8 text-xs transition-smooth",
                      isLiked ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"
                    ),
                    onClick: (e) => {
                      e.stopPropagation();
                      onLike == null ? void 0 : onLike(content.id);
                    },
                    disabled: isLikePending,
                    "data-ocid": "btn-like",
                    children: [
                      isLikePending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Heart,
                        {
                          className: cn("h-3.5 w-3.5", isLiked && "fill-current")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: content.likeCount.toString() })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 text-muted-foreground hover:text-accent",
                      onClick: (e) => {
                        e.stopPropagation();
                        setShareOpen(true);
                      },
                      "aria-label": "Share",
                      "data-ocid": "btn-share",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 text-muted-foreground hover:text-primary",
                      onClick: (e) => {
                        e.stopPropagation();
                        onDownload == null ? void 0 : onDownload(content.id);
                      },
                      "aria-label": "Download",
                      "data-ocid": "btn-download",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ShareModal,
      {
        open: shareOpen,
        onClose: () => setShareOpen(false),
        content
      }
    )
  ] });
}
const FILTER_TABS = [
  { value: "all", label: "All" },
  { value: ContentType.poetry, label: "Poetry" },
  { value: ContentType.dua, label: "Dua" },
  { value: ContentType.song, label: "Song" }
];
const QUERY_OPTIONS = {
  staleTime: 5 * 60 * 1e3,
  gcTime: 10 * 60 * 1e3
};
function DetailDrawer({
  content,
  isLiked,
  isLikePending,
  isDownloadPending,
  onClose,
  onLike,
  onDownload
}) {
  var _a;
  const [shareOpen, setShareOpen] = reactExports.useState(false);
  if (!content) return null;
  const typeColor = CONTENT_TYPE_COLORS[content.contentType];
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
  const coverUrl = (_a = content.coverImageBlob) == null ? void 0 : _a.getDirectURL();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open: !!content, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      SheetContent,
      {
        side: "right",
        className: "w-full sm:max-w-lg bg-card border-border p-0 flex flex-col",
        "data-ocid": "detail-drawer",
        children: [
          coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: coverUrl,
                alt: content.title,
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: onClose,
                className: "absolute top-3 right-3 h-8 w-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-smooth",
                "aria-label": "Close",
                type: "button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-32 bg-gradient-to-br from-muted/60 to-card flex items-center justify-center flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 opacity-10",
                style: {
                  backgroundImage: "radial-gradient(ellipse at 50% 50%, oklch(var(--accent)) 0%, transparent 65%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-12 w-12 text-accent/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: onClose,
                type: "button",
                className: "absolute top-3 right-3 h-8 w-8 rounded-full bg-card/80 flex items-center justify-center text-foreground hover:bg-card transition-smooth",
                "aria-label": "Close",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-6 py-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: cn("text-[10px] font-medium mb-3 border", typeColor),
                children: typeLabel
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground leading-snug mb-1", children: content.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-4", children: [
              "by ",
              content.author
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "opacity-20 mb-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base leading-[1.9] text-foreground/90 whitespace-pre-wrap", children: content.fullText })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-card px-6 py-4 flex items-center justify-between gap-2 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                className: cn(
                  "gap-2 text-sm transition-smooth",
                  isLiked ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"
                ),
                onClick: () => onLike(content.id),
                disabled: isLikePending,
                "data-ocid": "detail-btn-like",
                children: [
                  isLikePending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("h-4 w-4", isLiked && "fill-current") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: content.likeCount.toString() })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-2 border-border hover:border-accent/30 hover:text-accent text-sm",
                  onClick: () => setShareOpen(true),
                  "data-ocid": "detail-btn-share",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-3.5 w-3.5" }),
                    "Share"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-2 border-border hover:border-primary/30 hover:text-primary text-sm",
                  onClick: () => onDownload(content.id),
                  disabled: isDownloadPending,
                  "data-ocid": "detail-btn-download",
                  children: [
                    isDownloadPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    "Download"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ) }),
    shareOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ShareModal,
      {
        open: shareOpen,
        onClose: () => setShareOpen(false),
        content
      }
    )
  ] });
}
function HomePage() {
  var _a;
  const { actor, isFetching } = useBackendActor();
  const qc = useQueryClient();
  const { user, setAdmin } = useAuthStore();
  const [activeFilter, setActiveFilter] = reactExports.useState("all");
  const [detailContent, setDetailContent] = reactExports.useState(
    null
  );
  reactExports.useEffect(() => {
    if (!actor || isFetching || !(user == null ? void 0 : user.name)) return;
    actor.saveCallerUserProfile(user.name).catch(() => {
    });
    actor.isCallerAdmin().then((isAdmin) => {
      if (isAdmin !== user.isAdmin) setAdmin(isAdmin);
    }).catch(() => {
    });
  }, [actor, isFetching, user == null ? void 0 : user.name, user == null ? void 0 : user.isAdmin, setAdmin]);
  const { data: contents = [], isLoading } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor,
    ...QUERY_OPTIONS
  });
  const { data: likedIds = [] } = useQuery({
    queryKey: ["liked-ids"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLikedContentIds();
    },
    enabled: !!actor,
    ...QUERY_OPTIONS
  });
  const likeMutation = useMutation({
    mutationFn: async ({ id, liked }) => {
      if (!actor) return;
      if (liked) await actor.unlikeContent(id);
      else await actor.likeContent(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      qc.invalidateQueries({ queryKey: ["liked-ids"] });
    },
    onError: () => ue.error("Could not update like.")
  });
  const downloadMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) return;
      await actor.recordDownload(id);
    },
    onSuccess: (_, id) => {
      const content = contents.find((c) => c.id === id);
      if (content) {
        const text = `${content.title}
by ${content.author}

${content.fullText}`;
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${content.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        ue.success("Downloaded!");
      }
    },
    onError: () => ue.error("Download failed.")
  });
  function handleCardClick(id) {
    const content = contents.find((c) => c.id === id);
    if (content) {
      setDetailContent(content);
      actor == null ? void 0 : actor.recordView(id).catch(() => {
      });
    }
  }
  function handleLike(id) {
    const liked = likedIds.some((lid) => lid === id);
    likeMutation.mutate({ id, liked });
  }
  const filteredContents = activeFilter === "all" ? contents : contents.filter((c) => c.contentType === activeFilter);
  const detailIsLiked = detailContent ? likedIds.some((id) => id === detailContent.id) : false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
        className: "relative px-6 pt-10 pb-8 text-center border-b border-border/40 bg-gradient-to-b from-card/80 to-background overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none opacity-20",
              style: {
                backgroundImage: "radial-gradient(ellipse 70% 50% at 50% 0%, oklch(var(--accent)) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl italic gold-shimmer mb-2 relative", children: "Aks-e-bilkees" }),
          user && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm md:text-base relative", children: [
            "Welcome,",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: user.name }),
            " ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Explorations in Faith & Love" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border/40 px-6 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        value: activeFilter,
        onValueChange: (v) => setActiveFilter(v),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsList,
          {
            className: "bg-muted/50 border border-border/40 h-9",
            "data-ocid": "filter-tabs",
            children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              TabsTrigger,
              {
                value: tab.value,
                className: "text-xs px-4 data-[state=active]:bg-card data-[state=active]:text-accent data-[state=active]:shadow-sm",
                "data-ocid": `filter-${tab.value}`,
                children: tab.label
              },
              tab.value
            ))
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-6 py-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
        className: "flex flex-col items-center justify-center py-24",
        "data-ocid": "loading-spinner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          LoadingSpinner,
          {
            size: "lg",
            message: "Loading your poetry collection..."
          }
        )
      },
      "loading"
    ) : filteredContents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.97 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-16 w-16" }),
            title: activeFilter === "all" ? "No content yet. Check back soon!" : `No ${CONTENT_TYPE_LABELS[activeFilter]} yet`,
            description: activeFilter === "all" ? "Poetry, duas, and songs will appear here once the admin begins uploading content." : `Check back soon — ${CONTENT_TYPE_LABELS[activeFilter].toLowerCase()} content is on its way.`,
            "data-ocid": "empty-state-home"
          }
        )
      },
      "empty"
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "content-grid",
        children: filteredContents.map((content, i) => {
          var _a2;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            ContentCard,
            {
              content,
              isLiked: likedIds.some((id) => id === content.id),
              isLikePending: likeMutation.isPending && ((_a2 = likeMutation.variables) == null ? void 0 : _a2.id) === content.id,
              onLike: handleLike,
              onDownload: (id) => downloadMutation.mutate(id),
              onClick: handleCardClick,
              index: i
            },
            content.id.toString()
          );
        })
      },
      activeFilter
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DetailDrawer,
      {
        content: detailContent,
        isLiked: detailIsLiked,
        isLikePending: likeMutation.isPending && ((_a = likeMutation.variables) == null ? void 0 : _a.id) === (detailContent == null ? void 0 : detailContent.id),
        isDownloadPending: downloadMutation.isPending && downloadMutation.variables === (detailContent == null ? void 0 : detailContent.id),
        onClose: () => setDetailContent(null),
        onLike: handleLike,
        onDownload: (id) => downloadMutation.mutate(id)
      }
    )
  ] });
}
export {
  HomePage as default
};
