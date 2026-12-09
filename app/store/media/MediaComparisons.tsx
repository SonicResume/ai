const audio = [
  ["Corporate", "/audio/Corporate.flac"],
  ["Electronic", "/audio/Electronic.flac"],
  ["Lo-Fi", "/audio/Lo-Fi.mp3"],
  ["Hip-Hop", "/audio/hip-hop.mp3"],
  ["Echoes of Tomorrow", "/audio/Echoes of Tomorrow.mp3"],
  ["Sound Effects", "/sxf/sound effects.mp3"],
];

const videos = [
  ["Commercial Production", "/video/coffee.mp4"],
  ["Creative Video Production", "/video/parrrot.mp4"],
  ["Professional Production", "/video/LAWYER AT OFFICE AND WHITE HOUSE.mp4"],
];

export default function MediaComparisons({ type }: { type: "audio" | "video" }) {
  return (
    <section style={{
      position: "relative",
      zIndex: 1,
      maxWidth: 1280,
      margin: "40px auto",
      padding: "24px",
      color: "#ffffff"
    }}>
      {type === "audio" && <>
      <h2 style={{color: "#ffffff", fontSize: 30}}>
        Audio & Music Samples
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
        gap: 20,
        margin: "25px 0 45px"
      }}>
        {audio.map(([title, src]) => (
          <article key={src} style={{
            background: "#10253b",
            border: "1px solid #36536c",
            borderRadius: 16,
            padding: 20
          }}>
            <h3 style={{color: "#ffffff", marginBottom: 16}}>
              {title}
            </h3>
            <audio controls preload="none" src={src}
              style={{width: "100%"}} />
          </article>
        ))}
      </div>

      </>}
      {type === "video" && <>
      <h2 style={{color: "#ffffff", fontSize: 30}}>
        Video Production Samples
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        gap: 20,
        marginTop: 25
      }}>
        {videos.map(([title, src]) => (
          <article key={src} style={{
            background: "#10253b",
            border: "1px solid #36536c",
            borderRadius: 16,
            padding: 20
          }}>
            <video controls playsInline preload="none"
              src={src} style={{
                width: "100%",
                aspectRatio: "16/9",
                objectFit: "contain",
                borderRadius: 10,
                background: "#000"
              }} />
            <h3 style={{color: "#ffffff", marginTop: 16}}>
              {title}
            </h3>
          </article>
        ))}
      </div>
    </>}
    </section>
  );
}
