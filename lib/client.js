window.__ModuleLoader__.load({ id: '@smanx/dsh-conversation-indicator', factory: (require) => { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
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
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// src/client/options.ts
var STORAGE_KEY = "dsh-conversation-indicator.options";
var DEFAULT_OPTIONS = {
  enabled: true,
  markKinds: ["user"],
  panelWidth: 26,
  markerSize: 6,
  rightMargin: 10,
  panelHeightRatio: 0.5,
  minPanelHeight: 140,
  maxPanelHeight: 520,
  showCount: true,
  tooltips: true,
  summaryMaxChars: 200,
  scrollPadding: 12,
  hoverZoneX: 28,
  hoverZoneY: 24,
  idleHideMs: 450,
  fadeOutMs: 400
};
var NUMBER_KEYS = [
  "panelWidth",
  "markerSize",
  "rightMargin",
  "panelHeightRatio",
  "minPanelHeight",
  "maxPanelHeight",
  "summaryMaxChars",
  "scrollPadding",
  "hoverZoneX",
  "hoverZoneY",
  "idleHideMs",
  "fadeOutMs"
];
function isOptions(value) {
  if (typeof value !== "object" || value === null) return false;
  const record = value;
  if (record.enabled !== void 0 && typeof record.enabled !== "boolean") return false;
  if (record.showCount !== void 0 && typeof record.showCount !== "boolean") return false;
  if (record.tooltips !== void 0 && typeof record.tooltips !== "boolean") return false;
  if (record.markKinds !== void 0) {
    if (!Array.isArray(record.markKinds) || !record.markKinds.every((k) => typeof k === "string")) return false;
  }
  for (const key of NUMBER_KEYS) {
    const v = record[key];
    if (v !== void 0 && (typeof v !== "number" || !Number.isFinite(v))) return false;
  }
  return true;
}
function safeStorage() {
  try {
    return typeof localStorage === "undefined" ? void 0 : localStorage;
  } catch {
    return void 0;
  }
}
function loadOptions(storage = safeStorage()) {
  const merged = { ...DEFAULT_OPTIONS };
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (raw === null || raw === void 0) return merged;
    const parsed = JSON.parse(raw);
    if (!isOptions(parsed)) return merged;
    return { ...merged, ...parsed };
  } catch {
    return merged;
  }
}

// src/client/geometry.ts
function hasOverflow(scrollHeight, clientHeight) {
  return scrollHeight > clientHeight + 1;
}
function contentRatio(contentTop, scrollHeight) {
  if (scrollHeight <= 0) return 0;
  return Math.min(1, Math.max(0, contentTop / scrollHeight));
}
function markerTop(ratio, railHeight, markerSize) {
  if (railHeight <= 0) return 0;
  const max = Math.max(0, railHeight - markerSize);
  return Math.min(max, Math.max(0, ratio * railHeight));
}
function panelHeightFor(viewportHeight, ratio, min, max) {
  if (viewportHeight <= 0) return 0;
  return Math.min(max, Math.max(min, viewportHeight * ratio));
}
function scrollTarget(contentTop, padding) {
  return Math.max(0, contentTop - padding);
}

// src/client/kind.ts
var KIND_LABELS = {
  user: { zh: "\u7528\u6237\u6D88\u606F", en: "User message" },
  "assistant-step": { zh: "\u52A9\u624B\u56DE\u590D", en: "Assistant reply" },
  assistant: { zh: "\u52A9\u624B\u56DE\u590D", en: "Assistant reply" },
  // legacy alias
  steering: { zh: "\u6539\u5199\u6D88\u606F", en: "Steering" },
  context: { zh: "\u6CE8\u5165\u4E0A\u4E0B\u6587", en: "Context" },
  "tool-call": { zh: "\u5DE5\u5177\u8C03\u7528", en: "Tool call" },
  tool: { zh: "\u5DE5\u5177\u8C03\u7528", en: "Tool call" },
  // legacy alias
  command: { zh: "\u547D\u4EE4", en: "Command" },
  compaction: { zh: "\u4E0A\u4E0B\u6587\u538B\u7F29", en: "Compaction" },
  "manual-compaction": { zh: "\u624B\u52A8\u538B\u7F29", en: "Manual compaction" },
  "model-retry": { zh: "\u6A21\u578B\u91CD\u8BD5", en: "Model retry" },
  retry: { zh: "\u91CD\u8BD5", en: "Retry" },
  // legacy alias
  "turn-error": { zh: "\u56DE\u5408\u9519\u8BEF", en: "Turn error" },
  "turn-max-tokens": { zh: "Token \u4E0A\u9650", en: "Token limit" },
  "turn-tail": { zh: "\u56DE\u5408\u5C3E", en: "Turn tail" },
  inbox: { zh: "\u5F85\u5904\u7406", en: "Inbox" },
  unknown: { zh: "\u672A\u77E5\u8282\u70B9", en: "Unknown node" }
};
function detectLanguage(navigatorLanguage = navigator.language) {
  return /^zh\b/i.test(navigatorLanguage) ? "zh" : "en";
}
function kindLabel(kind, language) {
  return KIND_LABELS[kind]?.[language] ?? kind;
}
function shouldMark(kind, markKinds) {
  return markKinds.includes("*") || markKinds.includes(kind);
}

// src/client/summary.ts
var CHROME_SELECTOR = [
  "button",
  "input",
  "textarea",
  "select",
  "option",
  '[role="button"]',
  '[role="toolbar"]',
  '[role="menu"]',
  '[role="menuitem"]',
  '[role="tab"]',
  '[aria-hidden="true"]',
  "svg",
  "style",
  "script",
  "template",
  "noscript"
].join(",");
function normalizeText(text) {
  return text.replace(/\s+/g, " ").trim();
}
function truncate(text, maxChars) {
  if (text.length <= maxChars) return text;
  const cut = text.slice(0, Math.max(0, maxChars - 1)).trimEnd();
  return `${cut}\u2026`;
}
function extractSummary(row, maxChars) {
  const clone = row.cloneNode(true);
  for (const element of Array.from(clone.querySelectorAll(CHROME_SELECTOR))) {
    element.remove();
  }
  const text = normalizeText(clone.textContent ?? "");
  if (text.length === 0) return "";
  return truncate(text, maxChars);
}

// src/client/styles.ts
var STYLE_ID = "dsh-conversation-indicator.css";
var PANEL_CLASS = "dsh-ci-rail";
var MARKER_CLASS = "dsh-ci-marker";
var COUNT_CLASS = "dsh-ci-count";
var TOOLTIP_CLASS = "dsh-ci-tooltip";
var TOOLTIP_HEADER_CLASS = "dsh-ci-tooltip-header";
var TOOLTIP_BODY_CLASS = "dsh-ci-tooltip-body";
var CSS = `
.${PANEL_CLASS} {
  position: fixed;
  z-index: 2147483000;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: 999px;
  background: rgba(28, 28, 30, 0.78);
  background: color-mix(in srgb, var(--dsw-alias-bg-overlay, #1c1c1e) 82%, transparent);
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.35));
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.22);
  opacity: 0;
  visibility: hidden;
  /* Default durations; rail.ts overrides the duration per direction
     (200ms fade-in, fadeOutMs fade-out). */
  transition: opacity 200ms ease, visibility 200ms;
}
.${MARKER_CLASS} {
  position: absolute;
  left: 7px;
  right: 7px;
  border: 0;
  border-radius: 999px;
  padding: 0;
  margin: 0;
  cursor: pointer;
  pointer-events: auto;
  background: rgba(127, 127, 127, 0.55);
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #888888) 55%, transparent);
  opacity: 0.72;
  transition: opacity 120ms ease, transform 120ms ease;
}
.${MARKER_CLASS}:hover {
  opacity: 1;
  transform: scaleY(1.45);
  background: var(--dsw-alias-label-primary, #888888);
}
.${COUNT_CLASS} {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 3px;
  text-align: center;
  font-size: 9px;
  line-height: 1;
  color: var(--dsw-alias-label-secondary, #aaaaaa);
  pointer-events: none;
  user-select: none;
}
.${TOOLTIP_CLASS} {
  position: fixed;
  z-index: 2147483100;
  max-width: 300px;
  max-height: 220px;
  overflow: hidden;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--dsw-alias-label-primary, #eeeeee);
  background: rgba(28, 28, 30, 0.92);
  background: color-mix(in srgb, var(--dsw-alias-bg-overlay, #1c1c1e) 92%, transparent);
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.35));
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  pointer-events: none;
  user-select: none;
  opacity: 0;
  transition: opacity 120ms ease;
}
.${TOOLTIP_HEADER_CLASS} {
  display: block;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--dsw-alias-label-secondary, #bbbbbb);
}
.${TOOLTIP_BODY_CLASS} {
  display: block;
  white-space: pre-wrap;
  word-break: break-word;
}
`;
var INJECT_CSS = (() => {
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.dataset.pluginCss = "dsh-conversation-indicator";
  style.textContent = CSS;
  return style;
})();

// src/client/tooltip.ts
var TOOLTIP_CLASS2 = "dsh-ci-tooltip";
var TOOLTIP_HEADER_CLASS2 = "dsh-ci-tooltip-header";
var TOOLTIP_BODY_CLASS2 = "dsh-ci-tooltip-body";
var FADE_OUT_MS = 300;
var FADE_IN_MS = 120;
var Tooltip = class {
  element;
  header;
  body;
  hideTimer;
  hidden = true;
  constructor() {
    this.element = document.createElement("div");
    this.element.className = TOOLTIP_CLASS2;
    this.element.style.display = "none";
    this.header = document.createElement("span");
    this.header.className = TOOLTIP_HEADER_CLASS2;
    this.body = document.createElement("span");
    this.body.className = TOOLTIP_BODY_CLASS2;
    this.element.append(this.header, this.body);
    document.body.appendChild(this.element);
  }
  /**
   * Show the tooltip just to the left of the panel, vertically centered on
   * the anchor point, clamped into the viewport. It never renders over the
   * scrollbar: when there is not enough room the left edge is clamped into
   * the viewport instead of flipping to the marker's right side.
   */
  show(content, anchorLeft, anchorTop) {
    if (this.hideTimer !== void 0) {
      clearTimeout(this.hideTimer);
      this.hideTimer = void 0;
    }
    this.hidden = false;
    this.header.textContent = content.header;
    this.body.textContent = content.body;
    this.body.style.display = content.body.length === 0 ? "none" : "block";
    this.element.style.transitionDuration = `${FADE_IN_MS}ms`;
    this.element.style.display = "block";
    void this.element.offsetWidth;
    requestAnimationFrame(() => {
      if (!this.hidden) this.element.style.opacity = "1";
    });
    const width = this.element.offsetWidth;
    const height = this.element.offsetHeight;
    const gap = 10;
    const margin = 8;
    const left = Math.max(margin, anchorLeft - gap - width);
    const top = Math.min(
      Math.max(margin, anchorTop - height / 2),
      Math.max(margin, window.innerHeight - height - margin)
    );
    this.element.style.left = `${left}px`;
    this.element.style.top = `${top}px`;
  }
  /** Fade the tooltip out; it is removed from view when the transition ends. */
  hide() {
    if (this.hidden) return;
    this.hidden = true;
    this.element.style.transitionDuration = `${FADE_OUT_MS}ms`;
    this.element.style.opacity = "0";
    if (this.hideTimer !== void 0) clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      this.hideTimer = void 0;
      if (this.hidden) this.element.style.display = "none";
    }, FADE_OUT_MS);
  }
  /** Remove the tooltip from the DOM immediately, cancelling any fade. */
  dispose() {
    if (this.hideTimer !== void 0) clearTimeout(this.hideTimer);
    this.hideTimer = void 0;
    this.element.remove();
  }
};

