import { z } from "zod";

/**
 * json-render types for Volterra chat structured UI
 *
 * These schemas define the contract between n8n responses
 * and the chat UI renderer.
 */

// =============================================================================
// Action schemas
// =============================================================================

export const ActionSchema = z.discriminatedUnion("name", [
  z.object({
    name: z.literal("open_link"),
    params: z.object({
      url: z.string().url(),
      target: z.enum(["_self", "_blank"]).default("_blank"),
    }),
  }),
  z.object({
    name: z.literal("contact_form"),
    params: z.object({
      subject: z.string().optional(),
    }),
  }),
  z.object({
    name: z.literal("start_voice_call"),
    params: z.object({}).optional(),
  }),
  z.object({
    name: z.literal("copy_text"),
    params: z.object({
      text: z.string(),
    }),
  }),
  z.object({
    name: z.literal("send_message"),
    params: z.object({
      message: z.string(),
    }),
  }),
]);

export type ChatAction = z.infer<typeof ActionSchema>;

// =============================================================================
// Component prop schemas
// =============================================================================

export const CardPropsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.enum(["info", "success", "warning", "tip", "charging", "price", "contact"]).optional(),
});

export const ButtonPropsSchema = z.object({
  label: z.string(),
  variant: z.enum(["primary", "secondary", "outline", "ghost"]).default("primary"),
  action: ActionSchema,
});

export const ListPropsSchema = z.object({
  items: z.array(z.string()),
  ordered: z.boolean().default(false),
});

export const AlertPropsSchema = z.object({
  message: z.string(),
  variant: z.enum(["info", "success", "warning", "error"]).default("info"),
});

export const PriceCardPropsSchema = z.object({
  title: z.string(),
  price: z.string(),
  unit: z.string().optional(),
  description: z.string().optional(),
  features: z.array(z.string()).optional(),
});

export const SourcesPropsSchema = z.object({
  items: z.array(
    z.object({
      title: z.string(),
      url: z.string().url().optional(),
    })
  ),
});

export const QuickRepliesPropsSchema = z.object({
  options: z.array(
    z.object({
      label: z.string(),
      message: z.string(),
    })
  ),
});

export const ContactInfoPropsSchema = z.object({
  email: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().optional(),
});

// =============================================================================
// UI Tree schema (json-render compatible)
// =============================================================================

export interface UIElement {
  type: string;
  props?: Record<string, unknown>;
  children?: UIElement[];
  visible?: boolean | Record<string, unknown>;
}

// Simple non-recursive schema for validation
// Full recursive validation happens at runtime if needed
export const UIElementSchema = z.object({
  type: z.string(),
  props: z.record(z.string(), z.unknown()).optional(),
  children: z.array(z.any()).optional(),
  visible: z.union([z.boolean(), z.record(z.string(), z.unknown())]).optional(),
});

// =============================================================================
// n8n response schema (extended)
// =============================================================================

export const N8nChatResponseSchema = z.object({
  // Legacy: plain text reply (always present for fallback)
  reply: z.string().optional(),
  output: z.string().optional(),
  text: z.string().optional(),
  message: z.string().optional(),

  // New: structured UI tree (optional, validated against catalog)
  ui: z.array(UIElementSchema).optional(),

  // Sources for citations
  sources: z
    .array(
      z.object({
        title: z.string(),
        url: z.string().url().optional(),
      })
    )
    .optional(),

  // Quick reply suggestions
  quickReplies: z
    .array(
      z.object({
        label: z.string(),
        message: z.string(),
      })
    )
    .optional(),
});

export type N8nChatResponse = z.infer<typeof N8nChatResponseSchema>;

// =============================================================================
// Component types for the catalog
// =============================================================================

export type CardProps = z.infer<typeof CardPropsSchema>;
export type ButtonProps = z.infer<typeof ButtonPropsSchema>;
export type ListProps = z.infer<typeof ListPropsSchema>;
export type AlertProps = z.infer<typeof AlertPropsSchema>;
export type PriceCardProps = z.infer<typeof PriceCardPropsSchema>;
export type SourcesProps = z.infer<typeof SourcesPropsSchema>;
export type QuickRepliesProps = z.infer<typeof QuickRepliesPropsSchema>;
export type ContactInfoProps = z.infer<typeof ContactInfoPropsSchema>;

// =============================================================================
// Catalog component names (for type safety)
// =============================================================================

export const CATALOG_COMPONENTS = [
  "Card",
  "Button",
  "List",
  "Alert",
  "PriceCard",
  "Sources",
  "QuickReplies",
  "ContactInfo",
  "Text",
  "Stack",
] as const;

export type CatalogComponentName = (typeof CATALOG_COMPONENTS)[number];
