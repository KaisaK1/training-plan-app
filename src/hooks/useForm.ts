import { ZodType } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DefaultValues,
  FieldValues,
  SubmitHandler,
  useForm as useReactHookForm,
} from "react-hook-form";

export interface UseFormProps<TInput extends FieldValues, TOutput> {
  schema: ZodType<TOutput, TInput>;
  onSubmit: SubmitHandler<TOutput>;
  defaultValues?: DefaultValues<TInput>;
}

export function useForm<TInput extends FieldValues, TOutput>({
  schema,
  defaultValues,
  onSubmit,
}: UseFormProps<TInput, TOutput>) {
  const methods = useReactHookForm<TInput, unknown, TOutput>({
    resolver: zodResolver(schema, {
      error: (issue) => {
        switch (issue.code) {
          case "invalid_type":
            if (
              issue.input === undefined ||
              issue.input === null ||
              issue.input === ""
            ) {
              return "Required field";
            }

            if (issue.expected === "number") {
              return "Invalid number";
            }

            return undefined;

          case "invalid_value":
            return issue.input == null ? "Required field" : "Invalid selection";

          case "too_small":
            if (issue.origin === "string" && issue.minimum === 1) {
              return "Required field";
            }

            return issue.origin === "number"
              ? "Value is too small"
              : "Value is too short";

          case "too_big":
            return issue.origin === "number"
              ? "Value is too large"
              : "Value is too long";

          case "invalid_format":
            return "Invalid format";

          default:
            return undefined;
        }
      },
    }),
    defaultValues,
  });

  return {
    ...methods,
    handleSubmit: () => methods.handleSubmit(onSubmit)(),
    isValid: methods.formState.isValid,
    isSubmitting: methods.formState.isSubmitting,
    errors: methods.formState.errors,
  };
}
