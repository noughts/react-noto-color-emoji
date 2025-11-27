# react-noto-color-emoji

React component for displaying Google Noto Color Emoji SVG images.

## Installation

```bash
npm install react-noto-color-emoji
```

## Usage

```tsx
import { NotoColorEmoji } from "react-noto-color-emoji";

function App() {
  return (
    <div>
      <NotoColorEmoji emoji="📅" size="22px" />
      <NotoColorEmoji emoji="🥹" size="44px" />
    </div>
  );
}
```

## Props

| Prop  | Type   | Description                       |
| ----- | ------ | --------------------------------- |
| emoji | string | The emoji character to display    |
| size  | string | CSS size value (e.g., "22px")     |

## License

MIT
