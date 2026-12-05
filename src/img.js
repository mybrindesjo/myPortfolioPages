// Bygger sökvägen till en bild i public/img, t.ex. img('Me/my.jpeg')
export const img = (path) => `${import.meta.env.BASE_URL}img/${path}`
