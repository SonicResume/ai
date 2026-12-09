const images = [
    "/images/creative/creative-01.png",
    "/images/creative/creative-02.png",
    "/images/creative/creative-03.png",
    "/images/creative/creative-04.png",
    "/images/creative/creative-05.png",
    "/images/creative/creative-06.png",
    "/images/creative/creative-07.png",
    "/images/creative/creative-08.png",
    "/images/creative/creative-09.png",
    "/images/creative/creative-10.png",
    "/images/creative/creative-11.png",
    "/images/creative/creative-12.png",
    "/images/creative/creative-13.png",
    "/images/creative/creative-14.png",
  ];



export default function CreativeGallery() {
  return (
    <section style={{
      position: "relative",
      zIndex: 1,
      maxWidth: 1280,
      margin: "50px auto",
      padding: 24,
      color: "#ffffff"
    }}>
      <h2 style={{color:"#ffffff",fontSize:32}}>
        Photography & Creative Images
      </h2>

      <p style={{color:"#dceaf5",fontSize:17}}>
        From imagination to production. Custom creative
        solutions for individuals, artists, entertainers
        and businesses.
      </p>



      <p style={{color:"#dceaf5",fontSize:16}}>
        Consistent character design across different backgrounds,
        lighting, environments and cinematic scenes. Ideal for
        music videos, entertainment, advertising, storytelling,
        games, websites and applications.
      </p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,230px),1fr))",
        gap:20,
        margin:"30px 0"
      }}>
        {images.map(src => (
          <div key={src} style={{
            background:"#10253b",
            border:"1px solid #36536c",
            borderRadius:16,
            padding:12
          }}>
            <img src={src} alt="Creative production sample"
              loading="lazy"
              style={{
                width:"100%",
                height:320,
                objectFit:"contain",
                borderRadius:10
              }}
            />
          </div>
        ))}
      </div>

      <a href="/contact" style={{
        display:"inline-block",
        padding:"15px 25px",
        background:"#0369a1",
        color:"#ffffff",
        borderRadius:10,
        fontWeight:700,
        textDecoration:"none"
      }}>
        Request Custom Production →
      </a>

    </section>
  );
}
