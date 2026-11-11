import debsPoster from "../assets/hero/debs-steven-poster.webp";
import debsLoop from "../assets/hero/debs-steven-loop.mp4";
import debsFull from "../assets/hero/debs-steven-full.mp4";
import ytMeet from "../assets/hero/yt-ufFXuOMHZtE.webp";
import ytAds from "../assets/hero/yt-V7ks3XgXJWU.webp";
import ytWebsite from "../assets/hero/yt-azxqmT5QLxo.webp";
import ytBudget from "../assets/hero/yt-sqR_x6i1T2Y.webp";
import ytCig from "../assets/hero/yt-M8HvRN2RM2I.webp";
import ytContent from "../assets/hero/yt-VIoV0cbvocY.webp";
import ytQuit from "../assets/hero/yt-0W_tBhAGA98.webp";

export const YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@CreativeIQdigitalmarketing";

/**
 * Hero arc frames: our own channel videos. They all autoplay muted (no player
 * UI) once the page has loaded; a click opens the full video with sound. `vertical` = a Short. Posters are
 * self-hosted crops of the YouTube thumbnails.
 */
export const HERO_ARC_FRAMES = [
  // Self-hosted (no YouTube): a muted loop on the card, the full video on click.
  { id: "debs", label: "DEBS Insurance", type: "local", src: debsPoster, loopSrc: debsLoop, fullSrc: debsFull, objectPosition: "72% 50%" },
  { id: "yt-meet", label: "Meet CreativeIQ", type: "youtube", youtubeId: "ufFXuOMHZtE", vertical: true, src: ytMeet },
  { id: "yt-ads", label: "Why ads don't convert", type: "youtube", youtubeId: "V7ks3XgXJWU", vertical: true, src: ytAds },
  { id: "yt-website", label: "Website as a salesperson", type: "youtube", youtubeId: "azxqmT5QLxo", vertical: true, src: ytWebsite },
  { id: "yt-budget", label: "3 budget questions", type: "youtube", youtubeId: "sqR_x6i1T2Y", vertical: true, src: ytBudget },
  { id: "yt-cig", label: "Clear Integrity Group", type: "youtube", youtubeId: "M8HvRN2RM2I", src: ytCig },
  { id: "yt-strategy", label: "Content strategy", type: "youtube", youtubeId: "VIoV0cbvocY", vertical: true, src: ytContent },
  { id: "yt-quit", label: "Why brands quit social", type: "youtube", youtubeId: "0W_tBhAGA98", vertical: true, src: ytQuit },
];
