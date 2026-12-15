import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** Los cables vivieron en /cables/<codigo> del 2/9 al 4/10, cuando pasaron a
 *  /accesorios con slugs legibles. */
const OLD_CABLE_SLUGS: Record<string, string> = {
  "bs-chc003": "cable-tipo-2-7kw",
  "bs-chc004": "cable-tipo-2-22kw",
  "bs-chc003-s": "cable-tipo-2-espiral-7kw",
};

/** Cada redirect viejo, para las dos versiones: sin prefijo (es) y /en. */
function inBothLocales(source: string, destination: string) {
  return [
    { source, destination, permanent: true },
    { source: `/en${source}`, destination: `/en${destination}`, permanent: true },
  ];
}

const nextConfig: NextConfig = {
  // Metadata bloqueante para todos: si una ruta vuelve a ser dinamica, el
  // title y la canonical igual salen en el <head>. Google solo acepta la
  // canonical ahi; en el <body> la ignoraba ("Canonica declarada: ninguna").
  htmlLimitedBots: /.*/,

  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },

  // Permanentes (308). Corren antes que el middleware de next-intl, que para
  // /es/* responde 307: temporal, y Google seguia rastreando las URLs viejas.
  async redirects() {
    return [
      // Hasta el 13/7 el espanol vivia en /es/*; desde ahi va sin prefijo.
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/:path*", permanent: true },

      ...inBothLocales("/cables", "/accesorios"),
      ...Object.entries(OLD_CABLE_SLUGS).flatMap(([oldSlug, slug]) =>
        inBothLocales(`/cables/${oldSlug}`, `/accesorios/${slug}`),
      ),

      // Rutas de prueba del hero, publicadas del 4/10 al 9/10.
      ...inBothLocales("/cargadores/:model/version-anterior", "/cargadores/:model"),
      ...inBothLocales("/cargadores/:model/hero-carousel", "/cargadores/:model"),
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
