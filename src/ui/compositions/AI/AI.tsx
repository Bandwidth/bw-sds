import clsx from "clsx";
import { useMediaQuery } from "hooks";
import {
  IconArrowUp,
  IconCheck,
  IconCopy,
  IconFigma,
  IconMenu,
  IconMessageCircle,
  IconPlusCircle,
  IconSearch,
} from "icons";
import { IconButton, Search, Textarea } from "primitives";
import {
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnchorOrButton } from "utils";
import "./ai.css";

/**
 * AI chat organisms (Figma: Organisms > Sections > AI and AI Chat).
 *
 * All seven are presentational. Messages, code and the list of chats come in
 * through props and children; nothing here calls a model or a network.
 */

export type AIChatbotDevice = "desktop" | "mobile";

const AIChatbotDeviceContext = createContext<AIChatbotDevice | null>(null);

/* ---------- AI Chat Box ---------- */

export type AIChatBoxProps = Omit<
  ComponentPropsWithoutRef<"form">,
  "onSubmit" | "onChange" | "children" | "defaultValue"
> & {
  /** The message text, when the parent controls it. */
  value?: string;
  /** The starting message text, when the box keeps its own. */
  defaultValue?: string;
  /** Called with the new text on every edit. */
  onChange?: (value: string) => void;
  /** Called with the text when the user sends it (the send button or Enter). */
  onSubmit?: (message: string) => void;
  placeholder?: string;
  /** Buttons shown to the left of the send button (attach, code, dictate). */
  actions?: ReactNode;
  isDisabled?: boolean;
  /** Accessible name of the text field. Defaults to the placeholder. */
  "aria-label"?: string;
};

/**
 * The message input of a chat: a text field, optional action buttons and a
 * send button. Figma `State=Default` is the empty box (send disabled);
 * `State=Active` is the box holding text (send enabled). Enter sends,
 * Shift+Enter adds a line.
 */
export function AIChatBox({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  placeholder = "What would you like to know?",
  actions,
  isDisabled = false,
  className,
  "aria-label": ariaLabel,
  ...props
}: AIChatBoxProps) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const message = value ?? ownValue;
  const canSend = !isDisabled && message.trim() !== "";

  const change = (next: string) => {
    if (value === undefined) setOwnValue(next);
    onChange?.(next);
  };

  const send = () => {
    if (!canSend) return;
    onSubmit?.(message);
    change("");
  };

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  };

  return (
    <form
      {...props}
      className={clsx(
        className,
        "ai-chat-box",
        `ai-chat-box-state-${canSend ? "active" : "default"}`,
      )}
      onSubmit={onFormSubmit}
    >
      <Textarea
        className="ai-chat-box-input"
        aria-label={ariaLabel ?? placeholder}
        disabled={isDisabled}
        onChange={(event) => change(event.currentTarget.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        rows={1}
        value={message}
      />
      <div className="ai-chat-box-footer">
        <div className="ai-chat-box-actions">{actions}</div>
        <IconButton
          aria-label="Send"
          isDisabled={!canSend}
          size="small"
          type="submit"
          variant="primary"
        >
          <IconArrowUp size="20" />
        </IconButton>
      </div>
    </form>
  );
}

/* ---------- AI Chat -> User message ---------- */

export type AIChatUserMessageProps = ComponentPropsWithoutRef<"div">;

/** A message the user sent. Sits on the right of an `AIConversation`. */
export function AIChatUserMessage({
  className,
  children,
  ...props
}: AIChatUserMessageProps) {
  return (
    <div
      aria-label="Your message"
      role="group"
      {...props}
      className={clsx(className, "ai-chat-user-message")}
    >
      {typeof children === "string" ? <p>{children}</p> : children}
    </div>
  );
}

/* ---------- AI Chat -> Chat Response ---------- */

export type AIChatResponseProps = ComponentPropsWithoutRef<"div"> & {
  /** The mark shown beside the reply. Defaults to the icon in Figma. */
  icon?: ReactNode;
};

/** A reply from the assistant: its mark and the reply text. */
export function AIChatResponse({
  className,
  children,
  icon = <IconFigma size="20" />,
  ...props
}: AIChatResponseProps) {
  return (
    <div
      aria-label="Assistant message"
      role="group"
      {...props}
      className={clsx(className, "ai-chat-response")}
    >
      <span className="ai-chat-response-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="ai-chat-response-content">
        {typeof children === "string" ? <p>{children}</p> : children}
      </div>
    </div>
  );
}

/* ---------- AI Chat -> Code Block ---------- */

/** The plain text of a node, so code passed as elements can be counted and copied. */
function textOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

const COPIED_MESSAGE_MS = 2000;

export type AIChatCodeBlockProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** The code, as plain text. It shows in one colour. */
  code?: string;
  /**
   * The language of the code, such as "typescript". It is set on the code
   * element as `language-…` for a highlighter to read; nothing is coloured here.
   */
  language?: string;
  /**
   * Code that is already highlighted, in place of `code` (the Figma `Code`
   * slot). Elements with highlight.js class names (`hljs-keyword`,
   * `hljs-string`, `hljs-title`, `hljs-number`, `hljs-attr`, `hljs-comment`)
   * take the Figma colours. Ignored when `code` is given.
   */
  children?: ReactNode;
  /** Shows the copy button. On unless set to false. */
  copyButton?: boolean;
  /** Accessible name of the scrolling code area. */
  "aria-label"?: string;
};

