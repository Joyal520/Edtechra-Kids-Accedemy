import { getDownloadURL, ref } from 'firebase/storage';
import { isFirebaseConfigured, storage } from './config';

/**
 * Resolves an illustration URL from Firebase Storage if configured and available,
 * otherwise returns the local optimized static asset path.
 * Note: Firebase Storage buckets may require the Blaze plan on newer projects;
 * local static assets in /assets/ ensure fast, reliable Spark-plan delivery.
 */
export async function resolveAssetUrl(
  storagePath: string | undefined,
  localFallbackUrl: string
): Promise<string> {
  if (!isFirebaseConfigured || !storage || !storagePath) {
    return localFallbackUrl;
  }

  try {
    const assetRef = ref(storage, storagePath);
    return await getDownloadURL(assetRef);
  } catch {
    return localFallbackUrl;
  }
}
