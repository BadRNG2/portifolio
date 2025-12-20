export const generatePagination = (currentPage: number, totalPages: number) => {
  // If the total number of pages is 7 or less,
  // display all pages without any ellipsis.
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  // If the current page is among the first 3 pages,
  // show the first 3, an ellipsis, and the last 2 pages.
  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages - 1, totalPages];
  }

  // If the current page is among the last 3 pages,
  // show the first 2, an ellipsis, and the last 3 pages.
  if (currentPage >= totalPages - 2) {
    return [1, 2, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  // If the current page is somewhere in the middle,
  // show the first page, an ellipsis, the current page and its neighbors,
  // another ellipsis, and the last page.
  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
};

export function getMediaType(url: string) {
  const lower = url.toLowerCase();
  if (/(youtube\.com|youtu\.be)/.test(lower)) return "youtube";
  if (/\.(mp4|webm|ogg|mov)(\?|$)/.test(lower)) return "video";
  if (/\.(png|jpe?g|gif|webp|avif|svg)(\?|$)/.test(lower)) return "image";
  return undefined;
}

export function toYouTubeEmbed(url: string) {
  // Handles both youtube.com/watch?v= and youtu.be/<id>
  const idMatch =
    url.match(/[?&]v=([^&]+)/)?.[1] || // standard watch
    url.match(/youtu\.be\/([^?&]+)/)?.[1] || // short share
    url.match(/youtube\.com\/shorts\/([^?&]+)/)?.[1]; // shorts
  return idMatch ? `https://www.youtube.com/embed/${idMatch}` : url;
}
