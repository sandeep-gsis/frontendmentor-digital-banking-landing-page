import Image from "next/image";
import Hero from "@/components/Hero";
import WhyChooseDigitalBank from "@/components/WhyChooseDigitalbank";
import LatestArticle from "@/components/LatestArticle";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export default function Home() {
  return (
    <main className="">
      <Container fluid>
        <Hero />
      </Container>
      <Container fluid className="bg-gray-100">
        <WhyChooseDigitalBank />
      </Container>
      <Container fluid>
        <LatestArticle />
      </Container>
      <Container fluid className="bg-blue-950">
        <Footer />
      </Container>
    </main>
  );
}
