"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaLeaf,
  FaSpa,
  FaHeart,
  FaHandHoldingHeart,
} from "react-icons/fa";

const benefits = [
  { icon: FaLeaf, title: "Uvolnění", description: "od napětí" },
  { icon: FaSpa, title: "Podpora", description: "prokrvení" },
  { icon: FaHeart, title: "Úleva", description: "od bolesti" },
  {
    icon: FaHandHoldingHeart,
    title: "Harmonie",
    description: "těla a mysli",
  },
];

export default function Hero() {
  return (
    <section
  id="hero"
  className="
   relative isolate z-0 min-h-[calc(100svh-190px)]
    overflow-hidden
    bg-[#F7F0E2]
    pt-[118px]
    pb-[15px]
  "
>
{/* POZADÍ – ORGANICKÝ VÍCEVRSTVÝ RELIÉF */}

<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

  <div className="absolute inset-0 bg-[#F7F0E2]" />

  {/* ZÁKLADNÍ BAREVNÁ STRUKTURA */}

  <div
    className="absolute inset-0"
    style={{
      background: `
        radial-gradient(ellipse at 15% 20%, #E8DDC9 0%, transparent 48%),
        radial-gradient(ellipse at 85% 15%, #FFFCF5 0%, transparent 45%),
        radial-gradient(ellipse at 75% 75%, #E6D7BE 0%, transparent 52%),
        linear-gradient(135deg, #FAF5EA 0%, #F7F0E2 55%, #EEE3D0 100%)
      `,
    }}
  />

  {/* ORGANICKÉ RELIÉFNÍ TVARY */}

  <svg
    className="absolute inset-0 h-full w-full"
    viewBox="0 0 1600 1000"
    preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>

      {/* SVĚTLÁ CHAMPAGNE */}

      <linearGradient id="organicLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFEF9" />
        <stop offset="45%" stopColor="#F1E6D2" />
        <stop offset="100%" stopColor="#D9C7A7" />
      </linearGradient>

      {/* TEPLÁ BÉŽOVÁ */}

      <linearGradient id="organicBeige" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D8C8AC" />
        <stop offset="50%" stopColor="#F1E7D5" />
        <stop offset="100%" stopColor="#E4D3B7" />
      </linearGradient>

      {/* OBLASTI STÍNŮ */}

      <linearGradient id="organicShadow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A89572" stopOpacity="0.05" />
        <stop offset="50%" stopColor="#9C896A" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
      </linearGradient>

      {/* ROZPTÝLENÉ SVĚTLO */}

      <filter
        id="organicBlur"
        x="-30%"
        y="-30%"
        width="160%"
        height="160%"
      >
        <feGaussianBlur stdDeviation="28" />
      </filter>

      {/* MĚKKÝ PROSTOROVÝ STÍN */}

      <filter
        id="organicDepth"
        x="-30%"
        y="-30%"
        width="160%"
        height="170%"
      >
        <feGaussianBlur stdDeviation="18" />
      </filter>

    </defs>

    {/* PRVNÍ VRSTVA – HORNÍ ORGANICKÁ PLOCHA */}

    <path
      d="
        M-200 180
        C80 20 280 45 450 130
        C620 215 760 180 930 95
        C1130 -5 1370 35 1800 190
        L1800 -150
        L-200 -150
        Z
      "
      fill="url(#organicLight)"
      opacity="0.65"
    />

    {/* STÍN POD HORNÍ VRSTVOU */}

    <path
      d="
        M-200 180
        C80 20 280 45 450 130
        C620 215 760 180 930 95
        C1130 -5 1370 35 1800 190
      "
      fill="none"
      stroke="#A28D6C"
      strokeWidth="65"
      opacity="0.13"
      filter="url(#organicDepth)"
    />

    {/* DRUHÁ VRSTVA – PLASTICKÁ VLNA */}

    <path
      d="
        M-200 470
        C100 330 270 360 460 440
        C650 520 800 460 980 355
        C1170 245 1400 330 1800 480
        L1800 750
        C1460 590 1270 540 1050 620
        C820 710 650 690 420 590
        C200 490 30 520 -200 650
        Z
      "
      fill="url(#organicBeige)"
      opacity="0.38"
    />

    {/* SVĚTELNÁ HRANA DRUHÉ VRSTVY */}

    <path
      d="
        M-200 470
        C100 330 270 360 460 440
        C650 520 800 460 980 355
        C1170 245 1400 330 1800 480
      "
      fill="none"
      stroke="#FFFDF7"
      strokeWidth="12"
      opacity="0.40"
      filter="url(#organicBlur)"
    />

    {/* VNITŘNÍ STÍN DRUHÉ VRSTVY */}

    <path
      d="
        M-200 650
        C200 520 400 560 620 640
        C850 720 1040 640 1240 570
        C1450 500 1610 590 1800 680
      "
      fill="none"
      stroke="#9C896A"
      strokeWidth="35"
      opacity="0.12"
      filter="url(#organicDepth)"
    />

    {/* TŘETÍ VRSTVA – SPODNÍ ORGANICKÝ RELIÉF */}

    <path
      d="
        M-200 850
        C100 700 300 710 500 790
        C720 880 880 850 1080 750
        C1280 650 1480 730 1800 850
        L1800 1200
        L-200 1200
        Z
      "
      fill="url(#organicLight)"
      opacity="0.55"
    />

    {/* STÍN SPODNÍHO RELIÉFU */}

    <path
      d="
        M-200 850
        C100 700 300 710 500 790
        C720 880 880 850 1080 750
        C1280 650 1480 730 1800 850
      "
      fill="none"
      stroke="#9D8969"
      strokeWidth="55"
      opacity="0.14"
      filter="url(#organicDepth)"
    />

    {/* JEMNÁ SVĚTELNÁ KONTURA */}

    <path
      d="
        M-200 850
        C100 700 300 710 500 790
        C720 880 880 850 1080 750
        C1280 650 1480 730 1800 850
      "
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="5"
      opacity="0.55"
    />

  </svg>

  {/* DODATEČNÉ PROSTOROVÉ NASVÍCENÍ */}

  <div
    className="absolute inset-0"
    style={{
      background: `
        radial-gradient(ellipse at 75% 30%, rgba(255,255,255,0.55), transparent 40%),
        radial-gradient(ellipse at 20% 65%, rgba(255,255,255,0.30), transparent 40%),
        radial-gradient(ellipse at 90% 85%, rgba(155,130,91,0.10), transparent 40%)
      `,
    }}
  />

</div>

      {/* BOTANIKA – LEVÝ HORNÍ ROH */}

      <div className="pointer-events-none absolute left-[25px] top-[120px] z-[2] w-[140px] md:left-[-40px] md:top-[100px] md:w-[500px]">
        <Image
          src="/hero-dekorace/botanika%205.png"
          alt=""
          width={1536}
          height={1024}
          className="h-auto w-full -rotate-0 scale-155 md:rotate-0 md:scale-100"
        />
      </div>

      {/* HLAVNÍ ROZLOŽENÍ */}

      <div
        className=" 
          relative z-10 mx-auto grid
          min-h-[calc(100svh-308px)]
          max-w-[1600px]
          grid-cols-1
          items-center
          gap-14
          px-6 py-12
          md:px-12
          min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]
          min-[900px]:gap-12
          min-[900px]:px-16
          min-[900px]:py-10
          xl:px-20
        "
      >
        {/* LEVÁ ČÁST */}
<div className="relative z-10 flex flex-col items-center text-center min-[900px]:translate-x-16 min-[900px]:translate-y-12 min-[900px]:items-start min-[900px]:text-left">


          {/* NADPIS */}

          <h1 className="mb-4 font-serif text-[34px] leading-[1.04] tracking-tight text-[#17351F] sm:text-4xl xl:text-[56px]">
            Dopřejte si chvíli
            <br />
            <span className="italic text-[#8A7048]">
              jen pro sebe.
            </span>
          </h1>

          {/* DEKORATIVNÍ LINKA */}

          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-14 bg-[#B58A43]" />
            <FaSpa className="text-lg text-[#24432B]" />
            <span className="h-px w-14 bg-[#B58A43]" />
          </div>

          {/* PODNADPIS */}

          <p className="mb-5 max-w-xl text-[13px] leading-relaxed text-[#625D4E] md:mb-6 md:text-sm xl:text-base">
            Péče, relaxace a harmonie v každém doteku.
            Zastavte se, uvolněte napětí a dopřejte
            svému tělu zasloužený odpočinek.
          </p>

          {/* BENEFITY */}

          <div className="mb-5 md:mb-7 grid w-full max-w-[230px] grid-cols-2 gap-x-0 gap-y-3 sm:max-w-xl sm:grid-cols-4 sm:gap-x-4 sm:gap-y-5">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <div className="flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full border border-[#24432B]/50 bg-[#F7F0E2]/80">
  <Icon className="text-sm md:text-lg text-[#24432B]" />
</div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#24432B] md:text-[10px]">
                      {benefit.title}
                    </p>

                    <p className="text-[10px] text-[#766E5E]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TLAČÍTKA */}

          <div className="relative z-10 flex w-full flex-col gap-2 md:gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/reservation"
              className="group flex items-center justify-center gap-3 rounded-full bg-[#24432B] px-7 py-3 text-xs text-[#F7F0E2] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#35583A]"
            >
              Poptat termín

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <a
              href="#sluzby"
              className="flex items-center justify-center rounded-full border border-[#24432B]/60 px-7 py-3 text-xs text-[#24432B] transition-all duration-300 hover:bg-[#24432B] hover:text-white"
            >
              Zobrazit služby
            </a>
          </div>
          {/* BOTANIKA – POD TLAČÍTKY (POUZE MOBIL) */}

<div className="pointer-events-none relative translate-x-45 -translate-y-65 z-0 mt-2 w-[250px] self-center md:hidden">
  <Image
    src="/hero-dekorace/botanika%206.png"
    alt=""
    width={1536}
    height={1024}
    className="h-auto w-full rotate-[-270deg] "
  />
</div>
          </div>

        {/* PRAVÁ ČÁST – SPOLEČNÁ BOTANICKÁ KOMPOZICE */}

       <div
  className="
    relative isolate mx-auto
    flex w-full max-w-[560px]
    items-center justify-center
    -mt-37
    min-[900px]:mt-0
    lg:ml-auto
  "
>

          {/* BOTANIKA – PRAVÝ HORNÍ ROH */}

          <div
            className="
              pointer-events-none absolute
              -right-[38%] -top-[-55%]
              z-[11]
              w-[clamp(190px,65%,350px)]
            "
          >
            <Image
              src="/hero-dekorace/botanika%201.png"
              alt=""
              width={1536}
              height={1024}
        className="h-auto w-full rotate-300 -scale-x-100"
            />
          </div>


         {/* BOTANIKA – LEVÝ DOLNÍ ROH */}

<div
  className="
    pointer-events-none absolute
    left-[-60%] bottom-[-16%]
    z-[4]
    w-[clamp(190px,68%,360px)]
  "
>
  <Image
    src="/hero-dekorace/botanika%206.png"
    alt=""
    width={1536}
    height={1024}
    className="h-auto w-full"
  />
</div>

          {/* HLAVNÍ FOTOGRAFIE + ZLATÝ RÁMEČEK */}

<div className="relative w-full max-w-[496px]">

  {/* FOTOGRAFIE */}

  <div
    className="
      relative z-10
      h-[min(48svh,440px)]
      w-full
      min-h-[300px]
      min-[900px]:h-[min(68svh,620px)]
      min-[900px]:min-h-[400px]
      overflow-hidden
      rounded-t-[48%]
      rounded-b-[32px]
      shadow-[0_25px_70px_rgba(36,67,43,0.18)]
    "
  >
    <Image
      src="/hero-michaela-original.jpg"
      alt="Michaela při masáži"
      fill
      priority
      sizes="(max-width: 1024px) 90vw, 45vw"
      className="object-cover object-center"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-[#17351F]/15 via-transparent to-transparent" />
  </div>

  {/* ZLATÝ RÁMEČEK – POD FOTOGRAFIÍ A BOTANIKOU */}

<div
  className="
    pointer-events-none absolute
    inset-[-10px]
    z-[1]
    rounded-t-[48%]
    rounded-b-[38px]
    border-[5px] border-[#B58A43]/80
  "
/>

</div>

        {/* PANEL MASÁŽNÍCH POMŮCEK */}

<div className="absolute -bottom-5 -left-2 z-20 w-[34%] -rotate-3 overflow-hidden rounded-2xl border-[5px] border-[#F7F0E2] shadow-xl sm:-left-14 sm:w-[42%] lg:-left-16">
  <div className="relative aspect-square">
    <Image
      src="/hero-tools-scene.png"
      alt="Masážní pomůcky a přírodní oleje"
      fill
      sizes="220px"
      className="object-cover"
    />

    </div>
  </div>
</div>
        </div>

      {/* SPODNÍ LINKA */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-[2px] w-full bg-gradient-to-r from-transparent via-[#B58A43]/60 to-transparent" />
    </section>
  );
}