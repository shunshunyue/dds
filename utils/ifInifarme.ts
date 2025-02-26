export function isInIframe() {
  try {
    return window.self !== window.top;
  } catch (e) {
    // 如果访问 `window.top` 时发生错误（如被X-Frame-Options阻止），则认为在iframe中
    return true;
  }
}