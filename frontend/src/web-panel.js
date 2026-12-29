/* Browser entry for the unified Release Center panel.
 * It embeds the exact same UI as the DSH native plugin (integrations/dsh-plugin/client.js)
 * and talks to the backend web bridge under /dsh-release-center/api/*. */
import React from "react";
import { createRoot } from "react-dom/client";
import panelSource from "../../integrations/dsh-plugin/client.js?raw";
import "./web-panel.css";

let moduleDef = null;
window.__ModuleLoader__ = {
  load(def) { moduleDef = def; },
};

const container = document.getElementById("app");
try {
  // client.js is a plain browser script that registers itself through window.__ModuleLoader__.
  new Function(panelSource)();
  if (!moduleDef) throw new Error("打包面板脚本未注册");
  const mod = moduleDef.factory((name) => {
    if (name === "react") return React;
    throw new Error("打包面板请求了未提供的模块: " + name);
  });
  let PanelView = null;
  mod.apply({
    slots: {
      inject(_name, fn) { fn(); },
      register(_meta, component) { PanelView = component; },
    },
  });
  if (!PanelView) throw new Error("打包面板未注册视图组件");
  createRoot(container).render(React.createElement(PanelView));
} catch (error) {
  container.innerHTML = "";
  const box = document.createElement("div");
  box.style.cssText = "margin:48px auto;max-width:640px;padding:24px 28px;border:1px solid #f2c5c1;background:#fdf0ef;border-radius:12px;color:#7a1a12;font-family:sans-serif;line-height:1.7;";
  box.textContent = "打包中心网页端加载失败：" + (error && error.message ? error.message : String(error)) + "。请刷新重试，或检查本地打包服务日志。";
  container.appendChild(box);
}
