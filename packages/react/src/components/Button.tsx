"use client";

import React from "react";
import { Theme, defaultTheme } from "@bootstrap-ui/core";
import clsx from "classnames";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof Theme["colors"];
  theme?: Theme;
  size?: "sm" | "md" | "lg";
  rounded?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  theme = defaultTheme,
  size,
  rounded,
  className,
  children,
  ...rest
}) => {
  const classes = clsx(
    "btn",
    `btn-${variant}`,
    {
      [`btn-${size}`]: !!size,
      "rounded-pill": rounded,
    },
    className
  );

  return (
    <button
      className={classes}
      style={{ backgroundColor: theme.colors[variant] }}
      {...rest}
    >
      {children}
    </button>
  );
};
