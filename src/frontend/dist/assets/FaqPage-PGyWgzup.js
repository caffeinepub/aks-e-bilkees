import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, m as motion, M as MessageSquare, A as AnimatePresence } from "./index-Ca4AP_QX.js";
import { u as useBackendActor, a as useQuery } from "./backend-client-DwCGXhYx.js";
import { E as EmptyState } from "./EmptyState-D3r_SaxV.js";
import { S as Sparkles } from "./sparkles-CHUJ0IfD.js";
function FaqPage() {
  const { actor, isFetching } = useBackendActor();
  const [openId, setOpenId] = reactExports.useState(null);
  const { data: faqs = [], isLoading } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor && !isFetching
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-8 max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "mb-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center h-14 w-14 rounded-full bg-accent/10 border border-accent/30 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-7 w-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-accent italic mb-2", children: "Frequently Asked Questions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-md mx-auto leading-relaxed", children: "Find answers to the most common questions about Aks-e-Bilkees." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-accent/40 to-transparent" })
        ]
      }
    ),
    faqs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-14 w-14" }),
            title: "No FAQs yet",
            description: "Frequently asked questions will appear here once the administrator adds them.",
            "data-ocid": "empty-state-faq"
          }
        )
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "faq-list", children: faqs.map((faq, i) => {
      const id = faq.id.toString();
      const isOpen = openId === id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.07, duration: 0.35 },
          className: `bg-card border rounded-xl overflow-hidden transition-smooth shadow-card
                  ${isOpen ? "border-accent/40 shadow-elevated" : "border-border hover:border-accent/25"}`,
          "data-ocid": "faq-item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-muted/20 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-inset",
                onClick: () => setOpenId(isOpen ? null : id),
                "aria-expanded": isOpen,
                "data-ocid": "faq-toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `flex-shrink-0 h-2 w-2 rounded-full transition-smooth ${isOpen ? "bg-accent" : "bg-muted-foreground/30"}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-display text-sm font-semibold text-foreground leading-snug pr-2", children: faq.question }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center border transition-smooth
                      ${isOpen ? "border-accent/50 bg-accent/10 rotate-180 text-accent" : "border-border/60 text-muted-foreground"}`,
                      "aria-hidden": true,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "12",
                          height: "12",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.5",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          role: "presentation",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" })
                        }
                      )
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { height: 0, opacity: 0 },
                animate: { height: "auto", opacity: 1 },
                exit: { height: 0, opacity: 0 },
                transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
                className: "overflow-hidden",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5 pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-accent/15 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: faq.answer }) }) })
              },
              "answer"
            ) })
          ]
        },
        id
      );
    }) }),
    faqs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.p,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.6 },
        className: "mt-8 text-center text-xs text-muted-foreground/60",
        "data-ocid": "faq-footer-note",
        children: [
          "Can't find what you're looking for?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://caffeine.ai",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-accent hover:text-accent/80 transition-smooth underline underline-offset-2",
              children: "Contact support"
            }
          )
        ]
      }
    )
  ] });
}
export {
  FaqPage as default
};
