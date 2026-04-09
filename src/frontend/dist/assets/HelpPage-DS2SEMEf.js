import { f as createLucideIcon, j as jsxRuntimeExports, m as motion, z as CircleHelp, D as Download, U as User } from "./index-Ca4AP_QX.js";
import { B as BookOpen, I as Image } from "./image-BbHx0YgP.js";
import { H as Heart } from "./heart-SVtP3uWN.js";
import { S as Share2 } from "./share-2-CHeYQjcC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
  ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
  ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
  ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
];
const LifeBuoy = createLucideIcon("life-buoy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
const helpSections = [
  {
    icon: BookOpen,
    title: "How to Browse",
    color: "from-primary/20 to-primary/5",
    steps: [
      "Open the app and log in with your name.",
      "The Home page displays all available poetry, duas, and songs as beautifully styled cards.",
      "Tap any card to open and read the full content.",
      "Use the sidebar menu to navigate between sections."
    ]
  },
  {
    icon: Heart,
    title: "How to Like",
    color: "from-primary/20 to-primary/5",
    steps: [
      "Tap the heart ❤️ icon on any content card to mark it as a favourite.",
      "The heart turns filled when content is liked.",
      "Tap again to remove it from your favourites.",
      "Liked items are saved to your personal collection."
    ]
  },
  {
    icon: Download,
    title: "How to Download",
    color: "from-secondary/20 to-secondary/5",
    steps: [
      "Tap the download icon (⬇) on any content card.",
      "The content is saved as a text file to your device.",
      "All your downloads are listed under the Downloads section in the sidebar.",
      "You can re-download at any time from the full content view."
    ]
  },
  {
    icon: Share2,
    title: "How to Share",
    color: "from-accent/20 to-accent/5",
    steps: [
      "Tap the share icon on any content card or in the full content view.",
      "Copy to Clipboard — copies the full text so you can paste it anywhere.",
      "Save Image Card — generates a beautiful shareable image with the content.",
      "Share via WhatsApp — opens WhatsApp with a pre-filled message and link."
    ]
  },
  {
    icon: User,
    title: "How to Set Profile Image",
    color: "from-muted/40 to-muted/10",
    steps: [
      "Open the sidebar and tap Profile.",
      "Tap on your current profile avatar to open the image picker.",
      "Choose a photo from your device — it will be uploaded and saved securely.",
      "Your profile image appears across the app and in your account."
    ]
  },
  {
    icon: Image,
    title: "About Admin Content",
    color: "from-accent/15 to-accent/5",
    steps: [
      "Only the administrator can add, edit, or remove content.",
      "Regular users can browse, like, download, and share existing content.",
      "If you believe you should have admin access, contact support.",
      "All content is reviewed before being published to the app."
    ]
  }
];
function HelpPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-8 max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "mb-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent/10 border border-accent/30 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "h-7 w-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-accent italic mb-2", children: "Help Guide" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-md mx-auto leading-relaxed", children: "Everything you need to know about using Aks-e-Bilkees — your sanctuary of poetry, duas, and sacred songs." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: helpSections.map(({ icon: Icon, title, steps, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -12 },
        animate: { opacity: 1, x: 0 },
        transition: { delay: i * 0.09, duration: 0.4 },
        className: "group bg-card border border-border rounded-xl overflow-hidden hover:border-accent/30 transition-smooth shadow-card",
        "data-ocid": `help-section-${title.toLowerCase().replace(/\s+/g, "-")}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-4 px-5 py-4 bg-gradient-to-r ${color}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-background/60 backdrop-blur border border-border/50 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground", children: title })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-5 py-4 space-y-2.5", children: steps.map((step, stepIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 mt-0.5 h-5 w-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-[10px] font-bold text-accent", children: stepIdx + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: step })
          ] }, step)) })
        ]
      },
      title
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.65, duration: 0.4 },
        className: "mt-10 rounded-xl border border-accent/25 bg-gradient-to-br from-accent/8 to-primary/5 p-6",
        "data-ocid": "help-support",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LifeBuoy, { className: "h-5 w-5 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mb-1", children: "Still need help?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-3", children: "If you're experiencing an issue or have a question not covered here, our support team is happy to assist you." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://caffeine.ai",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-smooth",
                "data-ocid": "help-support-link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" }),
                  "Contact Caffeine Support →"
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  HelpPage as default
};
