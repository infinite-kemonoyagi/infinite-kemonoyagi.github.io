const youtube_channel_ID = "UCg57WP6hfQY8B9A-k6gIaDw";
const youtube_req_url = "https://www.youtube.com/feeds/videos.xml?channel_id=";

window.addEventListener("DOMContentLoaded", () =>
{
  try
  {
    $.getJSON("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(youtube_req_url) + youtube_channel_ID, function(data) {
        const link = data.items[0].link;
        const id = link.substr(link.indexOf("=")+1);

        const youtube_video_div = document.getElementById("last-youtube-video-frame");
        youtube_video_div.setAttribute("src", "https://youtube.com/embed/"+ id + "?controls=0&showinfo=0&rel=0");
    });
  }
  catch(_)
  {
    console.warn("no internet connection");
  }
});
