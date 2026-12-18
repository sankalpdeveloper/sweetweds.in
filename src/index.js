// Old brand-site URLs, mapped to where each template lives now.
const MOVED = [
  ["/dreamyvibes/templates/baby_shower/cloud-cradle", "/templates/dreamyvibes/cloud-cradle"],
  ["/dreamyvibes/templates/engagement/ring-box", "/templates/dreamyvibes/ring-box"],
  ["/dreamyvibes/templates/engagement/vintage-garden", "/templates/dreamyvibes/vintage-garden"],
  ["/dreamyvibes/templates/home_warming/template-1", "/templates/dreamyvibes/house-warming"],
  ["/dreamyvibes/templates/wedding/ambari", "/templates/dreamyvibes/ambari"],
  ["/dreamyvibes/templates/wedding/blossom-palace", "/templates/dreamyvibes/blossom-palace"],
  ["/dreamyvibes/templates/wedding/dwarkadhish", "/templates/dreamyvibes/dwarkadhish"],
  ["/dreamyvibes/templates/wedding/emerald-jharokha", "/templates/dreamyvibes/emerald-jharokha"],
  ["/dreamyvibes/templates/wedding/gauri-shankar", "/templates/dreamyvibes/gauri-shankar"],
  ["/dreamyvibes/templates/wedding/ivory-pavilion", "/templates/dreamyvibes/ivory-pavilion"],
  ["/dreamyvibes/templates/wedding/mogra-jhula", "/templates/dreamyvibes/mogra-jhula"],
  ["/dreamyvibes/templates/wedding/moonlit-vows", "/templates/dreamyvibes/moonlit-vows"],
  ["/dreamyvibes/templates/wedding/neel-kamal", "/templates/dreamyvibes/neel-kamal"],
  ["/dreamyvibes/templates/wedding/padharo-sa", "/templates/dreamyvibes/padharo-sa"],
  ["/dreamyvibes/templates/wedding/resham-safar", "/templates/dreamyvibes/resham-safar"],
  ["/dreamyvibes/templates/wedding/shahi-dwaar", "/templates/dreamyvibes/shahi-dwaar"],
  ["/dreamyvibes/templates/wedding/srinivasa-kalyanam", "/templates/dreamyvibes/srinivasa-kalyanam"],
  ["/mangalweds/demo/beach", "/templates/mangalweds/beach"],
  ["/mangalweds/demo/bengali", "/templates/mangalweds/bengali"],
  ["/mangalweds/demo/blessings", "/templates/mangalweds/blessings"],
  ["/mangalweds/demo/deepak", "/templates/mangalweds/deepak"],
  ["/mangalweds/demo/grihapravesh", "/templates/mangalweds/grihapravesh"],
  ["/mangalweds/demo/kitaab", "/templates/mangalweds/kitaab"],
  ["/mangalweds/demo/madhuban", "/templates/mangalweds/madhuban"],
  ["/mangalweds/demo/minimal", "/templates/mangalweds/minimal"],
  ["/mangalweds/demo/pastel", "/templates/mangalweds/pastel"],
  ["/mangalweds/demo/pichwai", "/templates/mangalweds/pichwai"],
  ["/mangalweds/demo/rajmahal", "/templates/mangalweds/rajmahal"],
  ["/mangalweds/demo/ringbox", "/templates/mangalweds/ringbox"],
  ["/mangalweds/demo/rosegarden", "/templates/mangalweds/rosegarden"],
  ["/mangalweds/demo/royal", "/templates/mangalweds/royal"],
  ["/mangalweds/demo/safarnama", "/templates/mangalweds/safarnama"],
  ["/mangalweds/demo/shivshakti", "/templates/mangalweds/shivshakti"],
  ["/mangalweds/demo/storybook", "/templates/mangalweds/storybook"],
  ["/mangalweds/demo/temple", "/templates/mangalweds/temple"],
  ["/mangalweds/demo/vrindavan", "/templates/mangalweds/vrindavan"],
  ["/mangalweds/design/beach", "/templates/mangalweds/beach"],
  ["/mangalweds/design/bengali", "/templates/mangalweds/bengali"],
  ["/mangalweds/design/blessings", "/templates/mangalweds/blessings"],
  ["/mangalweds/design/deepak", "/templates/mangalweds/deepak"],
  ["/mangalweds/design/grihapravesh", "/templates/mangalweds/grihapravesh"],
  ["/mangalweds/design/kitaab", "/templates/mangalweds/kitaab"],
  ["/mangalweds/design/madhuban", "/templates/mangalweds/madhuban"],
  ["/mangalweds/design/minimal", "/templates/mangalweds/minimal"],
  ["/mangalweds/design/pastel", "/templates/mangalweds/pastel"],
  ["/mangalweds/design/pichwai", "/templates/mangalweds/pichwai"],
  ["/mangalweds/design/rajmahal", "/templates/mangalweds/rajmahal"],
  ["/mangalweds/design/ringbox", "/templates/mangalweds/ringbox"],
  ["/mangalweds/design/rosegarden", "/templates/mangalweds/rosegarden"],
  ["/mangalweds/design/royal", "/templates/mangalweds/royal"],
  ["/mangalweds/design/safarnama", "/templates/mangalweds/safarnama"],
  ["/mangalweds/design/shivshakti", "/templates/mangalweds/shivshakti"],
  ["/mangalweds/design/storybook", "/templates/mangalweds/storybook"],
  ["/mangalweds/design/temple", "/templates/mangalweds/temple"],
  ["/mangalweds/design/vrindavan", "/templates/mangalweds/vrindavan"],
  ["/shubhweds/demo/template-1", "/templates/shubhweds/grand-entrance"],
  ["/shubhweds/demo/template-1-guj", "/templates/shubhweds/grand-entrance-guj"],
  ["/shubhweds/demo/template-1-hin", "/templates/shubhweds/grand-entrance-hin"],
  ["/shubhweds/demo/template-2", "/templates/shubhweds/palace-story"],
  ["/shubhweds/demo/template-2-guj", "/templates/shubhweds/palace-story-guj"],
  ["/shubhweds/demo/template-2-hin", "/templates/shubhweds/palace-story-hin"],
  ["/shubhweds/demo/template-3", "/templates/shubhweds/golden-journey"],
  ["/shubhweds/demo/template-3-guj", "/templates/shubhweds/golden-journey-guj"],
  ["/shubhweds/demo/template-3-hin", "/templates/shubhweds/golden-journey-hin"],
  ["/shubhweds/demo/template-4", "/templates/shubhweds/fairytale-shaadi"],
  ["/shubhweds/demo/template-5", "/templates/shubhweds/anand-karaj"],
  ["/shubhweds/demo/template-6", "/templates/shubhweds/garden-doors"],
  ["/shubhweds/demo/template-7", "/templates/shubhweds/moonlight-mahal"],
  // /templates/<name> before templates were grouped by site (/templates/<site>/<name>)
  ["/templates/ambari", "/templates/dreamyvibes/ambari"],
  ["/templates/anand-karaj", "/templates/shubhweds/anand-karaj"],
  ["/templates/beach", "/templates/mangalweds/beach"],
  ["/templates/bengali", "/templates/mangalweds/bengali"],
  ["/templates/blessings", "/templates/mangalweds/blessings"],
  ["/templates/blossom-palace", "/templates/dreamyvibes/blossom-palace"],
  ["/templates/cloud-cradle", "/templates/dreamyvibes/cloud-cradle"],
  ["/templates/deepak", "/templates/mangalweds/deepak"],
  ["/templates/dwarkadhish", "/templates/dreamyvibes/dwarkadhish"],
  ["/templates/emerald-jharokha", "/templates/dreamyvibes/emerald-jharokha"],
  ["/templates/fairytale-shaadi", "/templates/shubhweds/fairytale-shaadi"],
  ["/templates/garden-doors", "/templates/shubhweds/garden-doors"],
  ["/templates/gauri-shankar", "/templates/dreamyvibes/gauri-shankar"],
  ["/templates/golden-journey", "/templates/shubhweds/golden-journey"],
  ["/templates/golden-journey-guj", "/templates/shubhweds/golden-journey-guj"],
  ["/templates/golden-journey-hin", "/templates/shubhweds/golden-journey-hin"],
  ["/templates/grand-entrance", "/templates/shubhweds/grand-entrance"],
  ["/templates/grand-entrance-guj", "/templates/shubhweds/grand-entrance-guj"],
  ["/templates/grand-entrance-hin", "/templates/shubhweds/grand-entrance-hin"],
  ["/templates/grihapravesh", "/templates/mangalweds/grihapravesh"],
  ["/templates/house-warming", "/templates/dreamyvibes/house-warming"],
  ["/templates/ivory-pavilion", "/templates/dreamyvibes/ivory-pavilion"],
  ["/templates/kitaab", "/templates/mangalweds/kitaab"],
  ["/templates/madhuban", "/templates/mangalweds/madhuban"],
  ["/templates/minimal", "/templates/mangalweds/minimal"],
  ["/templates/mogra-jhula", "/templates/dreamyvibes/mogra-jhula"],
  ["/templates/moonlight-mahal", "/templates/shubhweds/moonlight-mahal"],
  ["/templates/moonlit-vows", "/templates/dreamyvibes/moonlit-vows"],
  ["/templates/neel-kamal", "/templates/dreamyvibes/neel-kamal"],
  ["/templates/padharo-sa", "/templates/dreamyvibes/padharo-sa"],
  ["/templates/palace-story", "/templates/shubhweds/palace-story"],
  ["/templates/palace-story-guj", "/templates/shubhweds/palace-story-guj"],
  ["/templates/palace-story-hin", "/templates/shubhweds/palace-story-hin"],
  ["/templates/pastel", "/templates/mangalweds/pastel"],
  ["/templates/pichwai", "/templates/mangalweds/pichwai"],
  ["/templates/rajmahal", "/templates/mangalweds/rajmahal"],
  ["/templates/resham-safar", "/templates/dreamyvibes/resham-safar"],
  ["/templates/ring-box", "/templates/dreamyvibes/ring-box"],
  ["/templates/ringbox", "/templates/mangalweds/ringbox"],
  ["/templates/rosegarden", "/templates/mangalweds/rosegarden"],
  ["/templates/royal", "/templates/mangalweds/royal"],
  ["/templates/safarnama", "/templates/mangalweds/safarnama"],
  ["/templates/shahi-dwaar", "/templates/dreamyvibes/shahi-dwaar"],
  ["/templates/shivshakti", "/templates/mangalweds/shivshakti"],
  ["/templates/srinivasa-kalyanam", "/templates/dreamyvibes/srinivasa-kalyanam"],
  ["/templates/storybook", "/templates/mangalweds/storybook"],
  ["/templates/temple", "/templates/mangalweds/temple"],
  ["/templates/vintage-garden", "/templates/dreamyvibes/vintage-garden"],
  ["/templates/vrindavan", "/templates/mangalweds/vrindavan"],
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
