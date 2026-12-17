import "react";

// Le enseña a TypeScript la etiqueta del widget de ElevenLabs.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { "agent-id"?: string };
    }
  }
}
