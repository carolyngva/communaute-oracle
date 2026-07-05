#!/usr/bin/env python3
import html
import json
import re
import unicodedata
import urllib.parse
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from html.parser import HTMLParser


ROOT = Path(__file__).resolve().parents[1]
ARTICLES_DIR = ROOT / "src" / "content" / "articles"
IMAGES_DIR = ROOT / "public" / "images"
COMMENTS_FILE = ROOT / "src" / "data" / "comments.ts"
POSTS_API = "https://lacommunautedeloracle.com/wp-json/wp/v2/posts?per_page=100&_embed=1"
COMMENTS_API = "https://lacommunautedeloracle.com/wp-json/wp/v2/comments?post={post_id}&per_page=100&orderby=date&order=asc"


@dataclass
class Node:
    tag: str
    attrs: dict[str, str] = field(default_factory=dict)
    children: list = field(default_factory=list)


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        tag = tag.lower()
        block_tags = {
            "address", "article", "aside", "blockquote", "div", "figure", "figcaption",
            "footer", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr",
            "img", "li", "main", "ol", "p", "section", "table", "ul",
        }
        if tag in block_tags and self.stack[-1].tag == "p":
            self.stack.pop()
        node = Node(tag.lower(), dict(attrs))
        self.stack[-1].children.append(node)
        if tag not in {"br", "img", "hr", "input", "meta", "link", "source"}:
            self.stack.append(node)

    def handle_endtag(self, tag):
        tag = tag.lower()
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if data:
            self.stack[-1].children.append(data)


def fetch_json(url: str):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response)


