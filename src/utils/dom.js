export const qs = (sel, el = document) => el.querySelector(sel);
export const el = (tag, className) => { const n = document.createElement(tag); if (className) n.className = className; return n; };
export const clear = (node) => { node.innerHTML = ''; };
