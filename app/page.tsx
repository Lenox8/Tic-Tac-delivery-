import Servicos, { ServicesSection } from "@/components/Catalogo/Catalogo";
import Footer from "@/components/Cobertura/Cobertura";
import Bg from "@/components/Hero/Bg";
import Navigation from "@/components/Navbar/Navigation";
import ParceriasLojas from "@/components/Partners/Partner";
import PedidoRapido from "@/components/Simulador/Simu";

export default function Home() {
  return (
    <div className="">
      <Bg />
      <PedidoRapido />
      <ServicesSection />
      <ParceriasLojas />
      <Footer />
    </div>
  );
}
