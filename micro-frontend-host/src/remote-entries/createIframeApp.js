// Shared helper: mount a built learning platform (static dist) in an iframe.
// Each platform is served from /apps/<name>/index.html and routes with its own hash.

export function createIframeApp(title, src) {
  const iframe = document.createElement('iframe');
  iframe.title = title;
  iframe.src = src;
  iframe.style.width = '100%';
  iframe.style.height = '80vh';
  iframe.style.minHeight = '600px';
  iframe.style.border = '0';
  iframe.style.borderRadius = '8px';
  iframe.style.display = 'block';
  return iframe;
}
