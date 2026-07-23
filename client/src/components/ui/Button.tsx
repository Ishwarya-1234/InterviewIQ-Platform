type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

function Button({ children, variant = "primary" }: ButtonProps) {
  return (
    <button
      className={
        variant === "primary"
          ? "bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg"
          : "border border-slate-600 text-white px-6 py-3 rounded-lg"
      }
    >
      {children}
    </button>
  );
}

export default Button;
