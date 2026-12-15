/**
 * BUILT FROM FIGMA: NEEDS DESIGN REVIEW
 * These components did not exist in code. They were built from the AI chat
 * components on the Atomic page of the SDS Figma file so that Code Connect has
 * something to map to. Each export names its Figma component. Check them
 * against the orange "Built by Claude: check these" section on the Atomic
 * page, then remove this notice.
 */
import clsx from "clsx";
import {
  IconArrowUp,
  IconImage,
  IconMenu,
  IconMic,
  IconPaperclip,
  IconPlusCircle,
} from "icons";
import { IconButton, Search, TextStrong } from "primitives";
import { ComponentPropsWithoutRef, ReactNode, useState } from "react";
import "./lighthouse.css";

type DivProps = ComponentPropsWithoutRef<"div">;

/** Figma: "AI Chat -> User message" (4317:10907). The person's message bubble. */
export function AIChatUserMessage({ className, ...props }: DivProps) {
  return <div {...props} className={clsx(className, "ai-user-message")} />;
}

/** Figma: "AI Chat -> Chat Response" (4317:10912). The assistant's reply with its mark. */
export type AIChatResponseProps = DivProps & {
  /** Mark shown before the reply, usually a logo icon. */
  icon?: ReactNode;
};
export function AIChatResponse({
  icon,
  className,
  children,
  ...props
}: AIChatResponseProps) {
  return (
    <div {...props} className={clsx(className, "ai-chat-response")}>
      {icon && <span className="ai-chat-response-icon">{icon}</span>}
      <div className="ai-chat-response-content">{children}</div>
    </div>
  );
}

/** Figma: "AI Chat -> Code Block" (4317:355). Code with a line number gutter. */
export type AIChatCodeBlockProps = Omit<DivProps, "children"> & {
  code: string;
};
export function AIChatCodeBlock({
  code,
  className,
  ...props
}: AIChatCodeBlockProps) {
  const lines = code.split("\n");
  return (
    <div {...props} className={clsx(className, "ai-code-block")}>
      <pre className="ai-code-block-lines" aria-hidden="true">
        {lines.map((_, i) => i + 1).join("\n")}
      </pre>
      <pre className="ai-code-block-code">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Figma: "AI -> Conversation" (4317:10976). Stack of messages, replies and code blocks. */
export function AIConversation({ className, ...props }: DivProps) {
  return (
    <div role="log" {...props} className={clsx(className, "ai-conversation")} />
  );
}

/** Figma: "AI Chat Box" (4309:7636). Prompt field with attachment actions and send. */
export type AIChatBoxProps = Omit<DivProps, "onSubmit" | "onChange"> & {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  /** Replaces the default attach, image and voice buttons. */
  actions?: ReactNode;
};
export function AIChatBox({
  placeholder = "What would you like to know?",
  value,
  onChange,
  onSubmit,
  actions,
  className,
  ...props
}: AIChatBoxProps) {
  const [inner, setInner] = useState("");
  const text = value ?? inner;
  const set = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const submit = () => {
    if (!text.trim()) return;
    onSubmit?.(text);
    set("");
  };
  return (
    <div {...props} className={clsx(className, "ai-chat-box")}>
      <textarea
        aria-label={placeholder}
        className="ai-chat-box-input"
        placeholder={placeholder}
        rows={1}
        value={text}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <div className="ai-chat-box-actions">
        <div className="ai-chat-box-actions-start">
          {actions ?? (
            <>
              <IconButton
                aria-label="Attach file"
                variant="subtle"
                size="small"
              >
                <IconPaperclip />
              </IconButton>
              <IconButton aria-label="Add image" variant="subtle" size="small">
                <IconImage />
              </IconButton>
              <IconButton aria-label="Dictate" variant="subtle" size="small">
                <IconMic />
              </IconButton>
            </>
          )}
        </div>
        <IconButton
          aria-label="Send"
          variant="primary"
          size="small"
          isDisabled={!text.trim()}
          onPress={submit}
        >
          <IconArrowUp />
        </IconButton>
      </div>
    </div>
  );
}

/** Figma: "AI Sidebar" (4317:11295). Chat list with search, new chat and the account. */
export type AISidebarProps = Omit<
  ComponentPropsWithoutRef<"aside">,
  "title"
> & {
  title?: ReactNode;
  onMenu?: () => void;
  onNewChat?: () => void;
  /** Account row at the bottom, usually an Avatar and an email. */
  footer?: ReactNode;
};
export function AISidebar({
  title = "Chats",
  onMenu,
  onNewChat,
  footer,
  className,
  children,
  ...props
}: AISidebarProps) {
  return (
    <aside {...props} className={clsx(className, "ai-sidebar")}>
      <div className="ai-sidebar-top">
        <div className="ai-sidebar-header">
          <IconButton
            aria-label="Menu"
            variant="subtle"
            size="small"
            onPress={onMenu}
          >
            <IconMenu />
          </IconButton>
          <TextStrong>{title}</TextStrong>
          <IconButton
            aria-label="New chat"
            variant="subtle"
            size="small"
            onPress={onNewChat}
          >
            <IconPlusCircle />
          </IconButton>
        </div>
        <Search aria-label="Search chats" placeholder="Search" />
        <div className="ai-sidebar-list">{children}</div>
      </div>
      {footer && <div className="ai-sidebar-footer">{footer}</div>}
    </aside>
  );
}

/** Figma: "AI Chatbot" (4331:7191). Sidebar, conversation and chat box together. */
export type AIChatbotProps = DivProps & {
  sidebar?: ReactNode;
  /** The AIChatBox. */
  chatBox?: ReactNode;
};
export function AIChatbot({
  sidebar,
  chatBox,
  className,
  children,
  ...props
}: AIChatbotProps) {
  return (
    <div {...props} className={clsx(className, "ai-chatbot")}>
      {sidebar}
      <div className="ai-chatbot-main">
        <div className="ai-chatbot-conversation">{children}</div>
        {chatBox}
      </div>
    </div>
  );
}
