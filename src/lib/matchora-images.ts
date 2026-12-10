export function isMatchoraSofaImage(image: string) {
  return (
    image.startsWith("/products/product_6") ||
    image.startsWith("/products/matchora/sofas/sofa-")
  );
}

export function isMatchoraWardrobeImage(image: string) {
  return image === "/products/product_1.png";
}

export function isMatchoraStyledImage(image: string) {
  return isMatchoraWardrobeImage(image) || isMatchoraSofaImage(image);
}
