// The résumé bundled with the site, used until a Drive link is set.
export const LOCAL_RESUME = '/Abheesh_Kumaran_Resume.pdf';
export const RESUME_FILENAME = 'Abheesh_Kumaran_Resume.pdf';

/** Pulls the file id out of the usual Google Drive link formats. */
export function parseDriveId(link) {
  if (!link) return null;
  const s = String(link).trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([\w-]{10,})/,
    /drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]{10,})/,
    /docs\.google\.com\/\w+\/d\/([\w-]{10,})/,
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return null;
}

/** URLs to preview and download the résumé. */
export function resumeLinks(driveId) {
  if (!driveId) {
    return { preview: LOCAL_RESUME, download: LOCAL_RESUME, source: 'local' };
  }
  return {
    preview: `https://drive.google.com/file/d/${driveId}/preview`,
    download: `https://drive.google.com/uc?export=download&id=${driveId}`,
    source: 'drive',
  };
}
