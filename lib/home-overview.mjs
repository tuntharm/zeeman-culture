import { load } from "cheerio";
import { renderHomeCaseCards } from "./case-views.mjs";

export function composeHomeOverview(homeHtml) {
  const home = load(homeHtml);
  const rail = home("[data-cases-rail]");
  if (!rail.length) return homeHtml;
  rail.find(".case-card").remove();
  rail.find(".home-cases__all").before(renderHomeCaseCards());
  return home.html();
}
