export default function CharacterGallery() {
  const pictures = [

    "/images/3d/portrait-branded.png",
    "/images/3d/dandelion-branded.png",
    "/images/3d/waterfall-branded.png",
    "/images/3d/cinematic-branded.png",
  ];

  return (
    <section style={{
      position:"relative",
      zIndex:1,
      maxWidth:1280,
      margin:"40px auto",
      padding:24,
      color:"#ffffff"
    }}>
      <h2 style={{color:"#ffffff",fontSize:32}}>
        3D Characters & Entertainment
      </h2>

      <p style={{color:"#dceaf5",fontSize:17}}>
        Request your own custom characters, creative artwork,
        mascots and entertainment designs for games, music,
        cover art, logos, websites and applications.
      </p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,250px),1fr))",
        gap:20,
        margin:"25px 0"
      }}>
        {pictures.map(src => (
          <img key={src} src={src}
            alt="Creative character artwork"
            style={{
              width:"100%",
              height:350,
              objectFit:"contain",
              background:"#10253b",
              borderRadius:16,
              border:"1px solid #36536c"
            }}
          />
        ))}
      </div>

      <a href="/contact" style={{
        display:"inline-block",
        background:"#0369a1",
        color:"#ffffff",
        padding:"15px 25px",
        borderRadius:10,
        textDecoration:"none",
        fontWeight:700
      }}>
        Request Your Own Character →
      </a>
    </section>
  );
}
