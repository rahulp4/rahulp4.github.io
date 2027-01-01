/*
 * Keevia website settings: the only file you need to edit to change these links.
 *
 * After editing, push the site. Every button that uses a setting updates on every page.
 * Keep the quotes and the comma at the end of each line.
 */
window.KEEVIA_CONFIG = {

  // Dodo Payments checkout for Keevia Pro (live mode).
  // Keep "&redirect_url=https%3A%2F%2Fgetkeevia.com%2Fthanks%2F" at the end so buyers
  // land on the thanks page with their licence key.
  buyUrl: "https://checkout.dodopayments.com/buy/pdt_0NuDjJLBpNhZVV6EDkpCJ?quantity=1&redirect_url=https%3A%2F%2Fgetkeevia.com%2Fthanks%2F",

  // The Keevia.dmg for the website version, from GitHub Releases.
  // Tip: ".../releases/latest/download/Keevia.dmg" always gives the newest release
  // marked "Latest", so you don't need to edit this for each release.
  dmgUrl: "https://github.com/rahulp4/keevia-release/releases/download/v1.0.0-43/Keevia-v1.0.0-43.dmg",

  // Keevia on the Mac App Store.
  appStoreUrl: "https://apps.apple.com/app/keevia/id6838347451?mt=12",

  // Versions shown on the Acknowledgements page (getkeevia.com/acknowledgements/).
  // Replace each "[...]" with the exact value the current Keevia release uses, and update
  // them whenever a release changes a model file, llama.cpp or ZIPFoundation.
  // Both the website and Mac App Store versions use the same models and libraries.
  licensing: {
    embeddingGemmaCommit: "[pinned commit of ggml-org/embeddinggemma-2-GGUF]",
    gemma4Commit:         "[pinned commit of ggml-org/gemma-4-E2B-it-GGUF]",
    llamaCppCommit:       "[llama.cpp commit compiled into Keevia]",
    llamaCppCopyright:    "[Copyright line from llama.cpp's LICENSE at that commit, e.g. Copyright (c) 2023-2026 The ggml authors]",
    llamaCppVendored:     "[Third-party code compiled in with llama.cpp, with its licences, e.g. stb_image (MIT), miniaudio (MIT)]",
    zipFoundationVersion: "[ZIPFoundation version]",
    zipFoundationCopyright: "[Copyright line from ZIPFoundation's LICENSE, e.g. Copyright (c) 2017-2025 Thomas Zoechling]",
  },

};
