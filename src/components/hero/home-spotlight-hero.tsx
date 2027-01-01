"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getStaggerDelay } from "@/lib/design/motion";
import type { Car } from "@/lib/types/car";
import { formatPrice } from "@/lib/utils/format-price";
import { HeroShell, getHeroEnterStyle } from "./hero-primitives";

type HomeSpotlightHeroProps = {
  cars: Car[];
};

function formatMileage(mileage: number) {
  return mileage.toLocaleString("en-US");
}

export function HomeSpotlightHero({ cars }: HomeSpotlightHeroProps) {
  const activeCar = cars[0];
  const supportingCars = cars.slice(1, 4);
  const heroVideoMp4Src =
    process.env.NEXT_PUBLIC_HERO_VIDEO_MP4_URL?.trim() ||
    "/videos/hero-drive-720.mp4";
  const heroVideoWebmSrc = process.env.NEXT_PUBLIC_HERO_VIDEO_WEBM_URL;
  const [canLoadVideo, setCanLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoFailed, setHasVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const playHeroVideo = useCallback(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      video.load();
      return;
    }

    video.muted = true;
    video.playsInline = true;
    video
      .play()
      .then(() => setIsVideoReady(true))
      .catch(() => {
        if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
          setIsVideoReady(false);
        }
      });
  }, []);

  // The still image is enough on phones, on data-saver connections, and for reduced motion.
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const isWideScreen = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setCanLoadVideo(isWideScreen && !prefersReducedMotion && !connection?.saveData);
  }, []);

  useEffect(() => {
    if (!canLoadVideo) {
      return undefined;
    }

    const retryTimer = window.setTimeout(playHeroVideo, 420);

    playHeroVideo();

    function handleVisibilityChange() {
      if (!document.hidden) {
        playHeroVideo();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(retryTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [canLoadVideo, heroVideoMp4Src, playHeroVideo]);

  if (!activeCar) {
    return null;
  }

  const heroMetrics = [
    {
      label: "السعر",
      value: (
        <span dir="ltr" className="inline-block">
          {formatPrice(activeCar.price)}
        </span>
      ),
    },
    {
      label: "الموديل",
      value: (
        <span dir="ltr" className="inline-block">
          {activeCar.year}
        </span>
      ),
    },
    {
      label: "الممشى",
      value: (
        <span dir="ltr" className="inline-block">
          {formatMileage(activeCar.mileage)} كم
        </span>
      ),
    },
  ];

  return (
    <HeroShell
      className="bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.18),_transparent_20rem),linear-gradient(135deg,_#0B1220_0%,_#101A2E_46%,_#16223B_100%)] pb-8 pt-4 md:pb-10 md:pt-6"
      id="spotlight"
      innerClassName="relative"
    >
      <div className="relative">
        <div className="pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-[3.4rem] bg-[radial-gradient(circle_at_76%_18%,_rgba(220,38,38,0.34),_transparent_24rem),radial-gradient(circle_at_16%_82%,_rgba(255,255,255,0.12),_transparent_18rem),linear-gradient(135deg,_rgba(220,38,38,0.16),_rgba(22,34,59,0.5))] opacity-80 blur-2xl" />
        <div
          className="hero-enter relative overflow-hidden rounded-[2.6rem] border border-white/10 bg-navy-900 shadow-glass-soft"
          style={getHeroEnterStyle()}
        >
        {activeCar.images[0] ? (
          <Image
            alt={activeCar.title}
            className="absolute inset-0 object-cover object-[center_82%]"
            fill
            priority
            sizes="100vw"
            src={activeCar.images[0]}
          />
        ) : null}

        {canLoadVideo ? (
          <video
            autoPlay
            className={`absolute inset-0 h-full w-full object-cover object-[center_82%] transition-opacity duration-700 ${
              isVideoReady && !hasVideoFailed ? "opacity-100" : "opacity-0"
            }`}
            disablePictureInPicture
            disableRemotePlayback
            loop
            muted
            onCanPlay={playHeroVideo}
            onCanPlayThrough={playHeroVideo}
            onError={() => {
              setHasVideoFailed(true);
              setIsVideoReady(false);
            }}
            onLoadedData={() => setIsVideoReady(true)}
            onLoadedMetadata={playHeroVideo}
            onPlaying={() => setIsVideoReady(true)}
            playsInline
            preload="auto"
            ref={videoRef}
          >
            {heroVideoWebmSrc ? <source src={heroVideoWebmSrc} type="video/webm" /> : null}
            <source src={heroVideoMp4Src} type="video/mp4" />
          </video>
        ) : null}

        <div className="absolute inset-0 bg-[linear-gradient(100deg,_rgba(11,18,32,0.76)_0%,_rgba(11,18,32,0.34)_42%,_rgba(11,18,32,0.04)_74%,_rgba(11,18,32,0.46)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_22%,_rgba(220,38,38,0.18),_transparent_18rem)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-navy-950 via-navy-950/34 to-transparent" />
        <div className="pointer-events-none absolute bottom-10 left-10 z-10 hidden w-28 md:block">
          <Image
            alt="رمز الأمانة للسيارات"
            className="h-auto w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.42)]"
            height={154}
            priority
            src="/brand/logo-mark.png"
            width={275}
          />
        </div>

        <div className="relative grid min-h-[29rem] content-between gap-6 p-5 md:min-h-[31rem] md:p-7 lg:p-8">
          <div className="grid min-w-0 max-w-[38rem] content-center gap-5 text-start">
            <div className="grid gap-4">
              <h1
                className="hero-enter grid max-w-full gap-3 break-words font-heading text-3xl font-bold leading-[1.16] text-white min-[360px]:text-4xl sm:text-5xl md:text-6xl md:leading-[1.1] lg:text-7xl"
                style={getHeroEnterStyle(getStaggerDelay(1))}
              >
                <span>قيادة تليق بك</span>
                <span>تبدأ من الأمانة</span>
              </h1>

              <p
                className="hero-enter max-w-[30rem] text-sm leading-7 text-body-copy/78 md:text-base md:leading-8"
                style={getHeroEnterStyle(getStaggerDelay(2))}
              >
                اختيارات واضحة، أسعار مباشرة، وسيارات جاهزة للزيارة والمقارنة.
              </p>
            </div>

            <div
              className="hero-enter grid gap-3 sm:flex sm:flex-wrap sm:items-center"
              style={getHeroEnterStyle(getStaggerDelay(3))}
            >
              <Button asChild className="min-h-12 w-full rounded-full px-6 text-base sm:w-auto">
                <Link href="/cars">
                  تصفح السيارات
                  <ArrowUpRight aria-hidden="true" className="rtl:[transform:scaleX(-1)]" size={18} />
                </Link>
              </Button>

              <Link
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 px-5 text-sm font-bold text-body-copy transition hover:bg-white/5 sm:w-auto"
                href={`/cars/${activeCar.id}`}
              >
                استكشف السيارة المميزة
              </Link>
            </div>
          </div>

          <div
            className="hero-enter grid w-full max-w-[36rem] gap-4 rounded-[1.7rem] border border-white/12 bg-navy-950/34 p-4 shadow-glass-soft backdrop-blur-sm lg:justify-self-start"
            style={getHeroEnterStyle(getStaggerDelay(4))}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="flex -space-x-4 rtl:space-x-reverse">
                {[activeCar, ...supportingCars].slice(0, 4).map((car, index) => (
                  <Link
                    className="relative h-14 w-14 overflow-hidden rounded-[1.15rem] border-2 border-navy-950 bg-navy-900 transition duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    href={`/cars/${car.id}`}
                    key={car.id}
                    style={{ zIndex: 5 - index }}
                  >
                    <Image alt={car.title} className="object-cover" fill sizes="56px" src={car.images[0]} />
                  </Link>
                ))}
              </div>

              <div className="grid gap-2 text-start">
                <p className="text-sm font-bold text-red-600">{activeCar.brand}</p>
                <h2 className="font-heading text-2xl font-bold leading-tight text-white md:text-3xl">
                  {activeCar.title}
                </h2>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroMetrics.map((metric) => (
                <div
                  className="rounded-[1.15rem] border border-white/10 bg-navy-950/46 px-4 py-2.5 backdrop-blur"
                  key={metric.label}
                >
                  <p className="mb-1 text-sm font-medium text-body-copy/58">{metric.label}</p>
                  <p className="text-lg font-bold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </HeroShell>
  );
}
