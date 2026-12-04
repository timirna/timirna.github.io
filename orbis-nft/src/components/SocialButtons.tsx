import { Github, Mail, Twitter } from "lucide-react";

export const socials = [
  { label: "Mail", href: "mailto:hello@orbis.nft", Icon: Mail },
  { label: "Twitter", href: "#", Icon: Twitter },
  { label: "Github", href: "#", Icon: Github },
] as const;

/** Three 56×56 liquid-glass icon buttons. */
export function SocialButtons({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="liquid-glass flex h-14 w-14 items-center justify-center rounded-[1rem] transition-colors hover:bg-white/10"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
