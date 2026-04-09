import { f as createLucideIcon, j as jsxRuntimeExports, R as Root, C as Content, v as Close, X, c as cn, w as Title, x as Portal, O as Overlay, r as reactExports, B as Button, b as ue } from "./index-Ca4AP_QX.js";
import { S as Separator } from "./separator-FeYFcyw6.js";
import { C as CONTENT_TYPE_LABELS } from "./content-Ds6qo58C.js";
import { C as Check } from "./index-ws5JCnVl.js";
import { I as Image } from "./image-BbHx0YgP.js";
import { S as Share2 } from "./share-2-CHeYQjcC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function ShareModal({ open, onClose, content }) {
  const [copied, setCopied] = reactExports.useState(false);
  const [generatingImage, setGeneratingImage] = reactExports.useState(false);
  const cardRef = reactExports.useRef(null);
  const shareText = `${content.title}
by ${content.author}

${content.fullText.slice(0, 200)}${content.fullText.length > 200 ? "…" : ""}

— Shared from Aks-e-Bilkees`;
  async function handleCopyText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      ue.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      ue.error("Failed to copy. Please try manually.");
    }
  }
  async function handleGenerateImage() {
    setGeneratingImage(true);
    try {
      if (!cardRef.current) {
        ue.error("Could not find content to capture.");
        return;
      }
      const card = cardRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = card.offsetWidth * 2;
      canvas.height = card.offsetHeight * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas not supported");
      ctx.scale(2, 2);
      ctx.fillStyle = "#1a1830";
      ctx.fillRect(0, 0, card.offsetWidth, card.offsetHeight);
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
        card.offsetHeight - 12
      );
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${content.title.replace(/\s+/g, "-").toLowerCase()}.png`;
      a.click();
      ue.success("Image saved!");
    } catch {
      ue.error("Could not generate image. Try copying the text instead.");
    } finally {
      setGeneratingImage(false);
    }
  }
  function wrapText(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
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
      "noopener,noreferrer"
    );
  }
  function handleNativeShare() {
    if (navigator.share) {
      navigator.share({
        title: content.title,
        text: shareText
      }).catch(() => {
      });
    } else {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${content.title} — Aks-e-Bilkees`)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  }
  const typeLabel = CONTENT_TYPE_LABELS[content.contentType];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md bg-card border-border",
      "data-ocid": "share-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg text-accent", children: "Share" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: cardRef,
            className: "rounded-lg p-5 bg-gradient-to-br from-card to-muted border border-accent/20 mb-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium px-2 py-0.5 rounded-full border border-accent/30 text-accent bg-accent/5", children: typeLabel }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: content.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
                "by ",
                content.author
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80 leading-relaxed line-clamp-4 italic font-display", children: [
                content.fullText.slice(0, 180),
                content.fullText.length > 180 && "…"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-accent/60 mt-3 text-right", children: "— Aks-e-Bilkees" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "opacity-30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: cn(
                "gap-2 text-sm border-border hover:border-accent/30 hover:text-accent",
                copied && "border-primary/30 text-primary"
              ),
              onClick: handleCopyText,
              "data-ocid": "btn-copy-text",
              children: [
                copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-4 w-4" }),
                copied ? "Copied!" : "Copy Text"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-2 text-sm border-border hover:border-accent/30 hover:text-accent",
              onClick: handleGenerateImage,
              disabled: generatingImage,
              "data-ocid": "btn-save-image",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4" }),
                generatingImage ? "Generating…" : "Save Image"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-2 text-sm border-border hover:border-green-500/30 hover:text-green-500",
              onClick: handleWhatsApp,
              "data-ocid": "btn-whatsapp",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4" }),
                "WhatsApp"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-2 text-sm border-border hover:border-accent/30 hover:text-accent",
              onClick: handleNativeShare,
              "data-ocid": "btn-social-share",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" }),
                "Share…"
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  Dialog as D,
  ExternalLink as E,
  ShareModal as S,
  DialogContent as a,
  DialogHeader as b,
  DialogTitle as c
};
