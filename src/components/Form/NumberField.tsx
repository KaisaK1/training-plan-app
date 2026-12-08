import { useEffect, useState } from "react";
import { parseNumber, sanitizeNumberText } from "@/utils";
import TextField, { TextFieldProps } from "../Form/TextField";

interface NumberFieldProps extends Omit<
  TextFieldProps,
  "value" | "onChange" | "onChangeText" | "keyboardType"
> {
  value?: number | null;
  onChange: (value: number | undefined) => void;
  decimal?: boolean;
}

export default function NumberField({
  value,
  onChange,
  decimal,
  ...rest
}: NumberFieldProps) {
  const [text, setText] = useState(value?.toString() ?? "");

  useEffect(() => {
    if ((parseNumber(text) ?? 0) !== (value ?? 0))
      setText(value?.toString() ?? "");
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <TextField
      {...rest}
      value={text}
      keyboardType={decimal ? "decimal-pad" : "number-pad"}
      onChangeText={(t) => {
        const clean = sanitizeNumberText(t, decimal);
        setText(clean);
        onChange(parseNumber(clean));
      }}
    />
  );
}
