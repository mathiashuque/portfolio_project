import React, { useId } from "react";

type FieldProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  className?: string;
};

export default function Field(props: FieldProps) {
  const id = useId();

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-base font-medium text-muted/90">
        {props.label}
      </label>
      <input
        id={id}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        inputMode={props.inputMode}
        autoComplete={props.autoComplete}
        className={props.className}
      />
    </div>
  );
}
