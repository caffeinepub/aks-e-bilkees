import { f as createLucideIcon, j as jsxRuntimeExports, c as cn, r as reactExports, A as AnimatePresence, m as motion, E as Toaster, X, B as Button, d as useQueryClient, b as ue } from "./index-Ca4AP_QX.js";
import { B as Badge, C as CONTENT_TYPE_LABELS } from "./content-Ds6qo58C.js";
import { L as Label, I as Input } from "./label-C3fp8CyH.js";
import { L as LoaderCircle, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CLJkX6oQ.js";
import { u as useBackendActor, a as useQuery, C as ContentType, E as ExternalBlob } from "./backend-client-DwCGXhYx.js";
import { u as useMutation } from "./useMutation-BuWWrO0L.js";
import { E as EmptyState } from "./EmptyState-D3r_SaxV.js";
import { S as Shield, P as PenLine, a as Save } from "./shield-DLSPOXe_.js";
import { C as Check } from "./index-ws5JCnVl.js";
import { F as FileText } from "./file-text-BfbMJP85.js";
import { B as BookOpen, I as Image } from "./image-BbHx0YgP.js";
import { H as Heart } from "./heart-SVtP3uWN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
];
const Music = createLucideIcon("music", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const ADMIN_PIN = "09186114";
const STALE_TIME = 5 * 60 * 1e3;
const GC_TIME = 10 * 60 * 1e3;
function PinGate({ onVerified }) {
  const { actor, isFetching } = useBackendActor();
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [shaking, setShaking] = reactExports.useState(false);
  const [registering, setRegistering] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  async function handleSubmit(e) {
    var _a;
    e.preventDefault();
    if (pin !== ADMIN_PIN) {
      setError("Incorrect PIN. Please try again.");
      setPin("");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      (_a = inputRef.current) == null ? void 0 : _a.focus();
      return;
    }
    if (!actor || isFetching) {
      setError("Not connected to backend. Please wait and try again.");
      return;
    }
    setRegistering(true);
    setError("");
    try {
      await actor._initializeAccessControl();
      onVerified();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes("already") || msg.toLowerCase().includes("initialized") || msg.toLowerCase().includes("unauthorized") || msg.toLowerCase().includes("not authorized")) {
        onVerified();
      } else {
        setError("Failed to connect as admin. Please try again.");
      }
    } finally {
      setRegistering(false);
    }
  }
  const isPending = registering || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center min-h-screen px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        "aria-hidden": true,
        style: {
          background: "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.75 0.22 180 / 0.06) 0%, transparent 70%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        className: "relative w-full max-w-sm z-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-accent/20 rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.5)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-[0_0_20px_oklch(0.75_0.22_180/0.2)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-8 w-8 text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-2.5 w-2.5 text-accent" }) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-body mb-1", children: "Aks-e-Bilkees" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-accent italic mb-1", children: "Admin Access" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter your PIN to continue" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-accent/40 to-transparent" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "pin-input",
                    className: "text-xs text-muted-foreground uppercase tracking-widest",
                    children: "Security PIN"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    animate: shaking ? { x: [0, -8, 8, -6, 6, -2, 2, 0] } : {},
                    transition: { duration: 0.4 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pin-input",
                        ref: inputRef,
                        type: "password",
                        inputMode: "numeric",
                        maxLength: 8,
                        value: pin,
                        onChange: (e) => {
                          setPin(e.target.value.replace(/\D/g, "").slice(0, 8));
                          if (error) setError("");
                        },
                        placeholder: "••••••••",
                        autoFocus: true,
                        disabled: isPending,
                        className: "bg-background border-border/60 focus:border-accent/60 focus:ring-1 focus:ring-accent/30 h-12 text-center text-xl tracking-[0.4em] text-foreground placeholder:tracking-normal transition-smooth",
                        "data-ocid": "input-admin-pin"
                      }
                    )
                  }
                ),
                error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.p,
                  {
                    initial: { opacity: 0, y: -4 },
                    animate: { opacity: 1, y: 0 },
                    className: "text-xs text-destructive mt-1.5 flex items-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 flex-shrink-0" }),
                      error
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: pin.length === 0 || isPending,
                  className: "w-full h-11 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-display italic transition-smooth",
                  "data-ocid": "btn-pin-continue",
                  children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                    "Connecting…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
                    "Continue"
                  ] })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-1 -left-1 h-2 w-2 rounded-full bg-accent/30",
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent/30",
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-accent/20",
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-accent/20",
              "aria-hidden": true
            }
          )
        ]
      }
    )
  ] });
}
function UploadForm({
  contentType,
  icon,
  label,
  accentClass,
  onSuccess
}) {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  const [title, setTitle] = reactExports.useState("");
  const [fullText, setFullText] = reactExports.useState("");
  const [coverFile, setCoverFile] = reactExports.useState(null);
  const [previewUrl, setPreviewUrl] = reactExports.useState(null);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [successMsg, setSuccessMsg] = reactExports.useState("");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const fileRef = reactExports.useRef(null);
  const uploadMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      let coverImageBlob;
      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        coverImageBlob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (pct) => setUploadProgress(pct)
        );
      }
      await actor.createContent({
        title: title.trim(),
        author: "Admin",
        contentType,
        fullText: fullText.trim(),
        coverImageBlob
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      setTitle("");
      setFullText("");
      setCoverFile(null);
      setPreviewUrl(null);
      setUploadProgress(0);
      setSuccessMsg(`${label} uploaded successfully!`);
      setErrorMsg("");
      setTimeout(() => setSuccessMsg(""), 4e3);
      onSuccess();
    },
    onError: (err) => {
      const msg = err.message || `Failed to upload ${label.toLowerCase()}.`;
      setErrorMsg(
        msg.includes("Unauthorized") || msg.includes("admin") ? "Upload failed: You must be registered as admin. Please re-enter your PIN." : msg
      );
      setUploadProgress(0);
    }
  });
  function handleFileChange(e) {
    var _a;
    const file = ((_a = e.target.files) == null ? void 0 : _a[0]) ?? null;
    setCoverFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    setErrorMsg("");
  }
  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    if (!title.trim()) {
      setErrorMsg("Title is required.");
      return;
    }
    if (!coverFile) {
      setErrorMsg("Cover image is required.");
      return;
    }
    uploadMutation.mutate();
  }
  const isPending = uploadMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "bg-card border border-accent/15 rounded-xl p-5 space-y-4",
      "data-ocid": `upload-form-${contentType}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pb-2 border-b border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-9 w-9 rounded-lg flex items-center justify-center ${accentClass}`,
              children: icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-base font-semibold text-foreground", children: [
              "Upload ",
              label
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Title + image required" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: `title-${contentType}`,
              className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
              children: [
                "Title ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `title-${contentType}`,
              value: title,
              onChange: (e) => {
                setTitle(e.target.value);
                setErrorMsg("");
              },
              placeholder: `Enter ${label.toLowerCase()} title…`,
              disabled: isPending,
              className: "bg-background border-border/60 focus:border-accent/50 transition-smooth",
              "data-ocid": `input-title-${contentType}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: `text-${contentType}`,
              className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
              children: [
                "Content Text",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "(optional)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: `text-${contentType}`,
              value: fullText,
              onChange: (e) => setFullText(e.target.value),
              placeholder: `Enter the full ${label.toLowerCase()} text…`,
              rows: 3,
              disabled: isPending,
              className: "bg-background border-border/60 focus:border-accent/50 resize-none transition-smooth font-display text-sm",
              "data-ocid": `input-text-${contentType}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: [
            "Cover Image ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              disabled: isPending,
              "aria-label": "Upload cover image",
              className: `relative w-full rounded-lg border-2 border-dashed transition-smooth cursor-pointer text-left
            ${previewUrl ? "border-accent/40 bg-accent/5" : "border-border/60 hover:border-accent/40 bg-muted/20"}`,
              onClick: () => {
                var _a;
                return (_a = fileRef.current) == null ? void 0 : _a.click();
              },
              children: previewUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: previewUrl,
                    alt: "Preview",
                    className: "w-full h-40 object-cover rounded-lg"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4" }),
                  "Change image"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (ev) => {
                      ev.stopPropagation();
                      setCoverFile(null);
                      setPreviewUrl(null);
                      if (fileRef.current) fileRef.current.value = "";
                    },
                    className: "absolute top-2 right-2 h-7 w-7 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-smooth",
                    "aria-label": "Remove image",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-5 w-5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: "Click to upload" }),
                  " ",
                  "cover image"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "PNG, JPG, WebP up to 5 MB" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: "image/*",
              onChange: handleFileChange,
              disabled: isPending,
              className: "sr-only",
              "data-ocid": `input-file-${contentType}`
            }
          )
        ] }),
        isPending && uploadProgress > 0 && uploadProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Uploading image…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              uploadProgress,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-accent rounded-full transition-all duration-300",
              style: { width: `${uploadProgress}%` }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: successMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -4 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            className: "flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-lg px-3 py-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 flex-shrink-0" }),
              successMsg
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -4 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4 flex-shrink-0" }),
              errorMsg
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: isPending,
            className: "w-full h-11 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-display transition-smooth",
            "data-ocid": `btn-upload-${contentType}`,
            children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
              "Uploading…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
              "Upload ",
              label
            ] })
          }
        )
      ]
    }
  );
}
function EditForm({ item, onCancel, onSaved }) {
  var _a;
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  const [title, setTitle] = reactExports.useState(item.title);
  const [fullText, setFullText] = reactExports.useState(item.fullText);
  const [coverFile, setCoverFile] = reactExports.useState(null);
  const [previewUrl, setPreviewUrl] = reactExports.useState(
    ((_a = item.coverImageBlob) == null ? void 0 : _a.getDirectURL()) ?? null
  );
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const fileRef = reactExports.useRef(null);
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      let coverImageBlob;
      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        coverImageBlob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (pct) => setUploadProgress(pct)
        );
      } else if (item.coverImageBlob) {
        coverImageBlob = item.coverImageBlob;
      }
      await actor.deleteContent(item.id);
      await actor.createContent({
        title: title.trim(),
        author: item.author,
        contentType: item.contentType,
        fullText: fullText.trim(),
        coverImageBlob
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      ue.success("Content updated successfully!");
      onSaved();
    },
    onError: (err) => {
      const msg = err.message || "Failed to save changes.";
      setErrorMsg(
        msg.includes("Unauthorized") || msg.includes("admin") ? "Update failed: admin permissions required. Please re-enter your PIN." : msg
      );
      setUploadProgress(0);
    }
  });
  function handleFileChange(e) {
    var _a2;
    const file = ((_a2 = e.target.files) == null ? void 0 : _a2[0]) ?? null;
    setCoverFile(file);
    if (file) setPreviewUrl(URL.createObjectURL(file));
    setErrorMsg("");
  }
  const isPending = saveMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: -8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -4 },
      className: "bg-background border border-accent/25 rounded-xl p-4 space-y-3 shadow-[0_2px_12px_rgba(0,0,0,0.15)]",
      "data-ocid": "edit-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-display text-sm font-semibold text-accent flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" }),
            "Edit Content"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "icon",
              className: "h-6 w-6 text-muted-foreground",
              onClick: onCancel,
              disabled: isPending,
              "aria-label": "Cancel edit",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: [
            "Title ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: title,
              onChange: (e) => {
                setTitle(e.target.value);
                setErrorMsg("");
              },
              placeholder: "Content title…",
              disabled: isPending,
              className: "bg-card border-border/60 focus:border-accent/50 h-9 text-sm transition-smooth",
              "data-ocid": "input-edit-title"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Content Text" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: fullText,
              onChange: (e) => setFullText(e.target.value),
              placeholder: "Content text…",
              rows: 3,
              disabled: isPending,
              className: "bg-card border-border/60 focus:border-accent/50 resize-none transition-smooth text-sm",
              "data-ocid": "input-edit-text"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Cover Image" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            previewUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: previewUrl,
                alt: "Cover",
                className: "h-14 w-14 rounded-lg object-cover border border-border/40 flex-shrink-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                disabled: isPending,
                onClick: () => {
                  var _a2;
                  return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
                },
                className: "flex-1 h-10 rounded-lg border border-dashed border-border/60 hover:border-accent/40 bg-muted/20 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth",
                "aria-label": "Change cover image",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4" }),
                  previewUrl ? "Change image" : "Add image"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileRef,
                type: "file",
                accept: "image/*",
                onChange: handleFileChange,
                disabled: isPending,
                className: "sr-only",
                "data-ocid": "input-edit-file"
              }
            )
          ] })
        ] }),
        isPending && uploadProgress > 0 && uploadProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-accent rounded-full transition-all duration-300",
            style: { width: `${uploadProgress}%` }
          }
        ) }),
        errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-destructive flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 flex-shrink-0" }),
          errorMsg
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              disabled: isPending || !title.trim(),
              onClick: () => saveMutation.mutate(),
              className: "flex-1 h-9 gap-2 bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-display transition-smooth",
              "data-ocid": "btn-save-edit",
              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
                "Saving…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5" }),
                "Save Changes"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "h-9 px-4 text-sm",
              onClick: onCancel,
              disabled: isPending,
              "data-ocid": "btn-cancel-edit",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function ContentList({
  items,
  contentType,
  onDelete,
  isDeleting,
  deletingId
}) {
  const [editingId, setEditingId] = reactExports.useState(null);
  const filtered = items.filter((c) => c.contentType === contentType);
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground text-center py-6 italic", children: [
      "No ",
      CONTENT_TYPE_LABELS[contentType].toLowerCase(),
      " uploaded yet."
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": `list-${contentType}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, x: -10 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 10 },
      className: "space-y-2",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 bg-background border border-border/60 rounded-lg px-4 py-3",
            "data-ocid": "content-list-item",
            children: [
              item.coverImageBlob && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.coverImageBlob.getDirectURL(),
                  alt: item.title,
                  className: "h-10 w-10 rounded-md object-cover flex-shrink-0 border border-border/40"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-medium text-foreground truncate", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    item.likeCount.toString(),
                    " likes"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    item.downloadCount.toString(),
                    " downloads"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8 text-muted-foreground hover:text-accent flex-shrink-0 transition-smooth",
                  onClick: () => setEditingId(editingId === item.id ? null : item.id),
                  disabled: isDeleting && deletingId === item.id,
                  "aria-label": `Edit ${item.title}`,
                  "data-ocid": "btn-edit-item",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8 text-muted-foreground hover:text-destructive flex-shrink-0 transition-smooth",
                  onClick: () => onDelete(item.id),
                  disabled: isDeleting && deletingId === item.id,
                  "aria-label": `Delete ${item.title}`,
                  "data-ocid": "btn-delete-item",
                  children: isDeleting && deletingId === item.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: editingId === item.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
          EditForm,
          {
            item,
            onCancel: () => setEditingId(null),
            onSaved: () => setEditingId(null)
          }
        ) })
      ]
    },
    item.id.toString()
  )) }) });
}
function SectionCard({
  contentType,
  icon,
  label,
  accentClass,
  items,
  onDelete,
  isDeleting,
  deletingId,
  onUploadSuccess
}) {
  const filtered = items.filter((c) => c.contentType === contentType);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      className: "bg-card border border-border rounded-2xl overflow-hidden shadow-subtle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border/60 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-8 w-8 rounded-lg flex items-center justify-center ${accentClass}`,
              children: icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: filtered.length })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            UploadForm,
            {
              contentType,
              icon,
              label,
              accentClass,
              onSuccess: onUploadSuccess
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: [
              "Uploaded ",
              label
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/50" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ContentList,
            {
              items,
              contentType,
              onDelete,
              isDeleting,
              deletingId
            }
          )
        ] })
      ]
    }
  );
}
const defaultFaqForm = { question: "", answer: "" };
function FaqSection({
  faqs,
  actor
}) {
  const qc = useQueryClient();
  const [form, setForm] = reactExports.useState(defaultFaqForm);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [showForm, setShowForm] = reactExports.useState(false);
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [deletingId, setDeletingId] = reactExports.useState(null);
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (editingId !== null) {
        await actor.updateFaq(editingId, {
          question: form.question.trim(),
          answer: form.answer.trim()
        });
      } else {
        await actor.createFaq({
          question: form.question.trim(),
          answer: form.answer.trim()
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["faqs"] });
      setForm(defaultFaqForm);
      setEditingId(null);
      setShowForm(false);
      ue.success(editingId !== null ? "FAQ updated!" : "FAQ added!");
    },
    onError: () => setErrorMsg("Failed to save FAQ.")
  });
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      setDeletingId(id);
      await actor.deleteFaq(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["faqs"] });
      ue.success("FAQ deleted.");
      setDeletingId(null);
    },
    onError: () => {
      ue.error("Failed to delete FAQ.");
      setDeletingId(null);
    }
  });
  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    if (!form.question.trim() || !form.answer.trim()) {
      setErrorMsg("Both question and answer are required.");
      return;
    }
    saveMutation.mutate();
  }
  function startEdit(faq) {
    setForm({ question: faq.question, answer: faq.answer });
    setEditingId(faq.id);
    setShowForm(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    !showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth",
        onClick: () => {
          setShowForm(true);
          setEditingId(null);
          setForm(defaultFaqForm);
        },
        "data-ocid": "btn-add-faq",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
          "Add FAQ"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.form,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -6 },
        onSubmit: handleSubmit,
        className: "bg-card border border-accent/20 rounded-xl p-5 space-y-4 max-w-xl",
        "data-ocid": "faq-form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-sm font-semibold text-foreground", children: editingId !== null ? "Edit FAQ" : "New FAQ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                onClick: () => {
                  setShowForm(false);
                  setEditingId(null);
                  setErrorMsg("");
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "faq-q",
                className: "text-xs text-muted-foreground uppercase tracking-wider",
                children: [
                  "Question ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "faq-q",
                value: form.question,
                onChange: (e) => {
                  setForm({ ...form, question: e.target.value });
                  setErrorMsg("");
                },
                placeholder: "What is…",
                disabled: saveMutation.isPending,
                className: "bg-background",
                "data-ocid": "input-faq-question"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "faq-a",
                className: "text-xs text-muted-foreground uppercase tracking-wider",
                children: [
                  "Answer ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "faq-a",
                value: form.answer,
                onChange: (e) => setForm({ ...form, answer: e.target.value }),
                placeholder: "The answer…",
                rows: 3,
                disabled: saveMutation.isPending,
                className: "bg-background resize-none",
                "data-ocid": "input-faq-answer"
              }
            )
          ] }),
          errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-destructive flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
            errorMsg
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: saveMutation.isPending,
                className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth",
                "data-ocid": "btn-submit-faq",
                children: saveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  " Saving…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
                  " ",
                  editingId !== null ? "Update" : "Save"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => {
                  setShowForm(false);
                  setEditingId(null);
                  setErrorMsg("");
                },
                children: "Cancel"
              }
            )
          ] })
        ]
      }
    ) }),
    faqs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-10 w-10" }),
        title: "No FAQs yet",
        description: "Add FAQs to help your users.",
        "data-ocid": "empty-state-faq"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-w-2xl", "data-ocid": "faq-list", children: faqs.map((faq) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 bg-card border border-border rounded-lg px-4 py-3",
        "data-ocid": "faq-item",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: faq.question }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: faq.answer })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-accent transition-smooth",
                onClick: () => startEdit(faq),
                "aria-label": "Edit FAQ",
                "data-ocid": "btn-edit-faq",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground hover:text-destructive transition-smooth",
                onClick: () => deleteMutation.mutate(faq.id),
                disabled: deleteMutation.isPending && deletingId === faq.id,
                "aria-label": "Delete FAQ",
                "data-ocid": "btn-delete-faq",
                children: deleteMutation.isPending && deletingId === faq.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ] })
        ]
      },
      faq.id.toString()
    )) })
  ] });
}
const SECTIONS = [
  {
    contentType: ContentType.poetry,
    label: "Poetry",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" }),
    accentClass: "bg-primary/15 text-primary"
  },
  {
    contentType: ContentType.dua,
    label: "Dua",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4" }),
    accentClass: "bg-accent/15 text-accent"
  },
  {
    contentType: ContentType.song,
    label: "Song",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "h-4 w-4" }),
    accentClass: "bg-chart-2/15 text-chart-2"
  }
];
function AdminPanel() {
  const { actor, isFetching } = useBackendActor();
  const qc = useQueryClient();
  const [deletingId, setDeletingId] = reactExports.useState(null);
  const { data: contents = [], isLoading: loadingContents } = useQuery({
    queryKey: ["contents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContents();
    },
    enabled: !!actor,
    staleTime: STALE_TIME,
    gcTime: GC_TIME
  });
  const { data: faqs = [], isLoading: loadingFaqs } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor,
    staleTime: STALE_TIME,
    gcTime: GC_TIME
  });
  const deleteContentMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      setDeletingId(id);
      await actor.deleteContent(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contents"] });
      ue.success("Item deleted.");
      setDeletingId(null);
    },
    onError: (err) => {
      const msg = err.message || "Failed to delete item.";
      ue.error(
        msg.includes("Unauthorized") || msg.includes("admin") ? "Delete failed: admin permissions required." : "Failed to delete item."
      );
      setDeletingId(null);
    }
  });
  const isLoading = loadingContents || loadingFaqs || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-6 max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-center gap-3 mb-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-5 w-5 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Admin Panel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Upload, edit & manage all content" })
          ] }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin text-muted-foreground ml-auto" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "poetry", className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/50 border border-border w-full", children: [
        SECTIONS.map(({ contentType, label, icon }) => {
          const count = contents.filter(
            (c) => c.contentType === contentType
          ).length;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: contentType,
              className: "gap-1.5 flex-1 data-[state=active]:text-accent text-xs",
              "data-ocid": `tab-${contentType}`,
              children: [
                icon,
                label,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] px-1 py-0 h-4 ml-0.5",
                    children: count
                  }
                )
              ]
            },
            contentType
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "faq",
            className: "gap-1.5 flex-1 data-[state=active]:text-accent text-xs",
            "data-ocid": "tab-faq",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
              "FAQs",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] px-1 py-0 h-4 ml-0.5",
                  children: faqs.length
                }
              )
            ]
          }
        )
      ] }),
      SECTIONS.map(({ contentType, label, icon, accentClass }) => /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: contentType, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionCard,
        {
          contentType,
          icon,
          label,
          accentClass,
          items: contents,
          onDelete: (id) => deleteContentMutation.mutate(id),
          isDeleting: deleteContentMutation.isPending,
          deletingId,
          onUploadSuccess: () => {
          }
        }
      ) }, contentType)),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "faq", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-subtle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 border-b border-border/60 bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: "Frequently Asked Questions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: faqs.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FaqSection, { faqs, actor }) })
      ] }) })
    ] })
  ] });
}
function AdminPage() {
  const [pinVerified, setPinVerified] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background text-foreground",
      "data-ocid": "admin-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none z-0",
            "aria-hidden": true,
            style: {
              background: "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.20 0.04 210 / 0.5) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "relative z-10 border-b border-border/60 bg-card/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 h-14 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3.5 w-3.5 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-accent text-base", children: "Aks-e-Bilkees" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border/60 text-xs select-none", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Admin" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: !pinVerified ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0, scale: 0.97 },
            transition: { duration: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PinGate, { onVerified: () => setPinVerified(true) })
          },
          "pin-gate"
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminPanel, {})
          },
          "admin-panel"
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "bottom-right" })
      ]
    }
  );
}
export {
  AdminPage as default
};
