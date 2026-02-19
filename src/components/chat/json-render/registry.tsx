"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  InfoIcon,
  CheckCircle2Icon,
  AlertTriangleIcon,
  LightbulbIcon,
  ZapIcon,
  BadgeDollarSignIcon,
  PhoneIcon,
  ExternalLinkIcon,
  CopyIcon,
  MessageSquareIcon,
} from "lucide-react";
import type { ChatAction } from "./types";

// Simple element type for our custom renderer
interface RenderElement {
  type: string;
  props: Record<string, unknown>;
}

// Component renderer props
interface ComponentRenderProps {
  element: RenderElement;
  children?: ReactNode;
}

// Registry type
export type ComponentRegistry = Record<
  string,
  (props: ComponentRenderProps) => ReactNode
>;

// =============================================================================
// Icon mapping
// =============================================================================

const iconMap = {
  info: InfoIcon,
  success: CheckCircle2Icon,
  warning: AlertTriangleIcon,
  tip: LightbulbIcon,
  charging: ZapIcon,
  price: BadgeDollarSignIcon,
  contact: PhoneIcon,
};

const alertVariantStyles = {
  info: "bg-blue-50 border-blue-200 text-blue-900",
  success: "bg-green-50 border-green-200 text-green-900",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
  error: "bg-red-50 border-red-200 text-red-900",
};

// =============================================================================
// Component Registry
// =============================================================================

export function createChatRegistry(
  onAction: (action: ChatAction) => void,
  onSendMessage?: (message: string) => void
): ComponentRegistry {
  return {
    // =========================================================================
    // Layout
    // =========================================================================
    Stack: ({ element, children }) => {
      const { direction = "vertical", gap = "md" } = element.props as {
        direction?: "horizontal" | "vertical";
        gap?: "sm" | "md" | "lg";
      };

      const gapClass = {
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-4",
      }[gap];

      return (
        <div
          className={cn(
            "flex",
            direction === "horizontal" ? "flex-row flex-wrap" : "flex-col",
            gapClass
          )}
        >
          {children}
        </div>
      );
    },

    // =========================================================================
    // Content
    // =========================================================================
    Text: ({ element }) => {
      const { content, variant = "body" } = element.props as {
        content: string;
        variant?: "body" | "heading" | "caption" | "code";
      };

      const variantClasses = {
        body: "text-sm",
        heading: "text-base font-semibold",
        caption: "text-xs text-muted-foreground",
        code: "text-sm font-mono bg-muted px-1.5 py-0.5 rounded",
      };

      return <span className={variantClasses[variant]}>{content}</span>;
    },

    Card: ({ element, children }) => {
      const { title, description, icon } = element.props as {
        title: string;
        description?: string;
        icon?: keyof typeof iconMap;
      };

      const Icon = icon ? iconMap[icon] : null;

      return (
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <div className="flex items-start gap-3">
            {Icon && (
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-castro/10 text-castro">
                <Icon className="size-4" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm">{title}</h4>
              {description && (
                <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
              )}
            </div>
          </div>
          {children && <div className="mt-3 pt-3 border-t">{children}</div>}
        </div>
      );
    },

    Alert: ({ element }) => {
      const { message, variant = "info" } = element.props as {
        message: string;
        variant?: "info" | "success" | "warning" | "error";
      };

      return (
        <div
          className={cn(
            "rounded-lg border px-3 py-2 text-xs",
            alertVariantStyles[variant]
          )}
        >
          {message}
        </div>
      );
    },

    List: ({ element }) => {
      const { items, ordered = false } = element.props as {
        items: string[];
        ordered?: boolean;
      };

      const Tag = ordered ? "ol" : "ul";

      return (
        <Tag className={cn("text-sm space-y-1 ml-4", ordered ? "list-decimal" : "list-disc")}>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </Tag>
      );
    },

    // =========================================================================
    // Interactive
    // =========================================================================
    Button: ({ element }) => {
      const { label, variant = "primary", action } = element.props as {
        label: string;
        variant?: "primary" | "secondary" | "outline" | "ghost";
        action: ChatAction;
      };

      const variantMap = {
        primary: "default",
        secondary: "secondary",
        outline: "outline",
        ghost: "ghost",
      } as const;

      const ActionIcon =
        action.name === "open_link"
          ? ExternalLinkIcon
          : action.name === "copy_text"
            ? CopyIcon
            : action.name === "start_voice_call"
              ? PhoneIcon
              : action.name === "send_message"
                ? MessageSquareIcon
                : null;

      return (
        <Button
          variant={variantMap[variant]}
          size="sm"
          onClick={() => onAction(action)}
          className={cn(
            variant === "primary" && "bg-castro hover:bg-castro/90"
          )}
        >
          {ActionIcon && <ActionIcon className="size-3.5 mr-1.5" />}
          {label}
        </Button>
      );
    },

    QuickReplies: ({ element }) => {
      const { options } = element.props as {
        options: Array<{ label: string; message: string }>;
      };

      return (
        <div className="flex flex-wrap gap-2">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onSendMessage?.(opt.message)}
              className="rounded-full border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      );
    },

    // =========================================================================
    // Domain-specific
    // =========================================================================
    PriceCard: ({ element }) => {
      const { title, price, unit, description, features } = element.props as {
        title: string;
        price: string;
        unit?: string;
        description?: string;
        features?: string[];
      };

      return (
        <div className="rounded-xl border bg-gradient-to-br from-castro/5 to-transparent p-4">
          <div className="flex items-baseline gap-2">
            <BadgeDollarSignIcon className="size-4 text-castro" />
            <span className="font-medium text-sm">{title}</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold">{price}</span>
            {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
          </div>
          {description && (
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          )}
          {features && features.length > 0 && (
            <ul className="mt-3 space-y-1">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-xs">
                  <CheckCircle2Icon className="size-3 text-green-600" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    },

    Sources: ({ element }) => {
      const { items } = element.props as {
        items: Array<{ title: string; url?: string }>;
      };

      if (!items || items.length === 0) return null;

      return (
        <div className="mt-2 pt-2 border-t">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-1.5">
            Kilder
          </p>
          <div className="flex flex-wrap gap-1.5">
            {items.map((src, i) =>
              src.url ? (
                <a
                  key={i}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-castro hover:underline"
                >
                  <ExternalLinkIcon className="size-3" />
                  {src.title}
                </a>
              ) : (
                <span key={i} className="text-xs text-muted-foreground">
                  {src.title}
                </span>
              )
            )}
          </div>
        </div>
      );
    },

    ContactInfo: ({ element }) => {
      const { email, phone, website } = element.props as {
        email?: string;
        phone?: string;
        website?: string;
      };

      return (
        <div className="rounded-lg border bg-muted/30 p-3 space-y-2 text-xs">
          {email && (
            <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-castro">
              <span className="font-medium">E-post:</span>
              <span className="text-castro">{email}</span>
            </a>
          )}
          {phone && (
            <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-castro">
              <span className="font-medium">Telefon:</span>
              <span className="text-castro">{phone}</span>
            </a>
          )}
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-castro"
            >
              <span className="font-medium">Nettside:</span>
              <span className="text-castro">{website}</span>
            </a>
          )}
        </div>
      );
    },
  };
}
