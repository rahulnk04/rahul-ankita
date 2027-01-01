import fs from "node:fs";
import path from "node:path";

const buildDir = path.resolve(process.cwd(), "build");
const baseHtmlPath = path.join(buildDir, "index.html");

if (!fs.existsSync(baseHtmlPath)) {
  console.error("build/index.html not found; skipping postbuild SEO HTML generation.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");

function escapeAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

function applyRouteMeta(html, meta, robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", extraHead = "") {
  let out = html;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${escapeAttr(meta.ogImage)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`,
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
  );

  if (meta.ogVideo) {
    out = replaceTag(
      out,
      /<meta\s+property="og:video"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:video" content="${escapeAttr(meta.ogVideo)}" />`,
    );
    out = replaceTag(
      out,
      /<meta\s+property="og:video:secure_url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:video:secure_url" content="${escapeAttr(meta.ogVideo)}" />`,
    );
  } else {
    out = out.replace(
      /\s*<meta\s+property="og:video(?::secure_url|:type)?"\s+content="[^"]*"\s*\/?>/g,
      "",
    );
  }

  out = out.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    (_, jsonText) => {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed["@graph"])) {
        parsed["@graph"] = parsed["@graph"]
          .filter((node) => node["@type"] !== "VideoObject")
          .map((node) => {
            if (node["@type"] === "WebPage") {
              return {
                ...node,
                "@id": `${meta.canonical}#webpage`,
                url: meta.canonical,
                name: meta.title,
              };
            }
            return node;
          });
      }
      return `<script type="application/ld+json">${JSON.stringify(parsed)}</script>`;
    },
  );

  if (extraHead) {
    out = out.replace("</head>", `${extraHead}\n</head>`);
  }
  return out;
}

const ORIGIN = "https://rahul-ankita.jivico.in";

const routes = [
  {
    outPath: path.join(buildDir, "invite", "index.html"),
    meta: {
      title: "Wedding Invitations | Rahul & Ankita · 29 Jan 2027",
      description:
        "View the Groom's side and Bride's side wedding invitations, ceremony timings, and venue directions for Rahul & Ankita's wedding in Odisha.",
      canonical: `${ORIGIN}/invite`,
      ogImage:
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ankita-our-dream-world-invitation-backdrop.webp",
      ogImageAlt: "Rahul and Ankita wedding invitation backdrop",
    },
  },
  {
    outPath: path.join(buildDir, "invite", "groom", "index.html"),
    meta: {
      title: "Groom's Wedding Invitation | Rahul & Ankita",
      description:
        "Formal Groom's side wedding invitation from Sri Rabi Narayan Nayak & Srimati Rashmi Rekha Nayak for Rahul (Lucky) & Ankita (Pooja), with video invite & venues.",
      canonical: `${ORIGIN}/invite/groom`,
      ogImage:
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/couple/rahul-ranjan-nayak-lucky-ankita-behera-groom-forest-portrait.webp",
      ogImageAlt:
        "Rahul Ranjan Nayak (Lucky), groom of Ankita Behera (Pooja), smiling in a navy suit forest portrait",
      ogVideo:
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/vid/groom/Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invite-Groom.mp4",
    },
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": `${ORIGIN}/invite/groom#video`,
      name: "Groom's Wedding Invitation | Rahul Ranjan Nayak & Ankita Behera",
      description:
        "Official Groom Side wedding invitation video of Rahul Ranjan Nayak (Lucky) and Ankita Behera (Pooja) — 29 January 2027 in Odisha, India.",
      thumbnailUrl: [
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/couple/rahul-ranjan-nayak-lucky-ankita-behera-groom-forest-portrait.webp",
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ranjan-nayak-ankita-behera-wedding-og-preview.jpg",
      ],
      uploadDate: "2026-12-28T00:00:00+05:30",
      duration: "PT1M26S",
      contentUrl:
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/vid/groom/Rahul-Ranjan-Nayak-Ankita-Behera-Wedding-Invite-Groom.mp4",
      embedUrl: `${ORIGIN}/invite/groom`,
    })}</script>`,
  },
  {
    outPath: path.join(buildDir, "invite", "bride", "index.html"),
    meta: {
      title: "Bride's Wedding Invitation | Ankita & Rahul",
      description:
        "Formal Bride's side wedding invitation from Sri Gautam Behera & Srimati Anupama Behera for Ankita (Pooja) & Rahul (Lucky), with ceremony schedule & venues.",
      canonical: `${ORIGIN}/invite/bride`,
      ogImage:
        "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/couple/ankita-behera-pooja-rahul-ranjan-nayak-bride-forest-portrait.webp",
      ogImageAlt:
        "Ankita Behera (Pooja), bride of Rahul Ranjan Nayak (Lucky), smiling in a sunlit forest portrait",
    },
  },
];

for (const route of routes) {
  fs.mkdirSync(path.dirname(route.outPath), { recursive: true });
  fs.writeFileSync(
    route.outPath,
    applyRouteMeta(baseHtml, route.meta, undefined, route.extraHead || ""),
    "utf8",
  );
}

const notFoundHtml = applyRouteMeta(
  baseHtml,
  {
    title: "Page Not Found | Rahul & Ankita Wedding",
    description: "The requested wedding page could not be found.",
    canonical: `${ORIGIN}/`,
    ogImage:
      "https://raw.githubusercontent.com/rahulnk04/rahul-ankita-assets/main/images/rahul-ranjan-nayak-ankita-behera-wedding-og-preview.jpg",
    ogImageAlt: "Rahul Ranjan Nayak and Ankita Behera wedding invitation portrait",
  },
  "noindex, nofollow",
);
fs.writeFileSync(path.join(buildDir, "404.html"), notFoundHtml, "utf8");

console.log("Generated route-specific HTML metadata for /invite, /invite/groom, /invite/bride, and 404.html.");
