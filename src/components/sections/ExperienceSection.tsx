import { useCompanies } from "../../features/experiences/hooks/useCompanies";
import { Container } from "../ui/Container";
import { DividedList } from "../ui/DividedList";
import { ExperienceCard } from "../ui/ExperienceCard";
import { MaintenanceNotice } from "../ui/MaintenanceNotice";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

export interface ExperienceSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function ExperienceSection({
  id = "experiencia",
  eyebrow = ">_ 02 / TRAJETÓRIA",
  title = "Experiência profissional",
  description = "Minha trajetória profissional e os desafios que fizeram parte dela.",
  className,
}: ExperienceSectionProps) {
  const { data: companies = [], isLoading, isError, refetch } = useCompanies();

  return (
    <Section id={id} borderTop className={className}>
      <Container className="py-24">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            layout="stacked"
            className="mb-0"
          />
        </div>

        <div className="relative">
          {isLoading ? (
            <p className="py-10 text-sm text-[var(--color-muted)]">
              Carregando experiências...
            </p>
          ) : isError ? (
            <MaintenanceNotice
              title="Experiências em manutenção"
              description="Não foi possível carregar as experiências profissionais através do painel CMS. Por favor, tente novamente em instantes."
              onRetry={() => refetch()}
            />
          ) : companies.length === 0 ? (
            <p className="py-10 text-sm text-[var(--color-muted)]">
              Nenhuma experiência profissional disponível.
            </p>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-[216px] top-0 hidden w-px bg-[var(--color-border)] sm:block"
              />

              <DividedList className="relative divide-y-0 border-y-0">
                {companies.map((company) => (
                  <ExperienceCard
                    key={company.id}
                    company={company.name}
                    experiences={company.experiences}
                  />
                ))}
              </DividedList>
            </>
          )}
        </div>
      </Container>
    </Section>
  );
}
