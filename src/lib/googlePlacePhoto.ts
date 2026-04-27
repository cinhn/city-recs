import type { Recommendation } from "../app/data/recommendations";
import placePhotoRefById from "../app/data/placePhotoRefs.json";

/**
 * Google Place Photos (Legacy): browser loads this image URL; requires API key
 * in the query string. Restrict your key in Google Cloud (HTTP referrers).
 * @see https://developers.google.com/maps/documentation/places/web-service/legacy/photos
 */
export function getGoogleMapsApiKey(): string {
  if (typeof import.meta === "undefined") return "";
  return import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
}

export function buildPlacePhotoUrl(photoReference: string, maxWidth = 800): string | null {
  const key = getGoogleMapsApiKey();
  if (!key || !photoReference) return null;
  const params = new URLSearchParams({
    maxwidth: String(maxWidth),
    photo_reference: photoReference,
    key,
  });
  return `https://maps.googleapis.com/maps/api/place/photo?${params.toString()}`;
}

export function getPlacePhotoRefForRec(rec: Recommendation): string | undefined {
  if (rec.placePhotoRef) return rec.placePhotoRef;
  return (placePhotoRefById as Record<string, string>)[rec.id];
}

function picsumForRec(rec: Recommendation): string {
  return `https://picsum.photos/seed/${encodeURIComponent(rec.id)}/280/224`;
}

export function getRecommendationThumbnailUrl(rec: Recommendation): string {
  if (rec.image) return rec.image;
  const ref = getPlacePhotoRefForRec(rec);
  if (ref) {
    const url = buildPlacePhotoUrl(ref);
    if (url) return url;
  }
  return picsumForRec(rec);
}

export function isGooglePlaceThumbnail(rec: Recommendation): boolean {
  if (rec.image) return false;
  const ref = getPlacePhotoRefForRec(rec);
  return Boolean(ref && getGoogleMapsApiKey() && buildPlacePhotoUrl(ref));
}
