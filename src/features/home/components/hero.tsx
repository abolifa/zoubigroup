import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useTranslation } from "react-i18next";
import { chapters, duration, scrollHeight } from "./hero-timeline";
import mark from "@/assets/meta/wordmark.svg";

const Scene = lazy(() => import("./scene"));

function Poster() {
  return (
    <img
      src={mark}
      alt=""
      className="absolute inset-x-0 top-[23%] mx-auto w-[95%] -translate-y-1/2 drop-shadow-2xl md:top-1/2 md:inset-e-0 md:inset-s-auto md:w-[53%]"
    />
  );
}

class CanvasBoundary extends Component<{
  children: ReactNode;
  failed: () => void;
}> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  componentDidCatch() {
    this.props.failed();
  }
  render() {
    return this.state.error ? <Poster /> : this.props.children;
  }
}

export function Hero() {
  const { t, i18n } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [broken, setBroken] = useState(false);
  const failed = useCallback(() => setBroken(true), []);
  const still = reduced || broken;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80px", "end end"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, duration]);
  const intro = useTransform(progress, [0.14, 0.36], [1, 0]);

  const title =
    "text-[clamp(2.6rem,11vw,4rem)] leading-[1.04] font-semibold md:text-[clamp(2.8rem,6vw,6rem)] ltr:tracking-[-.05em] rtl:leading-[1.3]";
  const eyebrow =
    "mb-4 flex items-center gap-3 text-sm font-bold text-[#edc691] uppercase ltr:tracking-[.15em] before:h-px before:w-9 before:bg-current";
  const copy = "mt-5 max-w-md leading-relaxed text-[#e5ded3] md:text-lg";

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-mt-22"
      style={{ minHeight: still ? undefined : scrollHeight }}
    >
      <div className="sticky top-20 isolate grid min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-[radial-gradient(ellipse_at_center,#40392f,#141513_73%)] md:items-center">
        <div aria-hidden className="absolute inset-0">
          {still ? (
            <Poster />
          ) : (
            <CanvasBoundary failed={failed}>
              <Suspense fallback={null}>
                <Scene
                  progress={progress}
                  rtl={i18n.dir() === "rtl"}
                  failed={failed}
                />
              </Suspense>
            </CanvasBoundary>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#141513_48%,transparent_65%)] md:bg-[linear-gradient(90deg,#141513_12%,#141513d9_34%,transparent_56%)] md:rtl:rotate-180" />
        <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-6 pt-[42svh] pb-9 sm:px-8 md:py-12">
          <div className="relative grid md:w-[44%]">
            <motion.div
              className="col-start-1 row-start-1"
              style={{ opacity: still ? 1 : intro }}
            >
              <p className={eyebrow}>{t("hero.location")}</p>
              <h1 className={title}>{t("hero.title")}</h1>
              <p className={copy}>{t("hero.description")}</p>
            </motion.div>
            {!still &&
              chapters.map((chapter, index) => (
                <ChapterCopy
                  key={chapter.id}
                  index={index}
                  progress={progress}
                  title={title}
                  eyebrow={eyebrow}
                  copy={copy}
                />
              ))}
          </div>
          <a
            href="#companies"
            className="pointer-events-auto mt-7 inline-flex min-h-13 items-center gap-7 rounded-full bg-[#dfbd95] px-6 font-bold text-[#211a13] hover:bg-[#efd4b6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {t("nav.companies")}{" "}
            <span aria-hidden className="text-xl">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ChapterCopy({
  index,
  progress,
  title,
  eyebrow,
  copy,
}: {
  index: number;
  progress: MotionValue<number>;
  title: string;
  eyebrow: string;
  copy: string;
}) {
  const { t } = useTranslation();
  const chapter = chapters[index];
  const next = chapters[index + 1];
  const opacity = useTransform(
    progress,
    next
      ? [...chapter.fadeIn, next.enter, next.fadeIn[0]]
      : [...chapter.fadeIn],
    next ? [0, 1, 1, 0] : [0, 1],
  );
  return (
    <motion.div
      className={
        index === 0
          ? "col-start-1 row-start-1 self-center"
          : "absolute inset-x-0 top-1/2 -translate-y-1/2"
      }
      style={{ opacity }}
    >
      <p className={eyebrow}>{t(`${chapter.id}.sector`)}</p>
      <h2
        className={
          index === 0
            ? title
            : "text-[clamp(2rem,8vw,3rem)] leading-tight font-semibold md:text-[clamp(2rem,4.3vw,4.5rem)] ltr:tracking-[-.04em] rtl:leading-[1.3]"
        }
      >
        {t(`${chapter.id}.name`)}
      </h2>
      <p className={copy}>{t(`${chapter.id}.description`)}</p>
    </motion.div>
  );
}
