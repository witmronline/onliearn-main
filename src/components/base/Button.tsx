import {
  type Variant,
  type Size,
  variantMap,
  sizeMap,
  cnWith,
  cn,
} from "@/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  addEffect?: boolean;
  children?: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "sm",
  addEffect = true,
  class: _class,
  className,
  children,
  ...props
}: ButtonProps) {
  const classSize = sizeMap[size] ?? sizeMap["md"];
  const classVariant =
    variantMap["button"][variant] ?? variantMap["button"]["primary"];

  const finalClass = cn([
    "inline-flex items-center justify-center gap-2",
    "rounded-full font-semibold transition-all duration-300 ease-in-out transform",
    addEffect && "hover:-translate-y-0.5 hover:shadow-md active:scale-95",
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary",
    "cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50",
    classVariant,
    classSize,
    
    [_class, className, (props as any)["class:list"]].filter(Boolean),
  ]);

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
}
