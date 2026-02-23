import React from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base = "btn";
  const variantClass =
    variant === "secondary"
      ? "btn--secondary"
      : variant === "tertiary"
      ? "btn--tertiary"
      : "btn--primary";

  const classes = [base, variantClass, className].filter(Boolean).join(" ");

  return <button className={classes} {...props} />;
}

