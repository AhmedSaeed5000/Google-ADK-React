// Doc: https://docs.copilotkit.ai/google-adk/voice ("Frontend"), verbatim.
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function VoicePage() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-voice"
      agent="voice-demo"
      useSingleEndpoint={false}
    >
      <CopilotChat />
    </CopilotKit>
  );
}