// src/client/rail.ts
var SCROLLPORT_SELECTOR = "[data-conversation-scroll]";
var ROW_SELECTOR = "[data-chat-anchor-key]";
var FADE_IN_MS2 = 200;
function scrollbarWidthOf(scrollport) {
  const raw = getComputedStyle(scrollport).getPropertyValue("--dsh-scrollbar-width");
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}
var Rail = class {
  scrollport;
  overlay;
  options;
  language;
  tooltip;
  frame = 0;
  rows = [];
  hoveredKey = null;
  panelShown = false;
  idleTimer;
  pointerX = -1;
  pointerY = -1;
  onScroll;
  onResize;
  onFrame;
  onMouseOver;
  onMouseMove;
  onMouseDown;
  onFocusIn;
  onFocusOut;
  observer;
  mutation;
  constructor(scrollport, options = loadOptions()) {
    this.scrollport = scrollport;
    this.options = options;
    this.language = detectLanguage();
    this.overlay = document.createElement("div");
    this.overlay.className = PANEL_CLASS;
    this.overlay.style.width = `${options.panelWidth}px`;
    this.overlay.style.opacity = "0";
    this.overlay.style.visibility = "hidden";
    this.tooltip = new Tooltip();
    this.onScroll = () => {
      this.schedule();
    };
    this.onResize = () => this.schedule();
    this.onFrame = () => this.refresh();
    this.onMouseOver = (event) => this.handlePointerEnter(event.target);
    this.onMouseMove = (event) => {
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      if (this.pointerInZone()) this.showPanel();
      else this.schedulePanelHide();
    };
    this.onMouseDown = (event) => {
      if (this.options.tooltips && !this.isMarker(event.target)) this.hideSummary();
    };
    this.onFocusIn = (event) => this.handlePointerEnter(event.target);
    this.onFocusOut = () => this.hideSummary();
    this.observer = new ResizeObserver(this.onResize);
    this.mutation = new MutationObserver(this.onScroll);
    document.head?.appendChild(INJECT_CSS);
    this.attach();
  }
  attach() {
    document.body.appendChild(this.overlay);
    this.scrollport.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onResize);
    document.addEventListener("mouseover", this.onMouseOver);
    document.addEventListener("mousemove", this.onMouseMove);
    document.addEventListener("mousedown", this.onMouseDown);
    document.addEventListener("focusin", this.onFocusIn);
    document.addEventListener("focusout", this.onFocusOut);
    this.observer.observe(this.scrollport);
    this.mutation.observe(this.scrollport, { childList: true, subtree: true });
    this.schedule();
  }
  /** Whether the pointer currently sits in the hot zone around the panel. */
  pointerInZone() {
    const rect = this.overlay.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    return this.pointerX >= rect.left - this.options.hoverZoneX && this.pointerX <= rect.right + this.options.hoverZoneX && this.pointerY >= rect.top - this.options.hoverZoneY && this.pointerY <= rect.bottom + this.options.hoverZoneY;
  }
  /** Reveal the panel immediately and cancel any pending fade-out. */
  showPanel() {
    if (this.idleTimer !== void 0) {
      clearTimeout(this.idleTimer);
      this.idleTimer = void 0;
    }
    if (this.panelShown) return;
    this.panelShown = true;
    this.overlay.style.transitionDuration = `${FADE_IN_MS2}ms`;
    this.overlay.style.visibility = "visible";
    this.overlay.style.opacity = "1";
  }
  /** Start (or restart) the idle countdown that fades the panel out. */
  schedulePanelHide() {
    if (this.idleTimer !== void 0) clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      this.idleTimer = void 0;
      if (!this.pointerInZone()) this.hidePanel();
    }, this.options.idleHideMs);
  }
  /** Fade the panel out; it stops receiving pointer events once hidden. */
  hidePanel() {
    if (!this.panelShown) return;
    this.panelShown = false;
    this.hideSummary();
    this.overlay.style.transitionDuration = `${this.options.fadeOutMs}ms`;
    this.overlay.style.visibility = "hidden";
    this.overlay.style.opacity = "0";
  }
  /** Whether the event target is one of this rail's markers. */
  isMarker(target) {
    return target instanceof Element && target.closest(`.${MARKER_CLASS}`) !== null && this.overlay.contains(target.closest(`.${MARKER_CLASS}`));
  }
  /** Show the summary when the pointer enters a marker; hide otherwise. */
  handlePointerEnter(target) {
    if (!this.options.tooltips) {
      this.hideSummary();
      return;
    }
    const marker = target instanceof Element ? target.closest(`.${MARKER_CLASS}`) : null;
    if (marker !== null && this.overlay.contains(marker)) {
      const row = this.rows.find((candidate) => candidate.key === marker.dataset.key);
      if (row !== void 0) this.showSummary(marker, row);
    } else {
      this.hideSummary();
    }
  }
  /** Read the current marked row set from the DOM. */
  readRows() {
    const rows = [];
    for (const element of Array.from(this.scrollport.querySelectorAll(ROW_SELECTOR))) {
      if (element.getClientRects().length === 0) continue;
      const kind = element.dataset.chatFlowKind ?? "unknown";
      if (!shouldMark(kind, this.options.markKinds)) continue;
      rows.push({ element, kind, key: element.dataset.chatAnchorKey ?? "" });
    }
    return rows;
  }
  /** Recompute marker positions on the next animation frame. */
  schedule() {
    if (this.frame !== 0) return;
    this.frame = requestAnimationFrame(this.onFrame);
  }
  refresh() {
    this.frame = 0;
    this.rows = this.readRows();
    if (this.hoveredKey !== null && !this.rows.some((row) => row.key === this.hoveredKey)) {
      this.hoveredKey = null;
      this.tooltip.hide();
    }
    const scrollport = this.scrollport;
    const rect = scrollport.getBoundingClientRect();
    const scrollbarWidth = scrollbarWidthOf(scrollport);
    const panelWidth = this.options.panelWidth;
    const margin = this.options.rightMargin;
    const panelHeight = panelHeightFor(
      rect.height,
      this.options.panelHeightRatio,
      this.options.minPanelHeight,
      this.options.maxPanelHeight
    );
    const visible = this.options.enabled && this.rows.length > 0 && hasOverflow(scrollport.scrollHeight, scrollport.clientHeight);
    if (!visible) {
      this.panelShown = false;
      if (this.idleTimer !== void 0) {
        clearTimeout(this.idleTimer);
        this.idleTimer = void 0;
      }
      this.overlay.style.display = "none";
      return;
    }
    this.overlay.style.display = "block";
    this.overlay.style.width = `${panelWidth}px`;
    this.overlay.style.height = `${panelHeight}px`;
    this.overlay.style.left = `${rect.right - scrollbarWidth - margin - panelWidth}px`;
    this.overlay.style.top = `${rect.top + (rect.height - panelHeight) / 2}px`;
    this.overlay.replaceChildren(...this.buildMarkers(panelHeight));
  }
  buildMarkers(panelHeight) {
    const nodes = this.rows.map((row, index) => this.buildMarker(row, index, panelHeight));
    if (this.options.showCount && this.rows.length >= 2) {
      const count = document.createElement("span");
      count.className = COUNT_CLASS;
      count.textContent = String(this.rows.length);
      nodes.push(count);
    }
    return nodes;
  }
  buildMarker(row, index, panelHeight) {
    const scrollport = this.scrollport;
    const rowTop = row.element.getBoundingClientRect().top - scrollport.getBoundingClientRect().top + scrollport.scrollTop;
    const ratio = contentRatio(rowTop, scrollport.scrollHeight);
    const marker = document.createElement("button");
    marker.type = "button";
    marker.className = MARKER_CLASS;
    marker.dataset.kind = row.kind;
    marker.dataset.key = row.key;
    marker.style.top = `${markerTop(ratio, panelHeight, this.options.markerSize)}px`;
    marker.style.height = `${this.options.markerSize}px`;
    marker.addEventListener("click", () => {
      const target = scrollTarget(rowTop, this.options.scrollPadding);
      scrollport.scrollTo({ top: target, behavior: "smooth" });
    });
    return marker;
  }
  /** Show the summary tooltip just left of the panel, aligned with the marker. */
  showSummary(marker, row) {
    this.hoveredKey = row.key;
    const panelRect = this.overlay.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    const anchorTop = markerRect.height > 0 ? markerRect.top + markerRect.height / 2 : panelRect.top + panelRect.height / 2;
    this.tooltip.show({
      header: kindLabel(row.kind, this.language),
      body: extractSummary(row.element, this.options.summaryMaxChars)
    }, panelRect.left, anchorTop);
  }
  /** Fade the summary tooltip out. */
  hideSummary() {
    this.hoveredKey = null;
    this.tooltip.hide();
  }
  /** Remove the panel, the tooltip, and all listeners. */
  dispose() {
    if (this.frame !== 0) cancelAnimationFrame(this.frame);
    this.frame = 0;
    if (this.idleTimer !== void 0) clearTimeout(this.idleTimer);
    this.idleTimer = void 0;
    this.scrollport.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onResize);
    document.removeEventListener("mouseover", this.onMouseOver);
    document.removeEventListener("mousemove", this.onMouseMove);
    document.removeEventListener("mousedown", this.onMouseDown);
    document.removeEventListener("focusin", this.onFocusIn);
    document.removeEventListener("focusout", this.onFocusOut);
    this.observer.disconnect();
    this.mutation.disconnect();
    this.overlay.remove();
    this.tooltip.dispose();
  }
};

