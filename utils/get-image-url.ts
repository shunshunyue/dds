
export const getImageUrl = (src: string, type: "bn" | "sbt" | 'eqms' = "bn") => {
  let host:any
  switch (type) {
    case 'bn':
      host = process.env.NEXT_PUBLIC_BN_NEXT_SERVER_SITE
      break;
    case 'eqms':
      host = process.env.NEXT_PUBLIC_EQMS_NEXT_SERVER_SITE
    default:
      host = process.env.NEXT_PUBLIC_FLORA_NEXT_SERVER_SITE
      break;
  }
  
  if (src[0] != "/") {
    src = "/" + src
  }
  return host + src
}