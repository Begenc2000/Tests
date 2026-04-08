Deno.serve(async (req) => {
  const url = new URL(req.url);

  // Verdiğin 5 videonun orijinal linkleri
  const videoLinks: Record<string, string> = {
    "/v1": "https://video.vxxxcdn.net/10088.mp4?st=2rhXFrsf4JAHiBMr31dRpA&e=1775673525",
    "/v2": "https://video.vxxxcdn.net/6526.mp4?st=fHrJrIpx1bMDnVB2i_v3Ng&e=1775675488",
    "/v3": "https://video.vxxxcdn.net/1528.mp4?st=9fpu3xxfw8XtyYOfBc6mEg&e=1775675661",
    "/v4": "https://video.vxxxcdn.net/2531.mp4?st=HzmLenAL4T7lE68IQFxXRw&e=1775675731",
    "/v5": "https://video.vxxxcdn.net/7862.mp4?st=JGslElZKtt3X_BOv_cnnlw&e=1775676040", // Dikkat: Bu m3u8 formatında
  };

  if (videoLinks[url.pathname]) {
    const targetUrl = videoLinks[url.pathname];
    
    try {
      const rangeHeader = req.headers.get("range");
      const fetchOptions: RequestInit = {};
      if (rangeHeader) {
        fetchOptions.headers = { "Range": rangeHeader };
      }

      const response = await fetch(targetUrl, fetchOptions);
      const responseHeaders = new Headers(response.headers);
      
      // CORS ve ileri/geri sarma izinleri
      responseHeaders.set("Access-Control-Allow-Origin", "*");
      responseHeaders.set("Accept-Ranges", "bytes");

      return new Response(response.body, {
        status: response.status,
        headers: responseHeaders,
      });
    } catch (error) {
      return new Response("Video sunucudan çekilemedi.", { status: 500 });
    }
  }

  // Ana Sayfayı (index.html) Göster
  try {
    const html = await Deno.readTextFile("./index.html");
    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=UTF-8" },
    });
  } catch {
    return new Response("index.html bulunamadı.", { status: 404 });
  }
});