// src/client/index.ts
var name = "@smanx/dsh-conversation-indicator";
var inject = [];
var WATCH_INTERVAL_MS = 750;
var Controller = class {
  rails = /* @__PURE__ */ new Map();
  timer;
  started = false;
  start() {
    if (this.started) return;
    this.started = true;
    this.sync();
    this.timer = setInterval(() => this.sync(), WATCH_INTERVAL_MS);
  }
  /** Attach rails to new scrollports, detach from removed ones. */
  sync() {
    if (!loadOptions().enabled) {
      this.disposeAll();
      return;
    }
    const live = new Set(Array.from(document.querySelectorAll(SCROLLPORT_SELECTOR)));
    for (const [element, rail] of this.rails) {
      if (!live.has(element) || !element.isConnected) {
        rail.dispose();
        this.rails.delete(element);
      }
    }
    for (const element of live) {
      if (!this.rails.has(element)) {
        try {
          this.rails.set(element, new Rail(element));
        } catch (error) {
          console.warn("[@smanx/dsh-conversation-indicator] rail attach failed", error);
        }
      }
    }
  }
  disposeAll() {
    for (const rail of this.rails.values()) rail.dispose();
    this.rails.clear();
  }
  dispose() {
    if (this.timer !== void 0) clearInterval(this.timer);
    this.timer = void 0;
    this.started = false;
    this.disposeAll();
  }
};
var controller = new Controller();
function apply() {
  controller.start();
  return () => controller.dispose();
}
return module.exports; } });
//# sourceMappingURL=client.js.map
