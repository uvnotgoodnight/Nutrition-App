import nunjucks from "nunjucks";
import * as React from "react";

// Match server-side Jinja behavior
const env = new nunjucks.Environment(null, {
  autoescape: false,
});

// ❗ This template intentionally matches the YIM STATS SVG contract
const svgTemplate = `
<svg xmlns="http://www.w3.org/2000/svg" role="img">
  <title id="yim-title"> Year in Music statistics for {{ user_name }} in {{ year }}</title>

  <desc>&#xA;
You listened to {{ total_listen_count }} songs, mostly on {{ day_of_week }}, listened to {{ total_artists_count }} artists, and discovered {{ new_artists_percentage }}% new artists.
  </desc>
</svg>
`;

export default function YIMStatsSVGAltTextMock() {
  const copyAltText = async () => {
    // 1️⃣ Render SVG (Nunjucks → SVG)
    const svgString = env.renderString(svgTemplate, {
      user_name: "aerozol",
      year: 2025,
      total_listen_count: "20,200",
      day_of_week: "Wednesday",
      total_artists_count: "2,218",
      new_artists_percentage: 64,
    });

    console.log("SVG OUTPUT:");
    console.log(svgString);

    // 2️⃣ Parse SVG (same logic as MagicShareButton)
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgString, "image/svg+xml");

    const title = svgDoc.querySelector("title")?.textContent?.trim() ?? "";
    const desc = svgDoc.querySelector("desc")?.textContent?.trim() ?? "";

    if (!title && !desc) {
      throw new Error("No alt text found in SVG");
    }

    // 3️⃣ EXACT same alt-text construction
    const altText = `${title}${desc ? ` — ${desc}` : ""}`;

    console.log("RAW ALT TEXT:");
    console.log(JSON.stringify(altText));

    // 4️⃣ Copy (same UX behavior)
    await navigator.clipboard.writeText(altText);
    console.log("✅ Copied alt text to clipboard");
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={copyAltText}>
        Copy YIM stats alt text
      </button>

      <p>Paste somewhere to verify output.</p>
    </div>
  );
}
