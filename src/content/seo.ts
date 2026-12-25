export const COUPLE_SEO_KEYWORDS =
  "Rahul Ranjan Nayak | Ankita Behera | Pooja | Lucky | TCS | Optum | UHG | React | NextJS | Java | Teacher | Sanskrit | English | Science | Bhubaneswar | Jajpur";

export function formatCoupleImageAlt(description?: string): string {
  return description
    ? `${description} — ${COUPLE_SEO_KEYWORDS}`
    : COUPLE_SEO_KEYWORDS;
}
