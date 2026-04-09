import { f as createLucideIcon, j as jsxRuntimeExports, L as LoadingSpinner, m as motion, D as Download, B as Button, b as ue } from "./index-Ca4AP_QX.js";
import { B as Badge, C as CONTENT_TYPE_LABELS, a as CONTENT_TYPE_COLORS } from "./content-Ds6qo58C.js";
import { u as useBackendActor, a as useQuery } from "./backend-client-DwCGXhYx.js";
import { E as EmptyState } from "./EmptyState-D3r_SaxV.js";
import { F as FileText } from "./file-text-BfbMJP85.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function DownloadsPage() {
  const { actor, isFetching } = useBackendActor();
  const { data: downloadEntries = [], isLoading: loadingDownloads } = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDownloads();
    },
    enabled: !!actor && !isFetching
  });
  const { data: contents = [], isLoading: loadingContents } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor && !isFetching
  });
  const isLoading = loadingDownloads || loadingContents;
  const contentMap = new Map(
    contents.map((c) => [c.id.toString(), c])
  );
  const downloadsWithContent = downloadEntries.map((entry) => ({
    entry,
    content: contentMap.get(entry.contentId.toString())
  })).filter((d) => d.content !== void 0).sort((a, b) => Number(b.entry.downloadedAt - a.entry.downloadedAt));
  function downloadContent(content) {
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
    ue.success("Downloaded successfully!");
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-8 max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
        className: "mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-10 w-10 rounded-full bg-accent/10 border border-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-5 w-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl italic gold-shimmer leading-tight", children: "Downloads" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-wider uppercase font-body mt-0.5", children: "Your saved collection" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-gradient-to-r from-accent/40 via-accent/10 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent/40 text-xs font-mono", children: [
              downloadsWithContent.length,
              " item",
              downloadsWithContent.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-12 bg-gradient-to-l from-transparent to-accent/20" })
          ] })
        ]
      }
    ),
    downloadsWithContent.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-14 w-14" }),
            title: "No downloads yet",
            description: "Tap the download icon on any content to save it here for offline access.",
            "data-ocid": "empty-state-downloads"
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "downloads-list", children: downloadsWithContent.map(({ entry, content }, i) => {
      if (!content) return null;
      const date = new Date(Number(entry.downloadedAt / 1000000n));
      const formattedDate = date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.06, duration: 0.4 },
          className: "group relative flex items-start gap-4 bg-card border border-border rounded-xl px-5 py-4 hover:border-accent/30 hover:bg-card/80 transition-smooth shadow-subtle",
          "data-ocid": "download-item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-9 w-9 rounded-lg bg-accent/8 border border-accent/15 group-hover:border-accent/30 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-accent/70 group-hover:text-accent transition-smooth" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 flex-wrap mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-base font-medium text-foreground leading-snug truncate max-w-xs italic", children: content.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-[10px] px-1.5 py-0 h-5 border font-body shrink-0 ${CONTENT_TYPE_COLORS[content.contentType]}`,
                    children: CONTENT_TYPE_LABELS[content.contentType]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground font-body", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "by ",
                  content.author
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                  formattedDate
                ] })
              ] }),
              content.fullText && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground/70 font-body line-clamp-1 italic", children: [
                content.fullText.slice(0, 80),
                "…"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-9 w-9 text-muted-foreground hover:text-accent hover:bg-accent/10 flex-shrink-0 rounded-lg transition-smooth",
                onClick: () => downloadContent(content),
                "aria-label": "Download again",
                "data-ocid": "btn-redownload",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-1/2 -translate-y-1/2 h-8 w-0.5 rounded-full bg-accent/0 group-hover:bg-accent/40 transition-smooth" })
          ]
        },
        `${entry.contentId}-${entry.downloadedAt}`
      );
    }) })
  ] });
}
export {
  DownloadsPage as default
};
