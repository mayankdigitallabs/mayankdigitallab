export type InstagramPost = {
  id: string;
  image: string | null;
  gradient: string;
  caption: string;
  postUrl: string;
};

export const instagramHandle = "mayankdigitallabs";
export const instagramProfileUrl = "https://www.instagram.com/mayankdigitallabs/";

// To add a real Instagram post:
// 1. Drop the screenshot into /public/instagram/ (e.g. post-1.jpg)
// 2. Set `image` to "/instagram/post-1.jpg" (replaces the gradient placeholder)
// 3. Set `postUrl` to the full https://www.instagram.com/p/SHORTCODE/ URL
export const instagramPosts: InstagramPost[] = [
  {
    id: "post-1",
    image: null,
    gradient: "from-orange-500 via-amber-500 to-yellow-400",
    caption: "SEO playbook: how we lifted a Gurugram client's organic traffic by 250% in 90 days.",
    postUrl: instagramProfileUrl,
  },
  {
    id: "post-2",
    image: null,
    gradient: "from-pink-500 via-rose-500 to-orange-400",
    caption: "Google Ads tip of the week: the keyword match type combo that cut a client's CPL by 40%.",
    postUrl: instagramProfileUrl,
  },
  {
    id: "post-3",
    image: null,
    gradient: "from-fuchsia-500 via-pink-500 to-amber-400",
    caption: "Behind the scenes from a strategy call with a real estate client in Noida.",
    postUrl: instagramProfileUrl,
  },
  {
    id: "post-4",
    image: null,
    gradient: "from-indigo-500 via-purple-500 to-pink-400",
    caption: "AI agents for sales follow-up: the n8n workflow we ship with every client.",
    postUrl: instagramProfileUrl,
  },
  {
    id: "post-5",
    image: null,
    gradient: "from-sky-500 via-cyan-500 to-amber-400",
    caption: "Website redesign case study: 5x conversion lift for a coaching brand.",
    postUrl: instagramProfileUrl,
  },
  {
    id: "post-6",
    image: null,
    gradient: "from-emerald-500 via-teal-500 to-cyan-400",
    caption: "Meta Ads breakdown: the creative format winning right now for D2C brands in India.",
    postUrl: instagramProfileUrl,
  },
];
