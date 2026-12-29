export function downloadFile(
  name: string,
  text: string,
  mime: 'text/html' | 'text/plain' | 'application/json' | 'image/svg+xml',
) {
  const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
