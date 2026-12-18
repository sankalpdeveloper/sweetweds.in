// Old brand-site URLs, mapped to where each template lives now.
const MOVED = [
  ["/dreamyvibes/templates/baby_shower/cloud-cradle", "/templates/cloud-cradle"],
  ["/dreamyvibes/templates/engagement/ring-box", "/templates/ring-box"],
  ["/dreamyvibes/templates/engagement/vintage-garden", "/templates/vintage-garden"],
  ["/dreamyvibes/templates/home_warming/template-1", "/templates/house-warming"],
  ["/dreamyvibes/templates/wedding/ambari", "/templates/ambari"],
  ["/dreamyvibes/templates/wedding/blossom-palace", "/templates/blossom-palace"],
  ["/dreamyvibes/templates/wedding/dwarkadhish", "/templates/dwarkadhish"],
  ["/dreamyvibes/templates/wedding/emerald-jharokha", "/templates/emerald-jharokha"],
  ["/dreamyvibes/templates/wedding/gauri-shankar", "/templates/gauri-shankar"],
  ["/dreamyvibes/templates/wedding/ivory-pavilion", "/templates/ivory-pavilion"],
  ["/dreamyvibes/templates/wedding/mogra-jhula", "/templates/mogra-jhula"],
  ["/dreamyvibes/templates/wedding/moonlit-vows", "/templates/moonlit-vows"],
  ["/dreamyvibes/templates/wedding/neel-kamal", "/templates/neel-kamal"],
  ["/dreamyvibes/templates/wedding/padharo-sa", "/templates/padharo-sa"],
  ["/dreamyvibes/templates/wedding/resham-safar", "/templates/resham-safar"],
  ["/dreamyvibes/templates/wedding/shahi-dwaar", "/templates/shahi-dwaar"],
  ["/dreamyvibes/templates/wedding/srinivasa-kalyanam", "/templates/srinivasa-kalyanam"],
  ["/mangalweds/demo/beach", "/templates/beach"],
  ["/mangalweds/demo/bengali", "/templates/bengali"],
  ["/mangalweds/demo/blessings", "/templates/blessings"],
  ["/mangalweds/demo/deepak", "/templates/deepak"],
  ["/mangalweds/demo/grihapravesh", "/templates/grihapravesh"],
  ["/mangalweds/demo/kitaab", "/templates/kitaab"],
  ["/mangalweds/demo/madhuban", "/templates/madhuban"],
  ["/mangalweds/demo/minimal", "/templates/minimal"],
  ["/mangalweds/demo/pastel", "/templates/pastel"],
  ["/mangalweds/demo/pichwai", "/templates/pichwai"],
  ["/mangalweds/demo/rajmahal", "/templates/rajmahal"],
  ["/mangalweds/demo/ringbox", "/templates/ringbox"],
  ["/mangalweds/demo/rosegarden", "/templates/rosegarden"],
  ["/mangalweds/demo/royal", "/templates/royal"],
  ["/mangalweds/demo/safarnama", "/templates/safarnama"],
  ["/mangalweds/demo/shivshakti", "/templates/shivshakti"],
  ["/mangalweds/demo/storybook", "/templates/storybook"],
  ["/mangalweds/demo/temple", "/templates/temple"],
  ["/mangalweds/demo/vrindavan", "/templates/vrindavan"],
  ["/mangalweds/design/beach", "/templates/beach"],
  ["/mangalweds/design/bengali", "/templates/bengali"],
  ["/mangalweds/design/blessings", "/templates/blessings"],
  ["/mangalweds/design/deepak", "/templates/deepak"],
  ["/mangalweds/design/grihapravesh", "/templates/grihapravesh"],
  ["/mangalweds/design/kitaab", "/templates/kitaab"],
  ["/mangalweds/design/madhuban", "/templates/madhuban"],
  ["/mangalweds/design/minimal", "/templates/minimal"],
  ["/mangalweds/design/pastel", "/templates/pastel"],
  ["/mangalweds/design/pichwai", "/templates/pichwai"],
  ["/mangalweds/design/rajmahal", "/templates/rajmahal"],
  ["/mangalweds/design/ringbox", "/templates/ringbox"],
  ["/mangalweds/design/rosegarden", "/templates/rosegarden"],
  ["/mangalweds/design/royal", "/templates/royal"],
  ["/mangalweds/design/safarnama", "/templates/safarnama"],
  ["/mangalweds/design/shivshakti", "/templates/shivshakti"],
  ["/mangalweds/design/storybook", "/templates/storybook"],
  ["/mangalweds/design/temple", "/templates/temple"],
  ["/mangalweds/design/vrindavan", "/templates/vrindavan"],
  ["/shubhweds/demo/template-1", "/templates/grand-entrance"],
  ["/shubhweds/demo/template-1-guj", "/templates/grand-entrance-guj"],
  ["/shubhweds/demo/template-1-hin", "/templates/grand-entrance-hin"],
  ["/shubhweds/demo/template-2", "/templates/palace-story"],
  ["/shubhweds/demo/template-2-guj", "/templates/palace-story-guj"],
  ["/shubhweds/demo/template-2-hin", "/templates/palace-story-hin"],
  ["/shubhweds/demo/template-3", "/templates/golden-journey"],
  ["/shubhweds/demo/template-3-guj", "/templates/golden-journey-guj"],
  ["/shubhweds/demo/template-3-hin", "/templates/golden-journey-hin"],
  ["/shubhweds/demo/template-4", "/templates/fairytale-shaadi"],
  ["/shubhweds/demo/template-5", "/templates/anand-karaj"],
  ["/shubhweds/demo/template-6", "/templates/garden-doors"],
  ["/shubhweds/demo/template-7", "/templates/moonlight-mahal"],
].sort((a, b) => b[0].length - a[0].length);

const BRANDS = ["/mangalweds", "/shubhweds", "/dreamyvibes"];

function movedLocation(pathname) {
  for (const [from, to] of MOVED) {
    if (pathname === from || pathname.startsWith(`${from}/`)) {
      return to + pathname.slice(from.length);
    }
  }
  if (BRANDS.some((b) => pathname === b || pathname.startsWith(`${b}/`))) {
    return "/";
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const location = movedLocation(url.pathname);

    if (location !== null) {
      url.pathname = location;
      return Response.redirect(url, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
