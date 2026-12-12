import { SparklesIcon } from "lucide-react";

export function Logo() {
  return (
    <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#b49cf5] text-primary-foreground shadow-sm shadow-primary/30">
      <SparklesIcon className="size-5" aria-hidden />
    </span>
  );
}
