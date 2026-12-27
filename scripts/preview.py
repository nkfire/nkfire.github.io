"""Bundle the static Astro build into a single file for file:// navigation."""
import base64
import mimetypes
import re
from pathlib import Path

root = Path("dist")
output = Path("preview/nkfire-vorschau.html")
pages = {"/" + p.relative_to(root).as_posix().removesuffix("index.html"): p.read_text()
         for p in sorted(root.rglob("index.html"))}


def embed(match):
    path = root / match[1]
    mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
    return 'src="data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode() + '"'


def internal(match):
    link = match[1]
    if link.split("#")[0] not in pages:
        raise ValueError(f"Unknown route: {link}")
    return 'href="#' + link + '"'


head = pages["/"].split("<body>", 1)[0]
icon = base64.b64encode((root / "favicon.svg").read_bytes()).decode()
head = head.replace("/favicon.svg", "data:image/svg+xml;base64," + icon)
head = re.sub(r'<link rel="alternate"[^>]+>', '', head)
head = re.sub(r'<link rel="stylesheet" href="/([^"]+)">',
              lambda m: "<style>" + (root / m[1]).read_text() + "</style>", head)
templates = []
for route, html in pages.items():
    body = html.split("<body>", 1)[1].split("</body>", 1)[0]
    body = body.replace('href="#', 'href="#' + route + '#')
    body = re.sub(r'href="(/[^"]*)"', internal, body)
    body = re.sub(r'src="/([^"]+)"', embed, body)
    title = html.split("<title>")[1].split("</title>")[0]
    templates.append(f'<template data-path="{route}" data-title="{title}">{body}</template>')

router = """
<script>
const view = document.getElementById("view");
function render() {
  const [route, anchor] = location.hash.slice(1).split("#");
  const page = Array.from(document.querySelectorAll("template"))
    .find(el => el.dataset.path === (route || "/"));
  if (!page) return;
  if (view.dataset.path !== page.dataset.path) {
    document.documentElement.lang = route.startsWith("/en/") ? "en" : "de";
    document.title = page.dataset.title;
    view.dataset.path = page.dataset.path;
    view.replaceChildren(page.content.cloneNode(true));
    // Activate the current page's scripts only, after the controls exist.
    view.querySelectorAll("script").forEach(old => {
      const script = document.createElement("script");
      script.textContent = "(()=>{" + old.textContent + "})();";
      old.replaceWith(script);
    });
  }
  if (anchor) document.getElementById(anchor)?.scrollIntoView();
  else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
</script></body></html>
"""
result = head + '<body><div id="view"><noscript>JavaScript erforderlich</noscript></div>' + "".join(templates) + router
if re.search(r'(?:src|href)="/', result) or len(pages) < 2:
    raise ValueError("Incomplete offline preview")
output.parent.mkdir(exist_ok=True)
output.write_text(result, encoding="utf-8")
print(f"{len(pages)} pages bundled in {output}")
