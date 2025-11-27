export interface NotoColorEmojiProps {
  emoji: string;
  size: string;
}

export function NotoColorEmoji({ emoji, size }: NotoColorEmojiProps) {
  const codePoint = emoji.codePointAt(0);
  const unicode = codePoint?.toString(16);
  const src = `https://raw.githubusercontent.com/googlefonts/noto-emoji/main/svg/emoji_u${unicode}.svg`;

  return <img src={src} alt={emoji} style={{ width: size, height: size }} />;
}
