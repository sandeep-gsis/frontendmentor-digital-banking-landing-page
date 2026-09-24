import React from "react";

interface ContainerProps {
  fluid?: boolean;
  children: React.ReactNode;
  className?: string;
}

const Container = ({
  fluid = false,
  children,
  className = "",
}: ContainerProps) => {
  return (
    <div
      className={`mx-auto px-4
        ${fluid ? "w-full " : "max-w-7xl"}
        ${className}
        `}
    >
      {children}
    </div>
  );
};

export default Container;