/**
 * A block of code inside a conversation: numbered lines, the code, and a
 * button that copies it. Long lines scroll sideways so the numbers stay true.
 */
export function AIChatCodeBlock({
  className,
  code,
  language,
  children,
  copyButton = true,
  "aria-label": ariaLabel = "Code",
  ...props
}: AIChatCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const content = code ?? children;
  const text = textOf(content).replace(/\n$/, "");
  const lineNumbers = text
    .split("\n")
    .map((_, index) => index + 1)
    .join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MESSAGE_MS);
  };

  return (
    <div {...props} className={clsx(className, "ai-chat-code-block")}>
      <div className="ai-chat-code-block-line-numbers" aria-hidden="true">
        {lineNumbers}
      </div>
      {/* Focusable so the keyboard can scroll long lines. */}
      <pre
        aria-label={ariaLabel}
        className="ai-chat-code-block-code"
        role="region"
        tabIndex={0}
      >
        <code className={language && `language-${language}`}>{content}</code>
      </pre>
      {copyButton && (
        <IconButton
          aria-label={copied ? "Copied" : "Copy"}
          className="ai-chat-code-block-copy"
          onPress={copy}
          size="small"
          variant="neutral"
        >
          {copied ? <IconCheck size="20" /> : <IconCopy size="20" />}
        </IconButton>
      )}
      <span className="ai-visually-hidden" role="status">
        {copied ? "Copied to clipboard." : ""}
      </span>
    </div>
  );
}

/* ---------- AI -> Conversation ---------- */

export type AIConversationProps = ComponentPropsWithoutRef<"div">;

/**
 * The messages of one chat, oldest first: `AIChatUserMessage`,
 * `AIChatResponse` and `AIChatCodeBlock` as children. Screen readers hear
 * messages as they are added.
 */
export function AIConversation({ className, ...props }: AIConversationProps) {
  return (
    <div
      aria-label="Chat messages"
      aria-relevant="additions"
      role="log"
      {...props}
      className={clsx(className, "ai-conversation")}
    />
  );
}

/* ---------- AI Sidebar ---------- */

export type AISidebarItemProps = {
  children?: ReactNode;
  /** Marks the chat that is open. */
  isSelected?: boolean;
  /** Makes the item a link. Without it the item is a button. */
  href?: string;
  onPress?: () => void;
  className?: string;
};

/** One chat in the list of an `AISidebar`. */
export function AISidebarItem({
  children,
  isSelected = false,
  href,
  onPress,
  className,
}: AISidebarItemProps) {
  const classNames = clsx(
    className,
    "ai-sidebar-item-action",
    isSelected && "ai-sidebar-item-selected",
  );
  return (
    <li className="ai-sidebar-item">
      {href ? (
        <AnchorOrButton
          aria-current={isSelected ? "page" : undefined}
          className={classNames}
          href={href}
          onPress={onPress}
        >
          {children}
        </AnchorOrButton>
      ) : (
        <AnchorOrButton
          aria-current={isSelected ? "true" : undefined}
          className={classNames}
          onPress={onPress}
        >
          {children}
        </AnchorOrButton>
      )}
    </li>
  );
}

export type AISidebarProps = Omit<
  ComponentPropsWithoutRef<"aside">,
  "title"
