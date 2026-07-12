import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "text";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-150 disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "border-[1.5px] border-black bg-black text-[#f5f0e8] shadow-[3px_3px_0_#171717] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
    secondary:
      "border-[1.5px] border-black bg-[#fffdf8] text-[#171717] shadow-[3px_3px_0_#171717] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
    text: "px-3 py-2 text-[#171717] hover:underline",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;