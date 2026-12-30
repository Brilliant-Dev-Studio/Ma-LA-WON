"use client";
import { useRef } from "react";
import {
  MediaPlayer,
  MediaProvider,
  type MediaPlayerInstance,
} from "@vidstack/react";
import {
  DefaultVideoLayout,
  defaultLayoutIcons,
} from "@vidstack/react/player/layouts/default";
import "@vidstack/react/player/styles/default/theme.css";
import "@vidstack/react/player/styles/default/layouts/video.css";
import styles from "./overview.module.css";

export default function Trailer({
  title,
  id,
  onError,
  onEnded,
}: {
  title: string;
  id: string;
  onError: () => void;
  onEnded: () => void;
}) {
  // This component mounts only after the user presses Watch course trailer.
  const player = useRef<MediaPlayerInstance>(null);
  const requested = useRef(false);
  return (
    <MediaPlayer
      className={styles.trailer}
      title={title + " course trailer"}
      src={"/trailers/" + id + ".mp4"}
      ref={player}
      onCanPlay={() => {
        if (requested.current) return;
        requested.current = true;
        player.current?.play().catch(() => player.current?.el?.focus());
      }}
      playsInline
      onError={onError}
      onEnded={onEnded}
    >
      <MediaProvider />
      <DefaultVideoLayout icons={defaultLayoutIcons} />
    </MediaPlayer>
  );
}
