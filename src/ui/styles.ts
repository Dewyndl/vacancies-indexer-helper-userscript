export const panelStyles = `
#vh-root { all: initial; font-family: system-ui, sans-serif; color: #172033; }
#vh-root * { box-sizing: border-box; }
.vh-panel { position: fixed; z-index: 2147483647; right: 20px; bottom: 20px; width: 360px; max-height: calc(100vh - 40px); overflow: auto; background: #fffdf8; border: 1px solid #d6d0c4; border-radius: 16px; box-shadow: 0 14px 44px #17203333; padding: 18px; }
.vh-header { display:flex; justify-content:space-between; gap:12px; align-items:start; margin-bottom: 14px; }
.vh-eyebrow { color:#b64d2b; font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
.vh-title { margin:4px 0 0; font-size:20px; line-height:1.15; }
.vh-close { border:0; background:transparent; font-size:20px; cursor:pointer; }
.vh-score { background:#172033; color:#fff; border-radius:12px; padding:12px; margin:12px 0; }
.vh-score strong { font-size:28px; display:block; }
.vh-meta { color:#526078; font-size:13px; margin:3px 0; }
.vh-section { border-top:1px solid #e7e0d5; padding-top:12px; margin-top:12px; }
.vh-section h3 { font-size:13px; margin:0 0 8px; }
.vh-list { margin:0; padding-left:18px; font-size:13px; line-height:1.6; }
.vh-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; }
.vh-button { border:1px solid #c8c0b2; background:#fff; color:#172033; border-radius:8px; padding:8px 10px; cursor:pointer; font:inherit; font-size:12px; }
.vh-button.primary { background:#b64d2b; border-color:#b64d2b; color:#fff; }
.vh-note { width:100%; min-height:66px; resize:vertical; border:1px solid #c8c0b2; border-radius:8px; padding:8px; font:inherit; font-size:13px; }
@media (max-width: 500px) { .vh-panel { right:10px; bottom:10px; width:calc(100vw - 20px); } }
`;
