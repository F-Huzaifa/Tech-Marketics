import canva from "@/assets/tools/canva-logo.svg?url";
import figma from "@/assets/tools/figma-logo.svg?url";
import ga4 from "@/assets/tools/ga4-logo.svg?url";
import googleAds from "@/assets/tools/googleads-logo.svg?url";
import hubspot from "@/assets/tools/hubspot-logo.svg?url";
import instagram from "@/assets/tools/instagram-logo.svg?url";
import linkedin from "@/assets/tools/linkedin-logo.svg?url";
import mailchimp from "@/assets/tools/mailchimp-logo.svg?url";
import meta from "@/assets/tools/meta-logo.svg?url";
import openai from "@/assets/tools/openai-logo.svg?url";
import searchConsole from "@/assets/tools/searchconsole-logo.svg?url";
import semrush from "@/assets/tools/semrush-logo.svg?url";
import shopify from "@/assets/tools/shopify-logo.svg?url";
import tiktok from "@/assets/tools/tiktok-logo.svg?url";
import wordpress from "@/assets/tools/wordpress-logo.svg?url";
import youtube from "@/assets/tools/youtube-logo.svg?url";

export const tools = [
  { name: "Google Ads", tag: "Paid Search", logo: googleAds },
  { name: "Meta", tag: "Social Ads", logo: meta },
  { name: "WordPress", tag: "Websites", logo: wordpress },
  { name: "Semrush", tag: "SEO Research", logo: semrush },
  { name: "HubSpot", tag: "CRM & Automation", logo: hubspot },
  { name: "Google Analytics 4", tag: "Analytics", logo: ga4 },
  { name: "Search Console", tag: "SEO Health", logo: searchConsole },
  { name: "Shopify", tag: "E-commerce", logo: shopify },
  { name: "Instagram", tag: "Social Growth", logo: instagram },
  { name: "YouTube", tag: "Video Marketing", logo: youtube },
  { name: "LinkedIn", tag: "B2B Marketing", logo: linkedin },
  { name: "TikTok", tag: "Short-form Video", logo: tiktok },
  { name: "ChatGPT", tag: "AI Content", logo: openai },
  { name: "Canva", tag: "Creative Design", logo: canva },
  { name: "Figma", tag: "UI/UX Design", logo: figma },
  { name: "Mailchimp", tag: "Email Marketing", logo: mailchimp },
] as const;

export type ToolName = (typeof tools)[number]["name"];
