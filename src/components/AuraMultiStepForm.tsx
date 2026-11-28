
"use client";

import { useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

export type AuraFormStep = {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
  validate?: () => boolean;
};

type AuraMultiStepFormProps = {
  steps: AuraFormStep[];
  onComplete: () => void;
  completeLabel?: string;
};

export function AuraMultiStepForm({
  steps,
  onComplete,
  completeLabel = "Finalizar",
}: AuraMultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);

  if (steps.length === 0) return null;

  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  function handleNext() {
    if (step.validate && !step.validate()) return;

    if (isLast) {
      onComplete();
    } else {
      setCurrentStep((previous) => previous + 1);
    }
  }

  function handlePrevious() {
    setCurrentStep((previous) => Math.max(0, previous - 1));
  }

  return (
    <div className="w-full space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">
            Paso {currentStep + 1} de {steps.length}
          </p>
          <p className="text-sm text-muted-foreground">
            {Math.round(((currentStep + 1) / steps.length) * 100)}%
          </p>
        </div>

        <div
          role="progressbar"
          aria-label="Progreso del formulario"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={currentStep + 1}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            }}
          />
        </div>

        <ol className="grid gap-2 sm:grid-cols-3">
          {steps.map((item, index) => (
            <li
              key={item.id}
              className={`flex items-center gap-2 text-sm ${
                index === currentStep
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs ${
                  index < currentStep
                    ? "border-primary bg-primary text-primary-foreground"
                    : index === currentStep
                      ? "border-primary text-primary"
                      : "border-border"
                }`}
              >
                {index < currentStep ? (
                  <Check className="size-4" />
                ) : (
                  index + 1
                )}
              </span>
              {item.title}
            </li>
          ))}
        </ol>
      </div>

      <section
        aria-label={step.title}
        className="space-y-4 rounded-lg border border-border p-4 sm:p-6"
      >
        <div>
          <h3 className="text-lg font-semibold">{step.title}</h3>
          {step.description && (
            <p className="text-sm text-muted-foreground">
              {step.description}
            </p>
          )}
        </div>

        {step.content}
      </section>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirst}
          className="inline-flex h-10 items-center gap-2 rounded-md border border-input px-4 text-sm font-medium transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="size-4" />
          Anterior
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          {isLast ? completeLabel : "Siguiente"}
          {!isLast && <ChevronRight className="size-4" />}
        </button>
      </div>
    </div>
  );
}
