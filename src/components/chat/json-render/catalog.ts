import { createCatalog } from "@json-render/core";
import { z } from "zod";
import { ActionSchema } from "./types";

/**
 * json-render catalog for Volterra chat
 *
 * Defines the guardrailed set of UI components that can be
 * returned by the AI/n8n backend. Any component not in this
 * catalog will be rejected.
 */
export const chatCatalog = createCatalog({
  components: {
    // ==========================================================================
    // Layout components
    // ==========================================================================
    Stack: {
      props: z.object({
        direction: z.enum(["horizontal", "vertical"]).default("vertical"),
        gap: z.enum(["sm", "md", "lg"]).default("md"),
      }),
      hasChildren: true,
    },

    // ==========================================================================
    // Content components
    // ==========================================================================
    Text: {
      props: z.object({
        content: z.string(),
        variant: z.enum(["body", "heading", "caption", "code"]).default("body"),
      }),
    },

    Card: {
      props: z.object({
        title: z.string(),
        description: z.string().optional(),
        icon: z
          .enum(["info", "success", "warning", "tip", "charging", "price", "contact"])
          .optional(),
      }),
      hasChildren: true,
    },

    Alert: {
      props: z.object({
        message: z.string(),
        variant: z.enum(["info", "success", "warning", "error"]).default("info"),
      }),
    },

    List: {
      props: z.object({
        items: z.array(z.string()),
        ordered: z.boolean().default(false),
      }),
    },

    // ==========================================================================
    // Interactive components
    // ==========================================================================
    Button: {
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "outline", "ghost"]).default("primary"),
        action: ActionSchema,
      }),
    },

    QuickReplies: {
      props: z.object({
        options: z.array(
          z.object({
            label: z.string(),
            message: z.string(),
          })
        ),
      }),
    },

    // ==========================================================================
    // Domain-specific components
    // ==========================================================================
    PriceCard: {
      props: z.object({
        title: z.string(),
        price: z.string(),
        unit: z.string().optional(),
        description: z.string().optional(),
        features: z.array(z.string()).optional(),
      }),
    },

    Sources: {
      props: z.object({
        items: z.array(
          z.object({
            title: z.string(),
            url: z.string().url().optional(),
          })
        ),
      }),
    },

    ContactInfo: {
      props: z.object({
        email: z.string().optional(),
        phone: z.string().optional(),
        website: z.string().optional(),
      }),
    },
  },

  // ===========================================================================
  // Action definitions (AI can reference these, handled by ActionProvider)
  // ===========================================================================
  actions: {
    open_link: {
      description: "Open a URL in a new tab",
    },
    contact_form: {
      description: "Open the contact form",
    },
    start_voice_call: {
      description: "Start a voice conversation with the assistant",
    },
    copy_text: {
      description: "Copy text to clipboard",
    },
    send_message: {
      description: "Send a follow-up message in chat",
    },
  },
});

export type ChatCatalog = typeof chatCatalog;
