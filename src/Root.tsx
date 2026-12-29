import React from "react";
import { Composition } from "remotion";
import { SupabaseExplainer, VIDEO_FPS, VIDEO_FRAMES, VIDEO_HEIGHT, VIDEO_WIDTH } from "./SupabaseExplainer";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="SupabaseExplainer"
      component={SupabaseExplainer}
      durationInFrames={VIDEO_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      defaultProps={{ preview: false }}
    />
  </>
);
