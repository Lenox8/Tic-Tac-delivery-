import Image from "next/image";
import Navigation from "../Navbar/Navigation";
import Hero from "./Hero";
import stafetaImg from "@/public/EstafetaMotoboy2.webp";

const Bg = () => {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#111111] text-white">
      {/* Foto de fundo otimizada pelo Next */}
      <Image
        src={stafetaImg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Camada escura para garantir leitura do texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <Navigation />
        <Hero />
      </div>
    </section>
  );
};

export default Bg;