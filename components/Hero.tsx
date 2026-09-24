import Image from "next/image";
import ButtonRequestInvite from "./Button";
import bgIntroDesktop from "@/public/images/bg-intro-desktop.svg";
import bgIntroMobile from "@/public/images/bg-intro-mobile.svg";
import mockups from "@/public/images/image-mockups.png";
import Container from "./Container";
import Button from "./Button";

export default function () {
  return (
    <Container>
      <section className="relative overflow-hidden bg-gray-50">
        <div className=" px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-8">
          {/* Text Content Block 
            - order-2 on mobile (appears at the bottom)
            - lg:order-1 on desktop (appears on the left) */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            <h1 className="text-4xl lg:text-5xl font-light text-blue-950 mb-6 tracking-tight">
              Next generation digital banking
            </h1>
            <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
              Take your financial life online. Your Digitalbank account will be
              a one-stop-shop for spending, saving, budgeting, investing, and
              much more.
            </p>
            <Button>Request Invite</Button>
          </div>

          {/* Image & Background Graphic Block 
            - order-1 on mobile (appears at the top)
            - lg:order-2 on desktop (appears on the right) */}
          <div className="order-1 lg:order-2 relative w-full flex justify-center lg:justify-end">
            {/* Decorative Intro Background SVG */}
            <div className="absolute -top-36 -right-36 lg:-top-44 lg:-right-48 w-[140%] lg:w-[140%] pointer-events-none z-0">
              <Image
                src={bgIntroDesktop}
                alt="Abstract Vector Background"
                width={800}
                height={800}
                className="w-full h-auto hidden lg:block opacity-90"
                aria-hidden="true"
              />
              {/* Mobile Background SVG */}
              <Image
                src={bgIntroMobile}
                alt="Abstract Vector Background Mobile"
                width={400}
                height={400}
                className="w-full h-auto block lg:hidden"
                aria-hidden="true"
              />
            </div>

            {/* Phone App Mockups Image */}
            <div className="relative z-10 -mt-10 lg:-mt-32 lg:-mr-32 max-w-md sm:max-w-sm lg:max-w-none">
              <Image
                src={mockups}
                alt="Ditial Bank App Mockups"
                width={600}
                height={939}
                priority
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
