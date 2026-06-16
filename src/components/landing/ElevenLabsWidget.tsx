import { useEffect } from "react";

const SCRIPT_SRC = "https://unpkg.com/@elevenlabs/convai-widget-embed";

interface ElevenLabsWidgetProps {
  agentId: string;
  mode?: "floating";
}

export function ElevenLabsWidget({ agentId, mode }: ElevenLabsWidgetProps) {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.type = "text/javascript";
    document.body.appendChild(s);
  }, []);

  return (
    // @ts-expect-error custom element
    <elevenlabs-convai agent-id={agentId} mode={mode}></elevenlabs-convai>
  );
}
