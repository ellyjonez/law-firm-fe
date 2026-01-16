export function formatDate(input: string): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function absoluteUrl(input: string) {
  return `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${input}`
}

export function baseUrl(input: string) {
  return `${process.env.NEXT_PUBLIC_BASE_URL}${input}`
}

export function truncateText(input: string, length: number): string {
  const text = input.replace(/<\/?[^>]+(>|$)/g, "");

  if (text.length <= length) {
    return input;
  }

  const truncatedText = text.substr(0, length);
  const lastPeriodIndex = truncatedText.lastIndexOf('.');

  return lastPeriodIndex === -1
    ? truncatedText + "..."
    : truncatedText.substr(0, lastPeriodIndex + 1);
}





