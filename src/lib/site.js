import { siteConfig } from "@/config/site";
import { siteSchema } from "./schemas";
import { parse } from "./validate";

export const site = parse(siteSchema, siteConfig, "src/config/site.js");
