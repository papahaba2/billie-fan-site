import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

interface NeonButtonBaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

interface NeonButtonLinkProps extends NeonButtonBaseProps {
  href: string;
}

interface NeonButtonButtonProps
  extends NeonButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

type NeonButtonProps = NeonButtonLinkProps | NeonButtonButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-neon text-black font-semibold hover:shadow-glow hover:brightness-110 active:scale-[0.98]",
  outline:
    "border border-neon/50 text-neon hover:bg-neon/10 hover:shadow-glow-soft active:scale-[0.98]",
  ghost:
    "text-foreground hover:text-neon border border-transparent hover:border-neon/30",
};

const sizeClasses: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

/**
 * Кнопка с неоновым свечением (стиль #00FF88).
 * Рендерит <Link>, если передан href, иначе — <button>.
 */
export function NeonButton(props: NeonButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-mono uppercase tracking-wider transition-all duration-300 focus-visible-neon",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (props.href !== undefined) {
    const { href } = props;
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  // Убираем наши пропсы, чтобы не попали в DOM <button>
  const { href: _1, variant: _2, size: _3, children: _4, className: _5, ...rest } =
    props as NeonButtonButtonProps;
  void _1;
  void _2;
  void _3;
  void _4;
  void _5;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
