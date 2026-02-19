"use client";

import { Toaster as Sonner, toast as sonnerToast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

/**
 * Portal Toaster - Styled for Volterra brand
 * Position: bottom-right for dashboard context
 * Uses OKLch colors from globals.css
 */
export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "group flex items-center gap-3 w-full rounded-xl p-4 shadow-lg border",
          title: "text-sm font-semibold",
          description: "text-sm opacity-80",
          actionButton:
            "bg-dark text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-sea transition-colors",
          cancelButton:
            "text-xs font-medium px-3 py-1.5 rounded-lg border border-snow hover:bg-snow transition-colors",
          success:
            "bg-white text-dark border-accent/30 [&>svg]:text-accent",
          error: "bg-white text-dark border-highlight/30 [&>svg]:text-highlight",
          warning:
            "bg-white text-dark border-amber-400/30 [&>svg]:text-amber-500",
          info: "bg-white text-dark border-coast/30 [&>svg]:text-muted",
        },
      }}
      {...props}
    />
  );
}

// Re-export toast functions with type safety
export const toast = {
  success: (message: string, options?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast.success(message, options),

  error: (message: string, options?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast.error(message, options),

  info: (message: string, options?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast.info(message, options),

  warning: (message: string, options?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast.warning(message, options),

  loading: (message: string, options?: Parameters<typeof sonnerToast>[1]) =>
    sonnerToast.loading(message, options),

  dismiss: (id?: string | number) => sonnerToast.dismiss(id),

  /**
   * Promise toast - Shows loading, then success or error
   * @example
   * toast.promise(saveData(), {
   *   loading: 'Lagrer...',
   *   success: 'Lagret!',
   *   error: 'Kunne ikke lagre'
   * })
   */
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: Error) => string);
    },
  ) => sonnerToast.promise(promise, messages),

  /**
   * Custom toast with full control
   */
  custom: sonnerToast,
};
