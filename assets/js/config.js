/*
 * Keevia website settings: the only file you need to edit to change these links.
 *
 * After editing, push the site. Every button that uses a setting updates on every page.
 * Keep the quotes and the comma at the end of each line.
 */
window.KEEVIA_CONFIG = {

  // Dodo Payments checkout for Keevia Pro.
  // Keep "&redirect_url=https%3A%2F%2Fgetkeevia.com%2Fthanks%2F" at the end so buyers
  // land on the thanks page with their licence key.
  //
  // TEST MODE is on: the Buy buttons open Dodo's test checkout (test cards only, no real money).
  // To go back to real payments, delete the test line and remove the "//" from the live line.
  buyUrl: "https://test.checkout.dodopayments.com/buy/pdt_0Nu4Olp8O3ubx8M2kpHxX?quantity=1&redirect_url=https%3A%2F%2Fgetkeevia.com%2Fthanks%2F",
  // buyUrl: "https://checkout.dodopayments.com/buy/pdt_0NuDjJLBpNhZVV6EDkpCJ?quantity=1&redirect_url=https%3A%2F%2Fgetkeevia.com%2Fthanks%2F",

  // The Keevia.dmg for the website version, from GitHub Releases.
  // Tip: ".../releases/latest/download/Keevia.dmg" always gives the newest release
  // marked "Latest", so you don't need to edit this for each release.
  dmgUrl: "https://github.com/rahulp4/rahulp4.github.io/releases/download/v1.0.0-5/Keevia.dmg",

  // Keevia on the Mac App Store.
  appStoreUrl: "https://apps.apple.com/app/keevia/id6838347451?mt=12",

};
