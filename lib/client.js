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
		
		// src/client/SkillSidebar.tsx
		var import_react = require("react");
		var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		var import_jsx_runtime = require("react/jsx-runtime");
		function skillUsageOf(list) {
		  if (list.current === void 0) return void 0;
		  return list.byId[list.current]?.projectionValues?.skillUsage;
		}
		var ENABLE_ID = "\0enable";
		function SkillSidebar({ wide, useSessions, listSkills, enableSkills, t }) {
		  const list = useSessions((s) => s);
		  const usage = skillUsageOf(list);
		  const current = list.current;
		  const [open, setOpen] = (0, import_react.useState)(false);
		  const [rows, setRows] = (0, import_react.useState)([]);
		  const [loading, setLoading] = (0, import_react.useState)(false);
		  const [selected, setSelected] = (0, import_react.useState)([]);
		  (0, import_react.useEffect)(() => {
		    if (!open || current === void 0) return;
		    let cancelled = false;
		    setLoading(true);
		    listSkills(current).then((skills) => {
		      if (cancelled) return;
		      setRows(skills);
		      setLoading(false);
		    }, () => {
		      if (cancelled) return;
		      setRows([]);
		      setLoading(false);
		    });
		    return () => {
		      cancelled = true;
		    };
		  }, [open, current, listSkills]);
		  const toggle = (name) => {
		    setSelected((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);
		  };
		  const enable = async () => {
		    if (current === void 0 || selected.length === 0) return;
		    await enableSkills(current, selected);
		    setOpen(false);
		    setSelected([]);
		  };
		  const items = [];
		  if (usage !== void 0 && usage.history.length > 0) {
		    items.push({ type: "label", id: "used-head", text: t("panel.used") });
		    for (const name of usage.history) {
		      items.push({ id: `used-${name}`, label: name, disabled: true });
		    }
		    items.push({ type: "separator", id: "used-sep" });
		  }
		  if (current === void 0) {
		    items.push({ type: "label", id: "no-session", text: t("panel.noSession") });
		  } else if (loading) {
		    items.push({ type: "label", id: "loading", text: t("panel.loading") });
		  } else if (rows.length === 0) {
		    items.push({ type: "label", id: "no-skills", text: t("panel.noSkills") });
		  } else {
		    items.push({ type: "label", id: "available-head", text: t("panel.available") });
		    for (const row of rows) {
		      items.push({ id: row.name, label: row.name });
		    }
		  }
		  const footer = [{
		    id: ENABLE_ID,
		    label: t("panel.enableCount", { count: selected.length }),
		    disabled: current === void 0 || selected.length === 0
		  }];
		  const onSelect = (id) => {
		    if (id === ENABLE_ID) {
		      void enable();
		      return;
		    }
		    if (id.startsWith("used-")) return;
		    toggle(id);
		  };
		  const activeName = usage?.active ?? null;
		  const triggerLabel = activeName ?? t("sidebar.button");
		  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: wide ? styles.layer : styles.layerRail, "data-skill-usage": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
		    import_dsh_client_ui_primitives.Menu,
		    {
		      open,
		      portal: true,
		      side: "top",
		      items,
		      footer,
		      selectedIds: selected,
		      onSelect,
		      onClose: () => setOpen(false),
		      anchor: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
		        "button",
		        {
		          type: "button",
		          style: wide ? styles.badge : styles.badgeRail,
		          "aria-label": t("sidebar.tooltip", { name: triggerLabel }),
		          "aria-expanded": open,
		          title: triggerLabel,
		          onClick: () => setOpen((value) => !value),
		          children: [
		            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSkillOutline16, { size: wide ? 16 : 18 }),
		            wide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: styles.label, children: triggerLabel })
		          ]
		        }
		      )
		    }
		  ) });
		}
		var styles = {
		  layer: {
		    position: "relative",
		    flex: "none",
		    display: "flex",
		    alignItems: "center",
		    width: "100%",
		    height: 42,
		    margin: "8px 0 0"
		  },
		  layerRail: {
		    position: "relative",
		    flex: "none",
		    display: "flex",
		    alignItems: "center",
		    justifyContent: "center",
		    width: 36,
		    height: 36,
		    margin: 0
		  },
		  badge: {
		    display: "inline-flex",
		    alignItems: "center",
		    gap: 8,
		    width: "calc(100% + 4px)",
		    height: 42,
		    margin: "0 -2px",
		    padding: "0 10px 0 8px",
		    border: "none",
		    borderRadius: 12,
		    background: "transparent",
		    color: "var(--dsw-alias-label-primary)",
		    fontFamily: "inherit",
		    fontSize: 14,
		    cursor: "pointer",
		    overflow: "hidden"
		  },
		  badgeRail: {
		    display: "inline-flex",
		    alignItems: "center",
		    justifyContent: "center",
		    width: 36,
		    height: 36,
		    padding: 0,
		    border: "none",
		    borderRadius: "50%",
		    background: "transparent",
		    color: "var(--dsw-alias-label-primary)",
		    fontFamily: "inherit",
		    cursor: "pointer"
		  },
		  label: {
		    minWidth: 0,
		    overflow: "hidden",
		    textOverflow: "ellipsis",
		    whiteSpace: "nowrap"
		  }
		};
		
		// src/client/locales.ts
		var NS = "skill-usage";
		var zh = {
		  "sidebar.button": "\u6280\u80FD",
		  "sidebar.tooltip": "\u6280\u80FD \xB7 {name}",
		  "sidebar.tooltipEmpty": "\u6280\u80FD",
		  "panel.used": "\u672C\u4F1A\u8BDD\u5DF2\u4F7F\u7528",
		  "panel.available": "\u53EF\u7528\u6280\u80FD",
		  "panel.enable": "\u542F\u7528",
		  "panel.enableCount": "\u542F\u7528 ({count})",
		  "panel.noSkills": "\u65E0\u53EF\u7528\u6280\u80FD",
		  "panel.noSession": "\u65E0\u5F53\u524D\u4F1A\u8BDD",
		  "panel.loading": "\u52A0\u8F7D\u4E2D\u2026"
		};
		var en = {
		  "sidebar.button": "Skills",
		  "sidebar.tooltip": "Skill \xB7 {name}",
		  "sidebar.tooltipEmpty": "Skills",
		  "panel.used": "Used this session",
		  "panel.available": "Available skills",
		  "panel.enable": "Enable",
		  "panel.enableCount": "Enable ({count})",
		  "panel.noSkills": "No skills available",
		  "panel.noSession": "No current session",
		  "panel.loading": "Loading\u2026"
		};
		
		// src/client/index.ts
		var inject = ["slots", "locale", "connection", "sessions"];
		function apply(ctx) {
		  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-skill-usage: dictionaries");
		  const connection = ctx.get("connection");
		  const sessions = ctx.get("sessions");
		  const injected = () => ({
		    listSkills: async (sessionId) => {
		      const { result } = await connection.api.skills.list({ sessionId });
		      if (!result.ok) throw new Error(`skill.list failed: ${result.error.code}: ${result.error.message}`);
		      return result.value.skills;
		    },
		    enableSkills: async (sessionId, names) => {
		      if (names.length === 0) return;
		      const session = sessions.binding(sessionId)?.session;
		      if (session === void 0) return;
		      const text = names.map((name) => `/${name}`).join(" ");
		      await session.prompt([{ type: "text", text }], "queue");
		    }
		  });
		  ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register(
		    { name: "sidebar.footer.action", id: "skill-usage", order: 1, locale: NS, inject: injected },
		    SkillSidebar
		  ));
		}
		
		return module.exports;
	}
});
