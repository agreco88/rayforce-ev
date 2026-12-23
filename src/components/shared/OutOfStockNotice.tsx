import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** El aviso de ventas pausadas, arriba del botón de compra de cargadores y
 *  columna. Se va junto con la pausa, cuando vuelva el stock. */
export function OutOfStockNotice({ className }: { className?: string }) {
  const t = useTranslations("Common.OutOfStock");

  return (
    <p
      role="status"
      className={cn(
        "rounded-xl border border-amber-400/30 bg-amber-400/10 px-5 py-4 text-left text-sm leading-relaxed text-amber-100 sm:text-sm md:text-sm",
        className,
      )}
    >
      {t("notice")}
    </p>
  );
}
