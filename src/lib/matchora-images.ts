export function isMatchoraSofaImage(image: string) {
  return (
    image.startsWith("/products/product_6") ||
    image.startsWith("/products/matchora/sofas/sofa-")
  );
}

export function isMatchoraWardrobeImage(image: string) {
  return image === "/products/product_1.png";
}

export function isMatchoraCotsetImage(image: string) {
  return image.startsWith("/products/matchora/cotsets/cotset-");
}

export function isMatchoraDressingTableImage(image: string) {
  return image.startsWith("/products/matchora/dressing table/");
}

export function isMatchoraShoeRackImage(image: string) {
  return image.startsWith("/products/matchora/shoe rack/");
}

export function isMatchoraTvImage(image: string) {
  return image.startsWith("/products/matchora/tv/");
}

export function isMatchoraStyledImage(image: string) {
  return isMatchoraWardrobeImage(image) || isMatchoraSofaImage(image);
}
