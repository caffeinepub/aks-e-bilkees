import { f as createLucideIcon, j as jsxRuntimeExports, c as cn, u as useAuthStore, d as useQueryClient, g as useNavigate, r as reactExports, m as motion, T as ThemeToggle, h as Avatar, i as AvatarImage, k as AvatarFallback, B as Button, X, D as Download, l as LogOut, b as ue } from "./index-Ca4AP_QX.js";
import { L as Label, I as Input } from "./label-C3fp8CyH.js";
import { S as Separator } from "./separator-FeYFcyw6.js";
import { u as useBackendActor, a as useQuery, E as ExternalBlob } from "./backend-client-DwCGXhYx.js";
import { u as useMutation } from "./useMutation-BuWWrO0L.js";
import { S as Shield, P as PenLine, a as Save } from "./shield-DLSPOXe_.js";
import { H as Heart } from "./heart-SVtP3uWN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function ProfilePage() {
  var _a;
  const { actor, isFetching } = useBackendActor();
  const { user, updateProfile, logout } = useAuthStore();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const fileInputRef = reactExports.useRef(null);
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [name, setName] = reactExports.useState((user == null ? void 0 : user.name) ?? "");
  const [imageUrl, setImageUrl] = reactExports.useState(void 0);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const p = await actor.getCallerUserProfile();
      if (p == null ? void 0 : p.profileImageBlob) setImageUrl(p.profileImageBlob.getDirectURL());
      if (p == null ? void 0 : p.name) setName(p.name);
      return p;
    },
    enabled: !!actor && !isFetching
  });
  const { data: likedIds } = useQuery({
    queryKey: ["liked-ids"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLikedContentIds();
    },
    enabled: !!actor && !isFetching
  });
  const { data: downloads } = useQuery({
    queryKey: ["downloads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDownloads();
    },
    enabled: !!actor && !isFetching
  });
  const saveMutation = useMutation({
    mutationFn: async ({ name: name2 }) => {
      if (!actor) return;
      await actor.saveCallerUserProfile(name2);
    },
    onSuccess: (_, vars) => {
      updateProfile({ name: vars.name });
      qc.invalidateQueries({ queryKey: ["profile"] });
      setIsEditing(false);
      ue.success("Profile saved successfully.");
    },
    onError: () => ue.error("Failed to save profile.")
  });
  const imageMutation = useMutation({
    mutationFn: async (file) => {
      if (!actor) return;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      await actor.saveCallerProfileImage(blob);
    },
    onSuccess: () => {
      setUploadProgress(0);
      qc.invalidateQueries({ queryKey: ["profile"] });
      ue.success("Profile photo updated!");
    },
    onError: () => {
      setUploadProgress(0);
      ue.error("Failed to upload image.");
    }
  });
  function handleSave(e) {
    e.preventDefault();
    const trimName = name.trim();
    if (!trimName) {
      ue.error("Please enter a valid name.");
      return;
    }
    saveMutation.mutate({ name: trimName });
  }
  function handleFileChange(e) {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      ue.error("Image must be under 5MB.");
      return;
    }
    setImageUrl(URL.createObjectURL(file));
    imageMutation.mutate(file);
  }
  function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }
  function cancelEdit() {
    setName((user == null ? void 0 : user.name) ?? (profile == null ? void 0 : profile.name) ?? "");
    setIsEditing(false);
  }
  const displayName = (user == null ? void 0 : user.name) ?? (profile == null ? void 0 : profile.name) ?? "Guest";
  const initials = displayName.slice(0, 2).toUpperCase();
  const likedCount = (likedIds == null ? void 0 : likedIds.length) ?? 0;
  const downloadCount = (downloads == null ? void 0 : downloads.length) ?? 0;
  const stats = [
    { icon: Heart, label: "Liked", value: likedCount, color: "text-rose-400" },
    {
      icon: Download,
      label: "Downloaded",
      value: downloadCount,
      color: "text-primary"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-full px-4 py-8 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "flex items-center justify-between",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-accent italic", children: "My Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Manage your identity and preferences" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.1 },
        className: "relative rounded-2xl overflow-hidden border border-accent/30 bg-card shadow-elevated",
        style: {
          boxShadow: "0 0 0 1px oklch(0.72 0.18 70 / 0.15), 0 8px 32px oklch(0.72 0.18 70 / 0.08)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-1 w-full",
              style: {
                background: "linear-gradient(90deg, oklch(0.72 0.18 70 / 0.8) 0%, oklch(0.85 0.12 80 / 1) 50%, oklch(0.72 0.18 70 / 0.8) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
                isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-28 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Avatar,
                  {
                    className: "h-28 w-28 cursor-pointer",
                    style: {
                      boxShadow: "0 0 0 3px oklch(0.72 0.18 70 / 0.4), 0 0 0 6px oklch(0.72 0.18 70 / 0.12)"
                    },
                    onClick: () => {
                      var _a2;
                      return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
                    },
                    "data-ocid": "avatar-profile",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AvatarImage,
                        {
                          src: imageUrl ?? ((_a = profile == null ? void 0 : profile.profileImageBlob) == null ? void 0 : _a.getDirectURL()),
                          alt: displayName
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AvatarFallback,
                        {
                          className: "font-display text-3xl",
                          style: {
                            background: "oklch(0.72 0.18 70 / 0.15)",
                            color: "oklch(0.72 0.18 70)"
                          },
                          children: initials
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a2;
                      return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
                    },
                    className: "absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth",
                    style: { background: "oklch(0.13 0.025 255 / 0.65)" },
                    "aria-label": "Change profile photo",
                    "data-ocid": "btn-change-photo",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-7 w-7 text-accent" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a2;
                      return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
                    },
                    className: "absolute -bottom-1 -right-1 h-9 w-9 rounded-full flex items-center justify-center shadow-elevated transition-smooth hover:scale-110 active:scale-95",
                    style: {
                      background: "oklch(0.72 0.18 70)",
                      color: "oklch(0.13 0.025 255)"
                    },
                    "aria-label": "Upload photo",
                    "data-ocid": "btn-upload-photo",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: handleFileChange,
                  "data-ocid": "input-profile-image"
                }
              ),
              imageMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-48", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full rounded-full transition-all duration-300",
                    style: {
                      width: `${uploadProgress}%`,
                      background: "oklch(0.72 0.18 70)"
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center mt-1.5 animate-pulse", children: [
                  "Uploading… ",
                  uploadProgress,
                  "%"
                ] })
              ] }),
              !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground italic", children: displayName }),
                (user == null ? void 0 : user.isAdmin) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3.5 w-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-medium", children: "Administrator" })
                ] })
              ] }),
              !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setIsEditing(true),
                  className: "gap-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60 transition-smooth",
                  "data-ocid": "btn-edit-profile",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-3.5 w-3.5" }),
                    "Edit Profile"
                  ]
                }
              )
            ] }),
            isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.form,
              {
                initial: { opacity: 0, height: 0 },
                animate: { opacity: 1, height: "auto" },
                exit: { opacity: 0, height: 0 },
                transition: { duration: 0.3 },
                onSubmit: handleSave,
                className: "mt-6 space-y-4 max-w-sm mx-auto",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "profile-name",
                        className: "text-muted-foreground text-xs uppercase tracking-wider",
                        children: "Name"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "profile-name",
                        value: name,
                        onChange: (e) => setName(e.target.value),
                        placeholder: "Your name",
                        className: "bg-background border-border focus:border-accent/60",
                        "data-ocid": "input-profile-name"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "submit",
                        className: "flex-1 gap-2 transition-smooth",
                        style: {
                          background: "oklch(0.72 0.18 70)",
                          color: "oklch(0.13 0.025 255)"
                        },
                        disabled: saveMutation.isPending,
                        "data-ocid": "btn-save-profile",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
                          saveMutation.isPending ? "Saving…" : "Save Changes"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        onClick: cancelEdit,
                        className: "gap-2 border-border hover:border-destructive/50 hover:text-destructive transition-smooth",
                        "data-ocid": "btn-cancel-edit",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
                          "Cancel"
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.2 },
        className: "grid grid-cols-2 gap-4",
        children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl border border-border bg-card p-5 flex flex-col items-center gap-2 transition-smooth hover:border-accent/30",
            style: { boxShadow: "0 0 0 1px oklch(0.72 0.18 70 / 0.06)" },
            "data-ocid": `stat-${stat.label.toLowerCase()}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-10 w-10 rounded-full flex items-center justify-center",
                  style: {
                    background: i === 0 ? "oklch(0.55 0.22 25 / 0.15)" : "oklch(0.45 0.16 260 / 0.15)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: `h-5 w-5 ${stat.color}` })
                }
              ),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-10" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-foreground", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: stat.label })
            ]
          },
          stat.label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.3 },
        className: "rounded-2xl border border-border bg-card overflow-hidden",
        style: { boxShadow: "0 0 0 1px oklch(0.72 0.18 70 / 0.08)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-smooth cursor-default",
              "data-ocid": "row-theme",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-8 w-8 rounded-lg flex items-center justify-center",
                      style: { background: "oklch(0.72 0.18 70 / 0.12)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 text-accent" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Appearance" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Toggle light / dark mode" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleLogout,
              className: "w-full flex items-center justify-between px-5 py-4 hover:bg-destructive/8 transition-smooth group",
              "data-ocid": "btn-logout",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg flex items-center justify-center bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 text-destructive" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-destructive", children: "Sign Out" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Clear session and return to login" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 text-destructive/50 group-hover:text-destructive transition-smooth" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.5, delay: 0.4 },
        className: "text-center text-xs text-muted-foreground pb-4",
        children: "Aks-e-Bilkees · Your spiritual sanctuary"
      }
    )
  ] }) });
}
export {
  ProfilePage as default
};
