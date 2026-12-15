import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Returns a normalized path without locale prefix,
 * and a helper to rebuild localized paths.
 */
export function useLocalizedPath() {
	const locale = useLocale();
	const basePath = usePathname();

	/**
	 * Given a target locale, returns a proper localized path
	 * (e.g. "/about" -> "/en/about", or "/about" for the default locale)
	 */
	const getLocalizedPath = (targetLocale: string) => {
		if (targetLocale === routing.defaultLocale) return basePath;
		// La home en ingles es /en, no /en/: esa barra final es un redirect mas.
		return basePath === "/" ? `/${targetLocale}` : `/${targetLocale}${basePath}`;
	};

	return { locale, basePath, getLocalizedPath };
}
