import React from "react";
import Container from "./Container";
import Link from "next/link";
import Image from "next/image";
import logoLight from "@/public/images/logo-light.svg";
import socialFacebook from "@/public/images/icon-facebook.svg";
import socialYoutube from "@/public/images/icon-youtube.svg";
import socialTwitter from "@/public/images/icon-twitter.svg";
import socialPinterest from "@/public/images/icon-pinterest.svg";
import socialInstagram from "@/public/images/icon-instagram.svg";
import ButtonRequestInvite from "./Button";
import Button from "./Button";

const Footer = () => {
  return (
    <Container className="flex flex-col items-center lg:items-stretch gap-10 lg:flex-row lg:gap-40 py-20">
      <div className="flex flex-col gap-10 justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src={logoLight} alt="DigitalBank Logo" />
        </Link>
        <div className="flex gap-3 mt-auto ">
          <Link href="#">
            <Image src={socialFacebook} alt="Facebook Icon" />
          </Link>
          <Link href="#">
            <Image src={socialYoutube} alt="Youtube Icon" />
          </Link>
          <Link href="#">
            <Image src={socialTwitter} alt="Twitter Icon" />
          </Link>
          <Link href="#">
            <Image src={socialPinterest} alt="Pinterest Icon" />
          </Link>
          <Link href="#">
            <Image src={socialInstagram} alt="Instagram Icon" />
          </Link>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row  lg:min-w-80 text-center lg:text-left gap-3 text-gray-100">
        <div className="flex flex-col gap-2 lg:gap-4">
          <Link href="#" className="hover:text-green-500">
            About Us
          </Link>
          <Link href="#">Contact</Link>
          <Link href="#">Blog</Link>
        </div>
        <div className="flex flex-col gap-2 lg:gap-4 ml-auto ">
          <Link href="#">Careers</Link>
          <Link href="#">Support</Link>
          <Link href="#">Privacy Policy</Link>
        </div>
      </div>
      <div className="lg:ml-auto items-center flex flex-col gap-4 lg:items-end">
        <Button>Request Invite</Button>
        <p>&copy; Digitalbank. All Rights Reserved</p>
      </div>
    </Container>
  );
};

export default Footer;
