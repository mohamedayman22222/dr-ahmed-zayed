export function whatsappUrl(message) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}
