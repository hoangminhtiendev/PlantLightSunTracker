// When the app is live on Google Play, change false to true.
const APP_IS_LIVE = false;

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.bom.plantlightsuntracker";

if (APP_IS_LIVE) {
  document.querySelectorAll(".cta").forEach((label) => {
    const link = document.createElement("a");
    link.className = "cta";
    link.href = PLAY_URL;
    link.textContent = label.dataset.live;
    label.replaceWith(link);
  });
}
