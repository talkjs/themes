import {
  html,
  getPhotoUrlWithFallback,
  TranslationAttribution,
} from "@talkjs/web-components";
import type {
  AfterMessagesProps,
  TypingSnapshot,
} from "@talkjs/web-components";

/**
 * AfterMessages is rendered inside the message list container, after the last message.
 */
export function AfterMessages({ common }: AfterMessagesProps) {
  // The message list uses column-reverse, so the first element appears at the bottom.
  return html`
    <${TranslationToggle} common=${common} />
    <${TypingIndicator} common=${common} />
  `;
}

function TranslationToggle({ common }: AfterMessagesProps) {
  const { showTranslationToggle, translationEnabled } = common;
  if (!showTranslationToggle && !translationEnabled) return null;

  return html`
    <div className="t-translation-box">
      ${translationEnabled &&
      html`
        <${TranslationAttribution} t=${common.t} />
      `}
      ${showTranslationToggle &&
      html`
        <button
          type="button"
          className="t-translation-toggle"
          onClick=${() =>
            common.chatbox.setTranslationEnabled(!translationEnabled)}
        >
          ${translationEnabled
            ? common.t.DISABLE_TRANSLATION
            : common.t.ENABLE_TRANSLATION}
        </button>
      `}
    </div>
  `;
}

function TypingIndicator({ common }: AfterMessagesProps) {
  const { typing, theme } = common;
  if (!typing.many && typing.users.length === 0) return null;

  const { Avatar } = theme;
  const avatars = typing.many
    ? html`
        <div className="t-theme-avatar">5+</div>
      `
    : typing.users.slice(0, 2).map(
        (user) => html`
          <${Avatar}
            key=${user.id}
            photoUrl=${getPhotoUrlWithFallback(user)}
            common=${common}
          />
        `,
      );

  return html`
    <div
      className="t-theme-after-messages"
      t-many=${String(typing.many)}
      aria-label=${makeAriaLabel(typing)}
    >
      <div className="t-typing-avatars" aria-hidden="true">
        ${avatars}
        ${!typing.many &&
        typing.users.length > 2 &&
        html`
          <div className="t-theme-avatar">+${typing.users.length - 2}</div>
        `}
      </div>

      <div className="t-typing-bubble">
        <div className="t-typing-animation">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  `;
}

function makeAriaLabel(typing: TypingSnapshot) {
  if (typing.many) {
    return "Several people are typing";
  }

  const { users } = typing;

  if (users.length === 1) {
    return `${users[0].name} is typing`;
  }

  if (users.length === 2) {
    return `${users[0].name} and ${users[1].name} are typing`;
  }

  return `${users[0].name}, ${users[1].name}, and ${
    users.length - 2
  } others are typing`;
}