def fetch_bytes(url: str):
    parsed = urllib.parse.urlsplit(url)
    safe_path = urllib.parse.quote(urllib.parse.unquote(parsed.path), safe="/%")
    safe_url = urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, safe_path, parsed.query, parsed.fragment))
    request = urllib.request.Request(safe_url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def sanitize_filename(url: str) -> str:
    path = urllib.parse.urlparse(url).path
    raw = urllib.parse.unquote(Path(path).name) or "image"
    stem = Path(raw).stem
    suffix = Path(raw).suffix.lower() or ".jpg"
    stem = unicodedata.normalize("NFKD", stem).encode("ascii", "ignore").decode("ascii")
    stem = re.sub(r"[^a-zA-Z0-9._-]+", "-", stem).strip("-._") or "image"
    return f"{stem}{suffix}"


def local_image_path(url: str) -> str:
    if not url or not url.startswith("http"):
        return url
    filename = sanitize_filename(url)
    destination = IMAGES_DIR / filename
    if not destination.exists():
        try:
            destination.write_bytes(fetch_bytes(url))
            print(f"image: {filename}")
        except Exception as exc:
            print(f"warning: image download failed {url}: {exc}")
            return url
    return f"/images/{filename}"


def parse_html(source: str) -> Node:
    parser = TreeParser()
    parser.feed(source or "")
    return parser.root


def clean_space(text: str) -> str:
    text = html.unescape(text)
    text = text.replace("\xa0", " ")
    text = re.sub(r"[ \t\r\f\v]+", " ", text)
    return text


def render_inline(node) -> str:
    if isinstance(node, str):
        return clean_space(node)
    tag = node.tag
    content = "".join(render_inline(child) for child in node.children).strip()
    if tag in {"strong", "b"} and content:
        return f"**{content}**"
    if tag in {"em", "i"} and content:
        return f"*{content}*"
    if tag == "a":
        href = node.attrs.get("href", "").strip()
        if href and content:
            return f"[{content}]({href})"
        return content
    if tag == "br":
        return "\n"
    if tag == "img":
        src = node.attrs.get("src", "")
        alt = clean_space(node.attrs.get("alt", "")).strip()
        if src:
            return f"![{alt}]({local_image_path(src)})"
        return ""
    return content


def render_block(node, list_depth=0) -> str:
    if isinstance(node, str):
        return clean_space(node)
    tag = node.tag
    if tag in {"script", "style", "noscript"}:
        return ""
    if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
        level = int(tag[1])
        text = render_inline_children(node).strip()
        return f"\n{'#' * level} {text}\n\n" if text else ""
    if tag == "p":
        text = render_inline_children(node).strip()
        return f"{text}\n\n" if text else ""
    if tag == "blockquote":
        text = render_markdown_children(node).strip()
        lines = [line.strip() for line in text.splitlines() if line.strip()]
        return "\n".join(f"> {line}" for line in lines) + "\n\n" if lines else ""
    if tag in {"ul", "ol"}:
        lines = []
        ordered = tag == "ol"
        index = 1
        for child in node.children:
            if isinstance(child, Node) and child.tag == "li":
                marker = f"{index}." if ordered else "-"
                text = render_markdown_children(child).strip().replace("\n", "\n  ")
                if text:
                    lines.append(f"{marker} {text}")
                index += 1
        return "\n".join(lines) + "\n\n" if lines else ""
    if tag == "li":
        return render_markdown_children(node)
    if tag == "figure":
        return render_markdown_children(node) + "\n"
    if tag == "figcaption":
        text = render_inline_children(node).strip()
        return f"_{text}_\n\n" if text else ""
    if tag == "img":
        src = node.attrs.get("src", "")
        alt = clean_space(node.attrs.get("alt", "")).strip()
        return f"![{alt}]({local_image_path(src)})\n\n" if src else ""
    if tag == "iframe":
        src = node.attrs.get("src", "")
        return f"[{src}]({src})\n\n" if src else ""
    if tag == "hr":
        return "\n---\n\n"
    return render_markdown_children(node)


def render_inline_children(node: Node) -> str:
    return "".join(render_inline(child) for child in node.children)


def render_markdown_children(node: Node) -> str:
    return "".join(render_block(child) for child in node.children)


def html_to_markdown(source: str) -> str:
    source = preprocess_divi_shortcodes(source)
    markdown = render_markdown_children(parse_html(source))
    markdown = rewrite_legacy_links(markdown)
    markdown = fix_import_artifacts(markdown)
    markdown = re.sub(r" +\n", "\n", markdown)
    markdown = re.sub(r"^ +", "", markdown, flags=re.M)
    markdown = re.sub(r"\n{3,}", "\n\n", markdown)
    return markdown.strip() + "\n"


def rewrite_legacy_links(markdown: str) -> str:
    markdown = markdown.replace(
        "[Inspir’Action](https://lacommunautedeloracle.com/lecoledesoracles/)",
        "Inspir’Action",
    )
    markdown = markdown.replace(
        "[“Les lignées de pouvoir”](https://lacommunautedeloracle.com/voyage-digital/)",
        "“Les lignées de pouvoir”",
    )
    markdown = markdown.replace(
        "https://lacommunautedeloracle.com/cree-ton-oracle-geneve-2023-2024/",
        "/cree-ton-oracle-geneve/",
    )
    return markdown


def fix_import_artifacts(markdown: str) -> str:
    markdown = markdown.replace("donner**mon avis**", "donner **mon avis**")
    markdown = markdown.replace("dicernement", "discernement")
    lines = []
    for line in markdown.splitlines():
        if line.strip() in {"Je veux créer un oracle!", r"Je veux créer un oracle\!"}:
            continue
        else:
            lines.append(line)
    markdown = "\n".join(lines)
    return markdown


def shortcode_attr(source: str, name: str) -> str:
    match = re.search(rf'{name}\s*=\s*["“”»«]\s*([^"“”»«]+?)\s*["“”»«]', source)
    return html.unescape(match.group(1).strip()) if match else ""


def preprocess_divi_shortcodes(source: str) -> str:
    def image_replacer(match):
        shortcode = match.group(0)
        src = shortcode_attr(shortcode, "src")
        alt = shortcode_attr(shortcode, "title_text")
        if not src:
            return ""
        return f'<p><img src="{html.escape(src)}" alt="{html.escape(alt)}" /></p>'

    def button_replacer(match):
        shortcode = match.group(0)
        href = shortcode_attr(shortcode, "button_url") or shortcode_attr(shortcode, "url")
        text = shortcode_attr(shortcode, "button_text") or re.sub(r"\[/?et_pb_button[^\]]*\]", "", shortcode).strip()
        if href and text:
            return f'<p><a href="{html.escape(href)}">{html.escape(text)}</a></p>'
        return html.escape(text) if text else ""

    source = re.sub(r'\[et_pb_button\b[^\]]*\](?:.*?\[/et_pb_button\])?', button_replacer, source, flags=re.S)
    source = re.sub(r'\[et_pb_image\b[^\]]*\](?:\[/et_pb_image\])?', image_replacer, source)
    source = re.sub(r'\[/?et_pb_[^\]]+\]', "", source)
    return source


def html_to_text(source: str) -> str:
    text = render_markdown_children(parse_html(source))
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"[*_>`#-]", "", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def yaml_quote(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def read_existing_categories() -> dict[str, str]:
    categories = {}
    for path in ARTICLES_DIR.glob("*.md"):
        text = path.read_text(encoding="utf-8")
        match = re.search(r'^category:\s*["\']?(.+?)["\']?\s*$', text, re.M)
        if match:
            categories[path.stem] = match.group(1)
    return categories


def featured_image(post: dict) -> str:
    try:
        return post["_embedded"]["wp:featuredmedia"][0]["source_url"]
    except Exception:
        return ""


def yoast_image(post: dict) -> str:
    image = (post.get("yoast_head_json") or {}).get("og_image")
    if isinstance(image, list) and image:
        return image[0].get("url", "")
    return ""


def yoast_image_meta(post: dict) -> dict:
    image = (post.get("yoast_head_json") or {}).get("og_image")
    if isinstance(image, list) and image:
        return image[0]
    return {}


def format_date(date_text: str) -> str:
    month_names = [
        "janvier", "février", "mars", "avril", "mai", "juin",
        "juillet", "août", "septembre", "octobre", "novembre", "décembre",
    ]
    dt = datetime.fromisoformat(date_text.replace("Z", "+00:00"))
    return f"{dt.day} {month_names[dt.month - 1]} {dt.year} à {dt.hour}h{dt.minute:02d}"


def build_comment_tree(comments: list[dict]) -> list[dict]:
    nodes = {}
    roots = []
    for comment in comments:
        avatar = (comment.get("author_avatar_urls") or {}).get("96") or (comment.get("author_avatar_urls") or {}).get("48") or ""
        if "avatar_user_" in avatar:
            avatar = ""
        nodes[comment["id"]] = {
            "id": comment["id"],
            "author": html.unescape(comment.get("author_name") or ""),
            "date": format_date(comment.get("date") or comment.get("date_gmt")),
            "avatar": avatar,
            "text": html_to_text(comment.get("content", {}).get("rendered", "")),
            "replies": [],
        }
    for comment in comments:
        node = nodes[comment["id"]]
        parent = comment.get("parent") or 0
        if parent and parent in nodes:
            nodes[parent]["replies"].append(node)
        else:
            roots.append(node)
    return roots


def write_comments_file(comments_by_slug: dict[str, list[dict]]):
    COMMENTS_FILE.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(comments_by_slug, ensure_ascii=False, indent=2)
    COMMENTS_FILE.write_text(
        "export type CommentItem = {\n"
        "  id: number;\n"
        "  author: string;\n"
        "  date: string;\n"
        "  avatar: string;\n"
        "  text: string;\n"
        "  replies?: CommentItem[];\n"
        "};\n\n"
        f"export const commentsBySlug: Record<string, CommentItem[]> = {payload};\n",
        encoding="utf-8",
    )


def main():
    existing_categories = read_existing_categories()
    posts = fetch_json(POSTS_API)
    comments_by_slug = {}
    for post in posts:
        slug = post["slug"]
        if slug not in existing_categories:
            continue
        print(f"post: {slug}")
        yoast = post.get("yoast_head_json") or {}
        image_meta = yoast_image_meta(post)
        image_url = image_meta.get("url") or featured_image(post)
        local_featured = local_image_path(image_url) if image_url else ""
        markdown = html_to_markdown(post["content"]["rendered"])
        frontmatter = "---\n"
        frontmatter += f"title: {yaml_quote(html.unescape(post['title']['rendered']))}\n"
        seo_title = html.unescape(yoast.get("title") or "")
        if seo_title:
            frontmatter += f"seoTitle: {yaml_quote(seo_title)}\n"
        description = html.unescape(yoast.get("description") or "") or html_to_text(post.get("excerpt", {}).get("rendered", ""))
        frontmatter += f"description: {yaml_quote(description)}\n"
        frontmatter += f"pubDate: {yaml_quote(post['date'][:10])}\n"
        if post.get("date_gmt"):
            frontmatter += f"publishedTime: {yaml_quote(post['date_gmt'] + '+00:00')}\n"
        if yoast.get("article_modified_time") or post.get("modified_gmt"):
            modified = yoast.get("article_modified_time") or (post.get("modified_gmt") + "+00:00")
            frontmatter += f"modifiedTime: {yaml_quote(modified)}\n"
        frontmatter += f"category: {yaml_quote(existing_categories[slug])}\n"
        if local_featured:
            frontmatter += f"ogImage: {yaml_quote(local_featured)}\n"
        if image_meta.get("width"):
            frontmatter += f"ogImageWidth: {int(image_meta['width'])}\n"
        if image_meta.get("height"):
            frontmatter += f"ogImageHeight: {int(image_meta['height'])}\n"
        frontmatter += "---\n\n"
        (ARTICLES_DIR / f"{slug}.md").write_text(frontmatter + markdown, encoding="utf-8")

        comments = fetch_json(COMMENTS_API.format(post_id=post["id"]))
        comments_by_slug[slug] = build_comment_tree(comments)
        print(f"comments: {slug} {len(comments)}")

    write_comments_file(comments_by_slug)


if __name__ == "__main__":
    main()
