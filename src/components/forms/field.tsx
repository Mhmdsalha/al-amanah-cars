import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type FieldProps = { className?: string; error?: string; label: string; name: string };

const controlClassName =
  "min-h-12 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-4 text-base text-navy-950 outline-none transition placeholder:text-slate-500 focus:border-red-600 focus-visible:ring-2 focus-visible:ring-primary/60 aria-[invalid=true]:border-red-600 [color-scheme:light]";

function getControlProps(name: string, error?: string) {
  return { "aria-describedby": error ? `${name}-error` : undefined, "aria-invalid": Boolean(error), id: name, name };
}

export function FieldError({ error, name }: { error?: string; name: string }) {
  return error ? (
    <p className="text-sm font-bold text-red-700" id={`${name}-error`}>
      {error}
    </p>
  ) : null;
}

function Field({ children, className, error, label, name }: FieldProps & { children: ReactNode }) {
  return (
    <div className={cn("grid min-w-0 content-start gap-2", className)}>
      <label className="text-sm font-bold" htmlFor={name}>
        {label}
      </label>
      {children}
      <FieldError error={error} name={name} />
    </div>
  );
}

export function TextField({ className, error, label, name, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field className={className} error={error} label={label} name={name}>
      <input className={controlClassName} {...getControlProps(name, error)} {...props} />
    </Field>
  );
}

export function TextAreaField({
  className,
  error,
  label,
  name,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field className={className} error={error} label={label} name={name}>
      <textarea
        className={cn(controlClassName, "min-h-28 resize-y py-3 leading-7")}
        {...getControlProps(name, error)}
        {...props}
      />
    </Field>
  );
}

export function SelectField({
  className,
  error,
  label,
  name,
  options,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement> & { options: Array<{ label: string; value: string }> }) {
  return (
    <Field className={className} error={error} label={label} name={name}>
      <select className={controlClassName} {...getControlProps(name, error)} {...props}>
        <option value="">اختر</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Moves to the first field that needs attention after the server answers. */
export function focusFirstError(form: HTMLFormElement | null) {
  form?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
}
