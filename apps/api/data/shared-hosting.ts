/**
 * Platforms where anyone can host content on a subdomain, that are missing
 * from the private section of the Public Suffix List. The listed ones
 * (`github.io`, `s3.amazonaws.com`, `netlify.app`) are detected by tldts, so
 * they don't need to be here. Each entry also covers its subdomains
 */
export const SHARED_HOSTING_DOMAINS = new Set([
  // Cloud providers
  'google.com',
  'amazonaws.com',
  'sharepoint.com',
  'aliyuncs.com',
  'myqcloud.com',
  'oraclecloud.com',
  'backblazeb2.com',
  'wasabisys.com',
  'edgeone.app',
  'kinsta.cloud',
  'wpengine.com',

  // Website builders & free hosting
  'wordpress.com',
  'weebly.com',
  'glitch.me',
  'godaddysites.com',
  'strikingly.com',
  'mystrikingly.com',
  'canva.site',
  'webnode.page',
  'jimdosite.com',
  'site123.me',
  '000webhostapp.com',
  'infinityfreeapp.com',
  'hostingersite.com',
  'webador.com',
  'zohosites.com',
  'tilda.ws',
  'super.site',
  'softr.app',
  'neocities.org',

  // Blogs, landing pages & help centers
  'tumblr.com',
  'medium.com',
  'substack.com',
  'ghost.io',
  'hs-sites.com',
  'hubspotpagebuilder.com',
  'clickfunnels.com',
  'unbouncepages.com',
  'instapage.com',
  'mailchimpsites.com',
  'teachable.com',
  'typeform.com',
  'zendesk.com',
]);

/**
 * Private suffixes that sell real domain names (`acme.uk.com`), whose owners
 * have their own mailboxes. They are not hosting platforms
 */
export const REGISTRY_SUFFIXES = new Set([
  'ae.org',
  'br.com',
  'cn.com',
  'co.com',
  'com.de',
  'com.se',
  'de.com',
  'eu.com',
  'gb.net',
  'hu.net',
  'in.net',
  'jp.net',
  'jpn.com',
  'mex.com',
  'ru.com',
  'sa.com',
  'se.net',
  'uk.com',
  'uk.net',
  'us.com',
  'us.org',
  'za.bz',
  'za.com',
]);
