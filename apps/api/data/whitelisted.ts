/**
 * Popular domains allowed for every account without ownership verification,
 * checked in memory to avoid a database lookup. Each entry also covers its
 * subdomains (`youtube.com` => `m.youtube.com`), so don't add domains hosting
 * user content on subdomains (e.g. `google.com` => `sites.google.com`, `blogspot.com`)
 * or other link shorteners. Rare ones can be whitelisted by admin in the database
 */
export const WHITELISTED_DOMAINS = new Set([
  // Social
  'facebook.com',
  'instagram.com',
  'threads.net',
  'threads.com',
  'twitter.com',
  'x.com',
  'linkedin.com',
  'pinterest.com',
  'reddit.com',
  'tiktok.com',
  'snapchat.com',
  'quora.com',
  'tumblr.com',

  // Video & music
  'youtube.com',
  'youtu.be',
  'vimeo.com',
  'twitch.tv',
  'spotify.com',
  'soundcloud.com',
  'netflix.com',
  'primevideo.com',
  'disneyplus.com',
  'imdb.com',
  'hotstar.com',

  // Messaging & community
  'whatsapp.com',
  'wa.me',
  'telegram.org',
  't.me',
  'discord.com',
  'discord.gg',
  'messenger.com',
  'line.me',
  'viber.com',

  // Google first-party apps
  'docs.google.com',
  'drive.google.com',
  'maps.google.com',
  // Google Maps share links, only redirect to Google Maps (not all of goo.gl)
  'maps.app.goo.gl',
  'play.google.com',
  'chromewebstore.google.com',
  'meet.google.com',
  'calendar.google.com',

  // Apple, Microsoft & Amazon
  'apple.com',
  'microsoft.com',
  'amazon.com',
  'amazon.ca',
  'amazon.co.jp',
  'amazon.co.uk',
  'amazon.com.au',
  'amazon.com.br',
  'amazon.com.mx',
  'amazon.de',
  'amazon.es',
  'amazon.fr',
  'amazon.in',
  'amazon.it',

  // Developer & knowledge
  'github.com',
  'stackoverflow.com',
  'wikipedia.org',
  'wikimedia.org',
  'britannica.com',
  'merriam-webster.com',
  'arxiv.org',
  'nature.com',
  'ted.com',
  'chatgpt.com',
  'openai.com',
  'anthropic.com',
  'claude.ai',
  'duolingo.com',

  // Software reviews
  'capterra.com',
  'g2.com',
  'trustpilot.com',

  // Apps & games
  'mozilla.org',
  'ubuntu.com',
  'brave.com',
  'opera.com',
  'grammarly.com',
  'capcut.com',
  'roblox.com',
  'epicgames.com',

  // News & sports
  'bbc.com',
  'bbc.co.uk',
  'cnn.com',
  'nytimes.com',
  'theguardian.com',
  'reuters.com',
  'apnews.com',
  'bloomberg.com',
  'wsj.com',
  'washingtonpost.com',
  'ft.com',
  'cnbc.com',
  'npr.org',
  'espn.com',
  'cricbuzz.com',
  'msn.com',
  'globo.com',

  // Shopping & travel
  'ebay.com',
  'walmart.com',
  'target.com',
  'bestbuy.com',
  'flipkart.com',
  'blinkit.com',
  'swiggy.com',
  'mercadolibre.com',
  'mercadolibre.com.mx',
  'mercadolivre.com.br',
  'shopee.co.id',
  'shopee.com.br',
  'shopee.ph',
  'lazada.com.ph',
  'rakuten.co.jp',
  'ikea.com',
  'booking.com',
  'airbnb.com',
  'tripadvisor.com',

  // Meetings & events
  'zoom.us',
  'calendly.com',
  'dayschedule.com',
  'cal.com',
  'eventbrite.com',
  'meetup.com',
]);
