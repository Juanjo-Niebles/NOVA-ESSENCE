import Script from "next/script";
import CerrarNova from "./CerrarNova";

// Nova, la asesora de voz y chat de NOVA ESSENCE (agente de ElevenLabs).
// El id del agente es público: va en NEXT_PUBLIC_ELEVENLABS_AGENT_ID.
export default function AsesoraVoz() {
  const agente = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
  if (!agente) return null;
  return (
    <>
      <elevenlabs-convai agent-id={agente}></elevenlabs-convai>
      <CerrarNova />
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed@0.34.0" strategy="lazyOnload" />
    </>
  );
}