> & {
  /** The name at the top of the sidebar. */
  title: string;
  /** The heading above the list of chats. */
  listHeading?: string;
  /** The chats, as `AISidebarItem` elements. */
  children?: ReactNode;
  /** The avatar at the bottom, beside `accountName`. */
  avatar?: ReactNode;
  /** The signed-in account shown at the bottom. */
  accountName?: string;
  searchPlaceholder?: string;
  /** Called with the search text on every edit. */
  onSearch?: (search: string) => void;
  /** Called when the user presses the new chat button. */
  onNewChat?: () => void;
  /**
   * Shows only the top row, with search and chats buttons added to it. This
   * is how the sidebar looks in the mobile `AIChatbot`. Leave it unset to let
   * the menu button open and close the sidebar.
   */
  collapsed?: boolean;
  /** The starting state when `collapsed` is unset. */
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

/**
 * The side of the chatbot: its name, a new chat button, a search field, the
 * list of chats and the signed-in account.
 */
export function AISidebar({
  title,
  listHeading = "Chats",
  children,
  avatar,
  accountName,
  searchPlaceholder = "Search",
  onSearch,
  onNewChat,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  className,
  ...props
}: AISidebarProps) {
  const device = useContext(AIChatbotDeviceContext);
  const [ownCollapsed, setOwnCollapsed] = useState(
    defaultCollapsed ?? device === "mobile",
  );
  const [focusSearch, setFocusSearch] = useState(false);
  const isCollapsed = collapsed ?? ownCollapsed;
  const bodyId = useId();
  const listHeadingId = useId();

  const setCollapsed = (next: boolean, andFocusSearch = false) => {
    setFocusSearch(andFocusSearch);
    if (collapsed === undefined) setOwnCollapsed(next);
    onCollapsedChange?.(next);
  };

  return (
    <aside
      aria-label={title}
      {...props}
      className={clsx(
        className,
        "ai-sidebar",
        isCollapsed && "ai-sidebar-collapsed",
      )}
    >
      <div className="ai-sidebar-main">
        <div className="ai-sidebar-header">
          <IconButton
            aria-controls={isCollapsed ? undefined : bodyId}
            aria-expanded={!isCollapsed}
            aria-label="Chat list"
            className="ai-sidebar-action"
            onPress={() => setCollapsed(!isCollapsed)}
            size="small"
            variant="subtle"
          >
            <IconMenu size="24" />
          </IconButton>
          <h2 className="ai-sidebar-title">{title}</h2>
          {isCollapsed && (
            <>
              <IconButton
                aria-label="Search chats"
                className="ai-sidebar-action"
                onPress={() => setCollapsed(false, true)}
                size="small"
                variant="subtle"
              >
                <IconSearch size="24" />
              </IconButton>
              <IconButton
                aria-label="Show chats"
                className="ai-sidebar-action"
                onPress={() => setCollapsed(false)}
                size="small"
                variant="subtle"
              >
                <IconMessageCircle size="24" />
              </IconButton>
            </>
          )}
          <IconButton
            aria-label="New chat"
            className="ai-sidebar-action"
            onPress={onNewChat}
            size="small"
            variant="subtle"
          >
            <IconPlusCircle size="24" />
          </IconButton>
        </div>
        {!isCollapsed && (
          <div className="ai-sidebar-body" id={bodyId}>
            <Search
              aria-label="Search chats"
              autoFocus={focusSearch}
              onSearch={onSearch}
              placeholder={searchPlaceholder}
            />
            <nav className="ai-sidebar-chats" aria-labelledby={listHeadingId}>
              <h3 className="ai-sidebar-list-heading" id={listHeadingId}>
                {listHeading}
              </h3>
              <ul className="ai-sidebar-list">{children}</ul>
            </nav>
          </div>
        )}
      </div>
      {!isCollapsed && (avatar || accountName) && (
        <div className="ai-sidebar-account">
          {avatar}
          {accountName && (
            <span className="ai-sidebar-account-name">{accountName}</span>
          )}
        </div>
      )}
    </aside>
  );
}

/* ---------- AI Chatbot ---------- */

export type AIChatbotProps = ComponentPropsWithoutRef<"section"> & {
  /**
   * The layout. Desktop puts the sidebar beside the conversation; mobile puts
   * it on top, collapsed to one row. Leave it unset to follow the screen
   * width.
   */
  device?: AIChatbotDevice;
  /** An `AISidebar`. */
  sidebar?: ReactNode;
  /** An `AIChatBox`, kept under the conversation. */
  chatBox?: ReactNode;
  /** An `AIConversation`. */
  children?: ReactNode;
};

/**
 * The whole chatbot section: an `AISidebar`, an `AIConversation` and an
 * `AIChatBox`. Give it a height and the conversation scrolls while the chat
 * box stays in place.
 */
export function AIChatbot({
  device,
  sidebar,
  chatBox,
  children,
  className,
  ...props
}: AIChatbotProps) {
  const { isMobile } = useMediaQuery();
  const layout: AIChatbotDevice = device ?? (isMobile ? "mobile" : "desktop");

  return (
    <AIChatbotDeviceContext.Provider value={layout}>
      <section
        aria-label="Chat conversation"
        {...props}
        className={clsx(className, "ai-chatbot", `ai-chatbot-device-${layout}`)}
      >
        {/* Keyed so the sidebar starts collapsed or open to suit the layout. */}
        <div className="ai-chatbot-sidebar" key={layout}>
          {sidebar}
        </div>
        <div className="ai-chatbot-main">
          <div className="ai-chatbot-conversation">{children}</div>
          {chatBox}
        </div>
      </section>
    </AIChatbotDeviceContext.Provider>
  );
}
