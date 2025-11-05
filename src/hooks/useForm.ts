import { useState, type FormEvent } from "react";
import { z } from "zod";

type UseFormProps<T extends z.ZodType> = {
  schema: T;
  onSubmit: (data: z.infer<T>) => Promise<void> | void;
};

export const useForm = <T extends z.ZodType>({
  schema,
  onSubmit,
}: UseFormProps<T>) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    // Obtener datos del formulario (FormData API)
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // Validar con Zod
      const validatedData = schema.parse(data);

      setLoading(true);
      await onSubmit(validatedData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Errores de validación
        const fieldErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        // Errores del servidor (Firebase, etc.)
        setServerError((error as Error).message || "Ocurrió un error");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    handleSubmit,
    errors,
    serverError,
    loading,
  };
};
