import {
  FaInstagram,
  FaFacebook,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRegClock,
  FaMapMarkedAlt,
} from "react-icons/fa";

export default function Contact() {
  const googleMapsUrl =
    "https://www.google.com/maps/place/Mas%C3%A1%C5%BEe+Michelle/@49.9100336,16.6069114,17.08z/data=!4m16!1m9!3m8!1s0x470df7e904a90b05:0x36fe06d5b8871499!2zTWFzw6HFvmUgTWljaGVsbGU!8m2!3d49.9098577!4d16.6080801!9m1!1b1!16s%2Fg%2F11xngffqns!3m5!1s0x470df7e904a90b05:0x36fe06d5b8871499!8m2!3d49.9098577!4d16.6080801!16s%2Fg%2F11xngffqns?authuser=0&entry=ttu";

  return (
    <section
      id="kontakt"
      className="scroll-mt-20 py-10 md:py-12 px-6 bg-[#F7F0E2]"
    >
      <div className="max-w-6xl mx-auto">

        {/* NADPIS */}
        <div className="text-center mb-7">
          <p className="uppercase tracking-[0.3em] text-sm text-[#7b6a58]">
            Kontakt
          </p>
        </div>

        {/* HLAVNÍ OBSAH */}
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 md:gap-8 items-stretch">

          {/* KONTAKTNÍ KARTA */}
<div className="relative bg-[#efe6da] rounded-[2rem] p-6 md:p-7 flex flex-col">

  <h3 className="text-xl font-semibold text-[#58794B] mb-5">
    Kontaktní údaje
  </h3>

  <div className="space-y-4">

    {/* TELEFON */}
    <a
      href="tel:+420735958842"
      className="flex items-center gap-3 group"
    >
      <span className="w-9 h-9 rounded-full bg-[#58794B]/10 flex items-center justify-center text-[#58794B] shrink-0">
        <FaPhone size={14} />
      </span>

      <div>
        <p className="text-xs text-[#7b6a58]">Telefon</p>
        <p className="text-sm font-semibold text-[#3f4938] group-hover:text-[#58794B] transition">
          +420 735 958 842
        </p>
      </div>
    </a>

    {/* EMAIL */}
    <a
      href="mailto:rezervace@masazemichelle.cz"
      className="flex items-center gap-3 group"
    >
      <span className="w-9 h-9 rounded-full bg-[#58794B]/10 flex items-center justify-center text-[#58794B] shrink-0">
        <FaEnvelope size={14} />
      </span>

      <div className="min-w-0">
        <p className="text-xs text-[#7b6a58]">E-mail</p>
        <p className="text-sm font-semibold text-[#3f4938] group-hover:text-[#58794B] transition break-all">
          rezervace@masazemichelle.cz
        </p>
      </div>
    </a>

    {/* ADRESA */}
    <div className="relative flex items-center gap-3">

      <span className="w-9 h-9 rounded-full bg-[#58794B]/10 flex items-center justify-center text-[#58794B] shrink-0">
        <FaMapMarkerAlt size={15} />
      </span>

      <div className="min-w-0 md:pr-[310px]">
        <p className="text-xs text-[#7b6a58]">
          Adresa provozovny
        </p>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#3f4938] hover:text-[#58794B] transition"
        >
          Nádražní 169, Lanškroun
          <br />
          Žichlínské Předměstí, 563 01
        </a>
      </div>

      {/* MAPA – DESKTOP */}
      <div className="hidden md:block absolute right-0 top-[5%] -translate-y-1/2 w-[300px] h-[220px] rounded-xl overflow-hidden border border-[#58794B]/20 shadow-sm">
        <iframe
          title="Masáže Michelle – poloha provozovny"
          src="https://maps.google.com/maps?q=49.9098577,16.6080801&z=17&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        />
      </div>

    </div>

    {/* PROVOZNÍ DOBA */}
    <div className="flex items-center gap-3">
      <span className="w-9 h-9 rounded-full bg-[#58794B]/10 flex items-center justify-center text-[#58794B] shrink-0">
        <FaRegClock size={15} />
      </span>

      <div>
        <p className="text-xs text-[#7b6a58]">
          Provozní doba
        </p>
        <p className="text-sm font-semibold text-[#3f4938]">
          Po–Pá, dle objednání
        </p>
      </div>
    </div>

  </div>

  {/* SOCIÁLNÍ SÍTĚ */}
  <div className="border-t border-[#58794B]/15 mt-5 pt-4 flex items-center justify-between">

    <p className="text-sm font-medium text-[#7b6a58]">
      Najdete mě také na
    </p>

    <div className="flex items-center gap-4">

      <a
        href="https://www.instagram.com/_masazemichelle/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="text-[#E4408F] hover:scale-110 transition"
      >
        <FaInstagram size={25} />
      </a>

      <a
        href="https://www.facebook.com/p/Mas%C3%A1%C5%BEe-Michelle-61577443034560/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="text-[#1877F2] hover:scale-110 transition"
      >
        <FaFacebook size={25} />
      </a>

    </div>
  </div>

</div>

{/* MAPA – POUZE MOBIL, MIMO KONTAKTNÍ KARTU */}
<div className="md:hidden mt-5 w-full h-[240px] rounded-[1.5rem] overflow-hidden border border-[#58794B]/20 shadow-sm">
  <iframe
    title="Masáže Michelle – poloha provozovny"
    src="https://maps.google.com/maps?q=49.9098577,16.6080801&z=17&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
  />
</div>

          {/* PRAVÁ KARTA – ZATÍM PONECHÁNA JAKO PROSTOR PRO FOTOGRAFII */}
          <div className="relative min-h-[300px] md:min-h-full rounded-[2rem] overflow-hidden">
            {/* Fotografii doplníme v další fázi. */}
          </div>

        </div>

        {/* REZERVACE */}
        <div className="text-center mt-6">

          <a
            href="https://www.masazemichelle.cz/reservation"
            className="inline-flex items-center justify-center bg-[#58794B] hover:bg-[#48643D] text-white font-semibold px-9 py-3.5 rounded-full transition shadow-md"
          >
            Rezervovat termín online
          </a>

        </div>

      </div>
    </section>
  );
}