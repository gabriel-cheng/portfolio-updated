import type { AnchorHTMLAttributes } from "react";
import { Download } from "lucide-react";
import { useGeneralContents } from "../../features/general-contents/hooks/useGeneralContents";
import { cn } from "./utils";

export interface ResumeDownloadButtonProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  label?: string;
  resumeUrl?: string | null;
  className?: string;
}

const baseButtonStyles =
  "inline-flex w-fit items-center gap-2.5 rounded-sm border border-[var(--color-border)] bg-[--color-foreground] px-4 py-2.5 font-display text-xs font-medium tracking-wide text-[var(--color-background)] transition-all";

export function ResumeDownloadButton({
  label = "Baixar currículo",
  resumeUrl: propResumeUrl,
  className,
  ...props
}: ResumeDownloadButtonProps) {
  const { data, isLoading } = useGeneralContents();

  const resolvedResumeUrl = (propResumeUrl ?? data?.resumeUrl ?? "").trim();
  const hasResumeUrl = resolvedResumeUrl.length > 0;

  if (!hasResumeUrl) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={
          isLoading
            ? "Carregando link do currículo..."
            : "Currículo indisponível no momento"
        }
        className={cn(
          baseButtonStyles,
          "cursor-not-allowed opacity-50",
          className,
        )}
      >
        <Download size={15} />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={resolvedResumeUrl}
      download
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        baseButtonStyles,
        "hover:opacity-90 hover:shadow-sm",
        className,
      )}
      {...props}
    >
      <Download size={15} />
      <span>{label}</span>
    </a>
  );
}
