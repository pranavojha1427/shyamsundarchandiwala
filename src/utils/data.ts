import site from '../data/site.json';
import storesData from '../data/stores.json';
import collections from '../data/collections.json';
import campaigns from '../data/campaigns.json';
import legal from '../data/legal.json';
import assetManifest from '../data/asset-manifest.json';

export interface LegalBlock {
  type: 'heading' | 'p' | 'list';
  text?: string;
  items?: string[];
}

export interface LegalPageData {
  slug: string;
  title: string;
  eyebrow: string;
  sourceUrl: string;
  seoDescription: string;
  blocks: LegalBlock[];
}

export interface StoreAboutBlock {
  type: 'h2' | 'h3' | 'h4' | 'p' | 'list';
  text?: string;
  items?: string[];
}

export interface StoreHourRow {
  day: string;
  hours: string;
}

export interface StoreFaqItem {
  question: string;
  answer: string;
}

export interface StoreGalleryItem {
  assetKey: string;
  title: string;
  href: string;
}

export interface StoreReviewItem {
  author: string;
  location: string;
  quote: string;
}

export interface Showroom {
  id: number;
  name: string;
  sourceHeading?: string;
  seoTitle?: string;
  seoDescription?: string;
  city: string;
  locality: string;
  state: string;
  slug: string;
  address: string;
  pincode: string | null;
  pincodeConfirmed: boolean;
  pincodeNote?: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  hours: string;
  hoursSchema: string;
  status: 'open' | 'confirm' | 'upcoming';
  statusConfirmed: boolean;
  statusNote?: string;
  photoAssetKey: string;
  qrAssetKey: string;
  bannerAssetKey: string;
  mapEmbedUrl: string;
  mapDirectUrl?: string;
  youtubeVideoId: string;
  operationHours: StoreHourRow[];
  aboutBlocks: StoreAboutBlock[];
  faqs: StoreFaqItem[];
  galleryItems: StoreGalleryItem[];
}

export interface ImageAsset {
  type: 'image';
  sourceFilename: string;
  sourceUrl: string;
  originalWidth: number;
  originalHeight: number;
  width: number;
  height: number;
  under1200Wide: boolean;
  croppedBottomStrip: boolean;
  fallbackSrc: string;
  webpSrcset: string;
  avifSrcset: string;
}

export const showrooms = storesData.showrooms as Showroom[];
export const upcomingShowrooms = storesData.upcoming;
export const storeReviewHighlights = (storesData.reviewHighlights || []) as StoreReviewItem[];
export { site, collections, campaigns, legal, assetManifest };

export function getAsset(key: string): ImageAsset {
  const entry = (assetManifest.assets as Record<string, ImageAsset>)[key];
  if (!entry) {
    throw new Error(`Missing asset in manifest: ${key}`);
  }
  return entry;
}

export function getLogo() {
  return (assetManifest.assets as Record<string, {
    darkPng: string;
    darkWebp: string;
    dark240Webp?: string;
    darkSrcset?: string;
    lightPng: string;
    lightWebp: string;
    light240Webp?: string;
    lightSrcset?: string;
    width: number;
    height: number;
  }>)['logo/ssc-logo-header'];
}

export function buildWhatsappUrl(message?: string, phoneDigits?: string): string {
  const clean = phoneDigits ? phoneDigits.replace(/\D/g, '') : site.contact.whatsappNumber;
  const digits = clean.length === 10 ? `91${clean}` : clean;
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildStoreMapUrl(store: Pick<Showroom, 'name' | 'address'>): string {
  const query = `Shyam Sundar Chandiwala, ${store.name}, ${store.address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildStorePhoneHref(phone: string): string {
  const clean = phone.replace(/\D/g, '');
  const full = clean.length === 10 ? `91${clean}` : clean;
  return `tel:+${full}`;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function resolveSiteUrl(
  rawPath: string,
  siteUrl?: URL | string,
  baseUrl = '/'
): string {
  if (/^https?:\/\//i.test(rawPath)) {
    return rawPath;
  }
  const origin = (siteUrl ? siteUrl.toString() : 'https://shyamsundarchandiwala.com').replace(/\/$/, '');
  const basePrefix = baseUrl.replace(/\/$/, '');
  const [pathPart, hashPart] = rawPath.split('#');
  const [pathnameRaw, queryPart] = pathPart.split('?');
  let cleanPath = pathnameRaw.startsWith('/') ? pathnameRaw : `/${pathnameRaw}`;
  if (basePrefix && !cleanPath.startsWith(`${basePrefix}/`) && cleanPath !== basePrefix) {
    cleanPath = cleanPath === '/' ? `${basePrefix}/` : `${basePrefix}${cleanPath}`;
  }
  const lastSeg = cleanPath.split('/').pop() || '';
  const hasExt = /\.[a-z0-9]{2,6}$/i.test(lastSeg);
  if (!hasExt && !cleanPath.endsWith('/')) {
    cleanPath += '/';
  }
  return `${origin}${cleanPath}${queryPart ? `?${queryPart}` : ''}${hashPart ? `#${hashPart}` : ''}`;
}

export function buildVideoObjectSchema(opts: {
  name: string;
  description: string;
  youtubeId: string;
  thumbnailUrl: string;
  siteUrl?: URL | string;
  baseUrl?: string;
}) {
  const publisherUrl = resolveSiteUrl('/', opts.siteUrl, opts.baseUrl);
  return {
    '@type': 'VideoObject',
    name: opts.name,
    description: opts.description,
    thumbnailUrl: [opts.thumbnailUrl, `https://i.ytimg.com/vi/${opts.youtubeId}/hqdefault.jpg`],
    uploadDate: '2026-01-15T00:00:00+05:30',
    embedUrl: `https://www.youtube-nocookie.com/embed/${opts.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${opts.youtubeId}`,
    publisher: {
      '@id': `${publisherUrl}#organization`,
    },
  };
}

export function getStateSummary() {
  const counts = new Map<string, number>();
  for (const s of showrooms) {
    counts.set(s.state, (counts.get(s.state) || 0) + 1);
  }
  const states = Array.from(counts.entries()).map(([state, count]) => ({ state, count }));
  return {
    totalShowrooms: showrooms.length,
    totalStates: states.length,
    states,
  };
}
