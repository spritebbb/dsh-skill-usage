window.__ModuleLoader__.load({
	id: "dsh-skill-usage",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __export = (target, all) => {
		  for (var name in all)
		    __defProp(target, name, { get: all[name], enumerable: true });
		};
		var __copyProps = (to, from, except, desc) => {
		  if (from && typeof from === "object" || typeof from === "function") {
		    for (let key of __getOwnPropNames(from))
		      if (!__hasOwnProp.call(to, key) && key !== except)
		        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
		  }
		  return to;
		};
		var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
		
		// src/client/index.ts
		var index_exports = {};
		__export(index_exports, {
		  apply: () => apply,
		  inject: () => inject
		});
		module.exports = __toCommonJS(index_exports);
		
		// src/client/SkillUsageDock.tsx
		var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		var import_jsx_runtime = require("react/jsx-runtime");
		function SkillUsageChip({ usage, t }) {
		  if (usage === void 0 || usage.active === null) return null;
		  const label = t("dock.active", { name: usage.active });
		  const historyLabel = usage.history.length > 1 ? t("dock.history", { list: usage.history.join(" \xB7 ") }) : label;
		  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tooltip, { label: historyLabel, side: "top", delayMs: 500, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: styles.dock, "data-skill-usage": true, children: [
		    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSkillOutline16, { size: 12 }),
		    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: styles.label, children: label })
		  ] }) });
		}
		function SkillUsageDock({ useProjection, t }) {
		  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillUsageChip, { usage: useProjection("skillUsage"), t });
		}
		var styles = {
		  dock: {
		    display: "inline-flex",
		    alignItems: "center",
		    justifyContent: "center",
		    gap: 4,
		    margin: "0 auto",
		    maxWidth: "var(--dsh-chat-content-width)",
		    width: "100%",
		    boxSizing: "border-box",
		    padding: "4px calc(var(--dsh-composer-side-clearance) + 16px) 0px",
		    fontSize: 12,
		    lineHeight: "20px",
		    color: "var(--dsw-alias-label-tertiary)"
		  },
		  label: {
		    overflow: "hidden",
		    textOverflow: "ellipsis",
		    whiteSpace: "nowrap"
		  }
		};
		
		// src/client/locales.ts
		var NS = "skill-usage";
		var zh = {
		  "dock.active": "\u6280\u80FD \xB7 {name}",
		  "dock.history": "\u672C\u4F1A\u8BDD\u4F7F\u7528\u8FC7\uFF1A{list}"
		};
		var en = {
		  "dock.active": "Skill \xB7 {name}",
		  "dock.history": "Used this session: {list}"
		};
		
		// src/client/index.ts
		var inject = ["slots", "locale"];
		function apply(ctx) {
		  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-skill-usage: dictionaries");
		  ctx.slots.inject("conversation.composer.dock", () => ctx.slots.register(
		    { name: "conversation.composer.dock", id: "skill-usage", order: 1, locale: NS },
		    SkillUsageDock
		  ));
		}
		
		return module.exports;
	}
});
