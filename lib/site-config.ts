// Replace `telegramBaseUrl` with your branded Telegram username/bot once ready (e.g. https://t.me/pocketease)
const telegramBaseUrl = "https://t.me/vmuthdev";

export const siteConfig = {
  brandEn: "Pocket Ease",
  brandKm: "ហោប៉ាវ ធូរ",
  telegramLabel: "Pocket Ease Telegram",
  links: {
    telegram: telegramBaseUrl,
    telegramPos: `${telegramBaseUrl}?text=Hi%20Pocket%20Ease%20team%2C%20I%27d%20like%20to%20learn%20more%20about%20Pocket%20POS%20early%20access.`,
    telegramHire: `${telegramBaseUrl}?text=Hi%20Pocket%20Ease%20team%2C%20we%20have%20a%20project%20idea%20we%27d%20like%20to%20discuss.`,
    pocketPos: "https://pos.pocket-ease.com/",
  },
  year: 2026,
} as const;
