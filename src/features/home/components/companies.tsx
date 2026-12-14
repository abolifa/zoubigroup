import { useTranslation } from "react-i18next";
import { chapters } from "./hero-timeline";

export function Companies() {
  const { t } = useTranslation();
  return (
    <section
      id="companies"
      tabIndex={-1}
      className="mx-auto min-h-[calc(100svh-5.5rem)] max-w-7xl scroll-mt-22 px-6 py-16 sm:px-8"
    >
      <h2 className="mb-10 text-4xl font-semibold md:text-6xl">
        {t("nav.companies")}
      </h2>
      {chapters.map(({ id }) => (
        <article
          key={id}
          id={id}
          className="grid scroll-mt-22 gap-4 border-t border-white/15 py-9 md:grid-cols-2"
        >
          <div>
            <p className="text-[#edc691]">{t(`${id}.sector`)}</p>
            <h3 className="mt-3 text-3xl font-semibold">{t(`${id}.name`)}</h3>
          </div>
          <p className="max-w-md self-center text-lg leading-relaxed text-[#e5ded3]">
            {t(`${id}.description`)}
          </p>
        </article>
      ))}
    </section>
  );
}
