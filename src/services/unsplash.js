const BASE_URL = "https://api.unsplash.com"
const ACCESS_KEY = "n4QJO5gaiwhqKnTDtiKMrn8o_NOTFweNuVW6B4AqpUM"

export async function getPhotos() {
  const res = await fetch(`${BASE_URL}/photos?client_id=${ACCESS_KEY}`)
  return res.json()
}