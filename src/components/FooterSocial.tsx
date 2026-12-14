"use client";

import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { Tr } from "@/components/Tr";
import { useShop } from "@/components/ShopInfoProvider";
import { whatsappHref } from "@/lib/help";

const PILL =
  "inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 2h-3.2v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.1 6.1 0 1 0 5.2 6V8.7a7.6 7.6 0 0 0 4.4 1.4V6.9a4.4 4.4 0 0 1-4.4-4.4V2z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8h3.2z" />
    </svg>
  );
}

/** WhatsApp, Instagram, TikTok, Facebook and the shop's location as pills: each only when the shop has filled it in. */
export function FooterSocial() {
  const shop = useShop();
  if (!shop) return null;

  const whatsapp = shop.contact.whatsapp;
  if (!whatsapp && !shop.instagram_url && !shop.tiktok_url && !shop.facebook_url && !shop.location) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {whatsapp ? (
        <a href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer" className={PILL}>
          <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
        </a>
      ) : null}
      {shop.instagram_url ? (
        <a href={shop.instagram_url} target="_blank" rel="noopener noreferrer" className={PILL}>
          <InstagramIcon className="h-4 w-4" /> Instagram
        </a>
      ) : null}
      {shop.tiktok_url ? (
        <a href={shop.tiktok_url} target="_blank" rel="noopener noreferrer" className={PILL}>
          <TikTokIcon className="h-4 w-4" /> TikTok
        </a>
      ) : null}
      {shop.facebook_url ? (
        <a href={shop.facebook_url} target="_blank" rel="noopener noreferrer" className={PILL}>
          <FacebookIcon className="h-4 w-4" /> Facebook
        </a>
      ) : null}
      {shop.location ? (
        <Link href="/boutique" className={PILL}>
          <MapPin className="h-4 w-4" aria-hidden /> <Tr>Lieu</Tr>
        </Link>
      ) : null}
    </div>
  );
}
