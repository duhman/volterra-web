// Types
export type {
  UIElement,
  ChatAction,
  N8nChatResponse,
  CardProps,
  ButtonProps,
  ListProps,
  AlertProps,
  PriceCardProps,
  SourcesProps,
  QuickRepliesProps,
  ContactInfoProps,
  CatalogComponentName,
} from "./types";

export {
  ActionSchema,
  UIElementSchema,
  N8nChatResponseSchema,
  CATALOG_COMPONENTS,
} from "./types";

// Catalog
export { chatCatalog } from "./catalog";
export type { ChatCatalog } from "./catalog";

// Registry
export { createChatRegistry } from "./registry";

// Actions
export { createActionHandler } from "./actions";

// Renderer
export { ChatUIRenderer } from "./ChatUIRenderer";
export { default as ChatUIRendererDefault } from "./ChatUIRenderer";
