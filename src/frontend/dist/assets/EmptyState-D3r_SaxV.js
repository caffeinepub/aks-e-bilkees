import { j as jsxRuntimeExports, B as Button } from "./index-Ca4AP_QX.js";
function EmptyState({
  icon,
  title,
  description,
  action,
  "data-ocid": ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-16 px-6 text-center",
      "data-ocid": ocid ?? "empty-state",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 text-muted-foreground/50 opacity-60", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-foreground mb-2", children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm mb-6", children: description }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: action.onClick,
            variant: "outline",
            className: "border-accent/30 text-accent hover:bg-accent/10",
            children: action.label
          }
        )
      ]
    }
  );
}
export {
  EmptyState as E
};
