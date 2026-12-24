import React from "react";

// Replace each example ID and title with the corresponding Gen Learning demo.
const DEMO_VIDEOS = [
  { title: "Example video 1", videoId: "M7lc1UVf-VE" },
  { title: "Example video 2", videoId: "aqz-KE-bpKQ" },
  { title: "Example video 3", videoId: "jNQXAC9IVRw" },
  { title: "Example video 4", videoId: "ysz5S6PUM-U" },
];

export function GenLearningDemos() {
  return (
    <section className="gen-demo-section" id="application-demos" aria-labelledby="application-demos-heading">
      <div className="container">
        <div className="gen-demo-content">
          <div>
            <h4 className="application-demos-heading">GEN LEARNING DEMO VIDEOS</h4>
          </div>
        </div>
        <div className="gen-demo-videos">
          {DEMO_VIDEOS.map((video) => (
            <article className="gen-demo-video" key={video.videoId}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                title={`${video.title} - example, not a Gen Learning demo`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div className="gen-demo-video-details">
                <p>{video.title}</p>
                <a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube <span className="visually-hidden">(opens in a new tab)</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
