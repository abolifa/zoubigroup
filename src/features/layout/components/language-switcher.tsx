import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { languages } from "../../../i18n";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const activeLanguage =
    languages.find(({ code }) => code === i18n.resolvedLanguage) ??
    languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t("language")}: ${activeLanguage.label}`}
        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-[#f3eee6] transition-colors hover:text-[#caaa82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#caaa82]"
      >
        <span aria-hidden="true" className="text-base leading-none">
          {activeLanguage.flag}
        </span>
        <span aria-hidden="true" className="leading-none">
          {activeLanguage.shortLabel}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-40 border-[#caaa82]/25 bg-[#1d1e1b] text-[#f3eee6]"
      >
        <DropdownMenuRadioGroup
          value={activeLanguage.code}
          onValueChange={(code) => void i18n.changeLanguage(code)}
        >
          {languages.map(({ code, label, flag }) => (
            <DropdownMenuRadioItem
              key={code}
              value={code}
              className="cursor-pointer focus:bg-[#caaa82]/15 focus:text-[#f3eee6]"
            >
              <span aria-hidden="true" className="text-base leading-none">
                {flag}
              </span>
              <span lang={code} dir="auto">
                {label}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
