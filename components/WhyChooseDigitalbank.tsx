import iconOnline from "@/public/images/icon-online.svg";
import iconBudgeting from "@/public/images/icon-budgeting.svg";
import iconOnBoarding from "@/public/images/icon-onboarding.svg";
import iconApi from "@/public/images/icon-api.svg";
import Image from "next/image";
import { StaticImageData } from "next/image";
import Container from "./Container";

const whyChooseData = [
  {
    id: 1,
    icon: iconOnline,
    title: "Online Banking",
    description:
      " Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
  },
  {
    id: 2,
    icon: iconBudgeting,
    title: "Simple Budgeting",
    description:
      "See exactly where your money goes each month. Receive notifications when you're close to hitting your limits.",
  },
  {
    id: 3,
    icon: iconOnBoarding,
    title: "Fast Onboarding",
    description:
      "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
  },
  {
    id: 4,
    icon: iconApi,
    title: "Open API",
    description:
      "Manage your savings, investments, pension and much more from one account. Tracking your money has never been easier.",
  },
];

interface whyChooseDataShape {
  id: number;
  icon: StaticImageData;
  title: string;
  description: string;
}

export default function WhyChooseDigitalBank() {
  return (
    <Container className="py-20">
      <div className="pt-10 lg:pt-14 container mx-auto  px-6 text-center lg:text-left">
        <h2 className="text-3xl lg:text-4xl font-light text-blue-950 mb-6 tracking-tight ">
          Why Choose Digitalbank?
        </h2>
        <p className="lg:max-w-2xl">
          We leverage Open Banking to turn your bank account into your financial
          hub. Control your finances like never before.
        </p>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row container px-6 mx-auto">
        {whyChooseData.map((item: whyChooseDataShape) => {
          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 items-center lg:items-start lg:max-w-[20rem] mt-12 text-center lg:text-left"
            >
              <Image src={item.icon} alt={item.title} width={60} height={60} />
              <h3 className="font-light text-2xl lg:text-2xl text-blue-950 tracking-tight mt-4 mb-2">
                {item.title}
              </h3>
              <p className="lg:max-w-2xl">{item.description}</p>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
