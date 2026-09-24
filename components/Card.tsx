import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";

interface CardProps {
  children?: React.ReactNode;
  image: StaticImageData;
  smallCaption: string;
  title: string;
  description: string;
}

const Card = ({
  image,
  smallCaption,
  title,
  description,
  children,
}: CardProps) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-sm bg-white pb-5">
      <div className="relative w-full h-48 ">
        <Image src={image} fill alt="Currency" className="object-cover" />
      </div>
      <div className="px-5 py-3 flex flex-col gap-3">
        <p className="my-2 text-xs">By {smallCaption}</p>
        <Link href="#">
          <h3 className="font-semibold text-gray-700 hover:text-green-500 text-md">
            {title}
          </h3>
        </Link>
        <p className="leading-6">{description}</p>
        {children && children}
      </div>
    </div>
  );
};

export default Card;
