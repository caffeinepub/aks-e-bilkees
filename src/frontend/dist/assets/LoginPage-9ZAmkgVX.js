import { r as reactExports, u as useAuthStore, a as useRouter, j as jsxRuntimeExports, m as motion, B as Button, b as ue } from "./index-Ca4AP_QX.js";
import { L as Label, I as Input } from "./label-C3fp8CyH.js";
const DECORATION_DOTS = Array.from({ length: 12 }, (_, i) => `dot-${i}`);
function LoginPage() {
  const [name, setName] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const { login } = useAuthStore();
  const router = useRouter();
  async function handleLogin(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      ue.error("Please enter your name");
      return;
    }
    setLoading(true);
    try {
      login({ name: trimmedName, isAdmin: false });
      await router.navigate({ to: "/" });
    } catch (err) {
      console.error("[LoginPage] Login failed:", err);
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      ue.error(`Login failed: ${message}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-screen flex items-center justify-center overflow-hidden",
      style: {
        backgroundImage: "url('/assets/generated/login-bg.dim_1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/70 backdrop-blur-[2px]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.45 0.22 210 / 0.6), transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.55 0.22 180 / 0.5), transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-[40%] left-[5%] w-[300px] h-[300px] rounded-full opacity-10 pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.72 0.18 190 / 0.6), transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 flex items-center justify-center pointer-events-none",
            "aria-hidden": true,
            children: DECORATION_DOTS.map((dotKey, i) => {
              const angle = i / DECORATION_DOTS.length * 360;
              const radius = 300;
              const x = Math.cos(angle * Math.PI / 180) * radius;
              const y = Math.sin(angle * Math.PI / 180) * radius;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0 },
                  animate: { opacity: 0.25, scale: 1 },
                  transition: { delay: 0.05 * i + 0.4, duration: 0.6 },
                  className: "absolute w-1.5 h-1.5 rounded-full bg-accent/60",
                  style: { transform: `translate(${x}px, ${y}px)` }
                },
                dotKey
              );
            })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 40 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            className: "relative z-10 w-full max-w-md mx-auto px-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { scaleX: 0, opacity: 0 },
                  animate: { scaleX: 1, opacity: 1 },
                  transition: { delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                  className: "flex items-center gap-3 justify-center mb-8",
                  "aria-hidden": true,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-gradient-to-r from-transparent to-accent/50" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/70 text-xl", children: "✦" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-gradient-to-l from-transparent to-accent/50" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.h1,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.25, duration: 0.7 },
                    className: "font-display text-5xl sm:text-6xl italic gold-shimmer mb-1 leading-tight",
                    style: { letterSpacing: "-0.01em" },
                    children: "Aks-e-bilkees"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.4, duration: 0.6 },
                    className: "text-accent/80 text-lg font-body tracking-widest uppercase mt-2",
                    children: "Poetry • Duas • Songs"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { scaleX: 0, opacity: 0 },
                  animate: { scaleX: 1, opacity: 1 },
                  transition: { delay: 0.35, duration: 0.8 },
                  className: "flex items-center gap-3 justify-center mt-6 mb-10",
                  "aria-hidden": true,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-gradient-to-r from-transparent to-accent/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/40 text-xs", children: "◆ ◆ ◆" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-gradient-to-l from-transparent to-accent/30" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.5, duration: 0.7 },
                  className: "relative rounded-2xl overflow-hidden",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card/80 backdrop-blur-xl border border-accent/20 rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.5)]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground/80 text-sm mb-7 font-body tracking-wide", children: "Enter your name and begin your journey" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "space-y-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: "name",
                            className: "text-sm font-medium text-foreground/90 tracking-wide",
                            children: "Your Name"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "name",
                            type: "text",
                            value: name,
                            onChange: (e) => setName(e.target.value),
                            placeholder: "e.g. Aks-e-bilkees",
                            autoComplete: "given-name",
                            className: "bg-background/60 border-border/60 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 h-11 text-foreground placeholder:text-muted-foreground/40 transition-smooth",
                            "data-ocid": "input-name"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "submit",
                          disabled: loading,
                          "data-ocid": "btn-login",
                          className: "w-full h-12 font-display text-base italic tracking-wide transition-smooth relative overflow-hidden group",
                          style: {
                            background: "linear-gradient(135deg, oklch(0.52 0.22 195) 0%, oklch(0.65 0.20 185) 50%, oklch(0.52 0.22 195) 100%)",
                            color: "oklch(0.98 0.004 250)",
                            border: "none",
                            boxShadow: "0 0 24px oklch(0.65 0.22 190 / 0.4)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10 flex items-center justify-center gap-2", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Signing in..." })
                            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "✦" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Discover" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Enter the Sanctuary" })
                            ] }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth",
                                style: {
                                  background: "linear-gradient(135deg, oklch(0.62 0.22 190) 0%, oklch(0.75 0.18 180) 50%, oklch(0.62 0.22 190) 100%)"
                                },
                                "aria-hidden": true
                              }
                            )
                          ]
                        }
                      ) })
                    ] })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.8, duration: 0.6 },
                  className: "text-center text-xs text-muted-foreground/40 mt-8 font-body tracking-wide",
                  children: "A sacred space for faith, love and poetry"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  LoginPage as default
};
