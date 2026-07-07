import { useState, useCallback } from "react";
import facebookIcon from "../../assets/icons/facebook.svg";
import xIcon from "../../assets/icons/twitter.svg";
import linkedinIcon from "../../assets/icons/linkedin.svg";
import emailIcon from "../../assets/icons/email.svg";
import linkIcon from "../../assets/icons/link.svg";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: < img src={facebookIcon} alt="Facebook" className="w-5 h-5" />
    },
  {
    label: "X",
    href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    icon: <img src={xIcon} alt="X" className="w-5 h-5" />
  },  
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
      icon: < img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5" />
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
      icon: < img src={emailIcon} alt="Email" className="w-7 h-7" />
    }
  ];

  const copyLink = useCallback(async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [url]);

  return (
    <div className="flex items-center gap-0">
      {shareLinks.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Partager sur ${s.label}`}
          className="p-1.5 cursor-pointer rounded-full text-[#0DA781] hover:scale-110 transition-transform duration-150"
        >
          {s.icon}
        </a>
      ))}

      {/* Copy link */}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copier le lien"
        className="p-1.5 cursor-pointer rounded-full text-[#0DA781] hover:scale-110 transition-transform duration-150"
      >
          < img src={linkIcon} alt="Link" className="w-5 h-5" />
      </button>

      {copied && (
        <span className="text-xs text-emerald-600 font-medium ml-1 animate-fade-in">
          Lien copié !
        </span>
      )}
    </div>
  );
}
