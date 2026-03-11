import axios from "axios";
import * as cheerio from "cheerio";

export interface MarketRate {
  channel: string;
  postText: string;
  postDate: string | null;
  usd: number | null;
  eur: number | null;
}

function normalizeArabicDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
}

function extractNumberAfterLabel(text: string, labels: string[]): number | null {
  const normalized = normalizeArabicDigits(text).replace(/,/g, ".");

  for (const label of labels) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`${escaped}\\s*[^\\d]{0,10}(\\d+(?:\\.\\d+)?)`, "i");
    const match = normalized.match(regex);

    if (match?.[1]) {
      const value = Number(match[1]);
      if (!Number.isNaN(value)) return value;
    }
  }

  return null;
}

export async function fetchLatestDollarLyPost(): Promise<MarketRate> {
  const channel = "dollar_ly";
  const url = `https://t.me/s/${channel}`;

  const response = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      "Accept-Language": "ar,en;q=0.9",
    },
    timeout: 20000,
  });

  const $ = cheerio.load(response.data);

  const posts = $(".tgme_widget_message_wrap");
  if (!posts.length) {
    throw new Error("No Telegram posts found");
  }

  const lastPost = posts.last();

  const postText = lastPost.find(".tgme_widget_message_text").text().trim();

  const postDate =
    lastPost.find(".tgme_widget_message_date time").attr("datetime") ||
    lastPost.find("time").attr("datetime") ||
    null;

  const usd = extractNumberAfterLabel(postText, ["دولار", "دولار 💵", "USD"]);
  const eur = extractNumberAfterLabel(postText, ["يورو", "يورو 💶", "EUR"]);

  return {
    channel,
    postText,
    postDate,
    usd,
    eur,
  };
}