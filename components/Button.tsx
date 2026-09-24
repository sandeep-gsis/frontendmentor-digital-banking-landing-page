interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <button className="bg-linear-to-r from-green-500 to-cyan-400 text-white font-bold text-sm px-7 py-3 rounded-full hover:opacity-75 transition-opacity cursor-pointer">
      {children}
    </button>
  );
}
