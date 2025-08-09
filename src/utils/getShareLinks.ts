// import { Copy, Twitter, Facebook, Linkedin } from "lucide-astro";

export function getShareLinks(url: string) {
  const encoded = encodeURIComponent(url);

  return [
    {
      label: "Twitter",
      icon: "",
      href: `https://twitter.com/intent/tweet?url=${encoded}`,
    },
    {
      label: "LinkedIn",
      icon: "",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
    },
    {
      label: "Facebook",
      icon: "",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
    },
    {
      label: "Copy",
      icon: "",
      isButton: true,
      action: "copy-url",
    },
  ];
}
