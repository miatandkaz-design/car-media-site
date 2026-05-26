import type { Locale } from "./types";
import type { LocalizedText } from "@/lib/parts/types";
import type { CarSiteCategory } from "@/lib/car-sites/types";
import {
  categories,
  carModels,
  manufacturers,
  type Category,
  type CarModel,
  type Manufacturer,
} from "@/lib/data";

export function t(text: LocalizedText, locale: Locale): string {
  return locale === "en" ? text.en : text.ja;
}

const siteCategoryNamesEn: Record<string, string> = {
  suspension: "Coilovers",
  "chassis-other": "Chassis (other)",
  "intake-exhaust": "Intake & exhaust",
  seats: "Seats",
  ecu: "ECU",
  oil: "Engine oil",
  reinforcement: "Chassis & reinforcement",
};

const categoryNamesEn: Record<string, string> = {
  exhaust: "Exhaust",
  suspension: "Coilovers",
  "chassis-other": "Chassis (other)",
  intake: "Intake",
  electronics: "Electronics",
  cooling: "Cooling",
  "forced-induction": "Forced induction",
  engine: "Engine",
  oil: "Oil",
  wheels: "Wheels",
  seats: "Seats",
};

const carNamesEn: Record<string, string> = {
  "nd-roadster": "Mazda MX-5 (ND)",
  gr86: "Toyota GR86",
  brz: "Subaru BRZ",
  "swift-sport": "Suzuki Swift Sport",
  civic: "Honda Civic",
};

const manufacturerNamesEn: Record<string, string> = {
  mazda: "Mazda",
  toyota: "Toyota",
  subaru: "Subaru",
  suzuki: "Suzuki",
  honda: "Honda",
};

export function getCategoryName(category: Category, locale: Locale): string {
  return locale === "en"
    ? (categoryNamesEn[category.slug] ?? category.name)
    : category.name;
}

export function getSiteCategoryName(
  category: CarSiteCategory,
  locale: Locale,
): string {
  return locale === "en"
    ? (siteCategoryNamesEn[category.slug] ?? category.name)
    : category.name;
}

export function getCarModelName(car: CarModel, locale: Locale): string {
  return locale === "en" ? (carNamesEn[car.slug] ?? car.name) : car.name;
}

export function getManufacturerName(m: Manufacturer, locale: Locale): string {
  return locale === "en"
    ? (manufacturerNamesEn[m.slug] ?? m.name)
    : m.name;
}
