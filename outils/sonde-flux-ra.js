// Sonde : pourquoi RealAdvisor ne donne plus aucune annonce depuis le 16/11 ?
const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36", "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "fr-CH,fr;q=0.9,de;q=0.8,it;q=0.7" };
function flux(html) { let o = ""; for (const m of html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)) { try { o += JSON.parse(m[1]); } catch (e) {} } return o; }
const ctx = (s, re, n) => { const m = re.exec(s); return m ? "..." + s.slice(Math.max(0, m.index - n), m.index + n).replace(/\s+/g, " ") + "..." : "(absent)"; };
(async () => {
  for (const u of (process.env.URLS || "https://realadvisor.ch/fr/acheter/commune-boudry").split(",")) {
    console.log("=== " + u);
    let r; try { r = await fetch(u, { headers: H, redirect: "follow" }); } catch (e) { console.log("reseau : " + e.message); continue; }
    const html = await r.text();
    console.log("HTTP " + r.status + " | url finale " + r.url + " | html " + html.length + " | server " + r.headers.get("server"));
    console.log("titre : " + ((html.match(/<title>([^<]*)/) || [])[1] || "-"));
    const f = flux(html);
    console.log("push total " + (html.match(/__next_f\.push/g) || []).length + " | push [1,\" " + (html.match(/self\.__next_f\.push\(\[1,"/g) || []).length + " | flux " + f.length);
    console.log('"listing":{ dans flux ' + (f.match(/"listing":\{/g) || []).length + ' | dans html brut ' + (html.match(/\\"listing\\":\{/g) || []).length);
    console.log("sale_price dans flux " + (f.match(/sale_price/g) || []).length + " | dans html " + (html.match(/sale_price/g) || []).length);
    console.log("property_main_type flux " + (f.match(/property_main_type/g) || []).length);
    console.log("[ctx sale_price flux] " + ctx(f, /sale_price/, 500));
    console.log("[ctx listing flux] " + ctx(f, /listing/, 300));
    console.log("[debut flux] " + f.slice(0, 300).replace(/\s+/g, " "));
    console.log("[__NEXT_DATA__] " + (/__NEXT_DATA__/.test(html)) + " | liens detail " + (html.match(/href="\/fr\/acheter\/(?:maison|appartement)\//g) || []).length);
    console.log("[cloudflare/captcha] " + /captcha|cf-chl|just a moment|access denied/i.test(html));
    if (!f.length) console.log("[debut html] " + html.slice(0, 600).replace(/\s+/g, " "));
  }
})();
