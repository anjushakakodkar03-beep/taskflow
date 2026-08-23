const VERCEL_ORIGIN = "https://taskflow-red-seven-65.vercel.app";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    const targetUrl =
      VERCEL_ORIGIN + url.pathname + url.search;

    const response = await fetch(targetUrl, {
      cf: {
        cacheEverything: true,
        cacheTtl: 60
      }
    });

    return response;
  }
};
