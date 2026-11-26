import { RefreshCw, Wrench } from "lucide-react";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { cn } from "./utils";

export interface MaintenanceNoticeProps {
  badge?: string;
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function MaintenanceNotice({
  badge = "EM MANUTENÇÃO",
  title = "Seção em manutenção",
  description = "Estamos atualizando os dados através do painel CMS ou o serviço está temporariamente indisponível. Por favor, tente novamente em instantes.",
  onRetry,
  className,
}: MaintenanceNoticeProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "relative my-6 flex flex-col items-center justify-center overflow-hidden rounded-sm border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/40 p-8 text-center sm:p-12",
        className,
      )}
    >
      {/* Ícone de manutenção com indicador de status */}
      <div className="relative mx-auto flex size-14 items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-accent)] shadow-sm">
        <Wrench size={24} strokeWidth={1.75} />
        <span
          className="absolute -right-1 -top-1 flex size-2.5"
          aria-hidden="true"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[var(--color-accent)]" />
        </span>
      </div>

      {/* Badge de status */}
      <div className="mt-5">
        <Badge variant="subtle">
          <span className="font-mono text-[var(--color-accent)]">&gt;_</span>{" "}
          {badge}
        </Badge>
      </div>

      {/* Título */}
      <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-[var(--color-foreground)] sm:text-2xl">
        {title}
      </h3>

      {/* Mensagem descritiva */}
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[var(--color-muted)]">
        {description}
      </p>

      {/* Botão de tentar novamente */}
      {onRetry && (
        <div className="mt-6">
          <Button
            variant="underline"
            size="sm"
            onClick={onRetry}
            className="inline-flex items-center gap-2"
          >
            <RefreshCw size={13} className="text-[var(--color-accent)]" />
            <span>Tentar novamente</span>
          </Button>
        </div>
      )}
    </div>
  );
}
