import { cn } from "../../lib/utils";

export function Button({ className, variant = "default", type = "button", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-[var(--primary-color)] text-white shadow-sm hover:brightness-95",
    outline: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",
  };

  return <button type={type} className={cn(base, variants[variant], className)} {...props} />;
}
