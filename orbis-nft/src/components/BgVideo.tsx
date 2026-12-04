type Props = { src: string; className?: string };

/** Looping, muted, autoplaying background video. */
export function BgVideo({ src, className = "absolute inset-0 h-full w-full object-cover" }: Props) {
  return <video className={className} src={src} autoPlay loop muted playsInline />;
}
