import type { wedding } from "@/config/wedding";

export type WeddingConfig = typeof wedding;
export type CoupleNames = WeddingConfig["couple"];
export type WeddingDate = WeddingConfig["date"];
