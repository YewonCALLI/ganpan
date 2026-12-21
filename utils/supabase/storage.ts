export default function getImageUrl(path:string) {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${process.env.NEXT_PUBLIC_STORAGE_BUCKET}/${path}`;
}

// Keep each migrated object's original bucket and path.
export function resolveStorageUrl(url: string | null) {
  const legacy = "https://fyfwoudlgudicrcftarx.supabase.co/storage/v1/object/public/";
  if (!url || !url.startsWith(legacy)) return url;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${url.slice(legacy.length)}`;
}
