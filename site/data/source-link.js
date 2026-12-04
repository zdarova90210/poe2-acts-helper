export function sourceUrl(page, phrase) {
  return `${page}#:~:text=${encodeURIComponent(phrase).replaceAll('-', '%2D')}`;
}

export function source(label, page, phrase) {
  return [label, sourceUrl(page, phrase)];
}
