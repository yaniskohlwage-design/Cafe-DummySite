import { BentoCell, BentoGrid, ContainerScale, ContainerScroll } from "@/components/blocks/hero-gallery-scroll-animation"

const IMAGES = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=800&auto=format&fit=crop",
]

export default function HeroCoffee() {
  return (
    <ContainerScroll className="h-[220vh]">
      <BentoGrid id="hero-bento" className="sticky left-0 top-0 z-0 h-screen w-full p-3">
        {IMAGES.map((imageUrl, index) => (
          <BentoCell
            key={index}
            className="overflow-hidden rounded-2xl"
          >
            <img
              className="size-full object-cover object-center"
              src={imageUrl}
              alt=""
            />
          </BentoCell>
        ))}
      </BentoGrid>

      <ContainerScale className="relative z-10 text-center px-6" style={{ top: "54%" }}>
        <h1 className="text-6xl md:text-7xl font-bold tracking-tighter" style={{ color: "#2C1A0E" }}>
          Kontur Kaffee
        </h1>
        <p className="mt-4 max-w-xl text-xl font-light" style={{ color: "rgba(44,26,14,0.7)" }}>
          Specialty Coffee aus dem Herzen des Schanzenviertels.
        </p>
      </ContainerScale>
    </ContainerScroll>
  )
}
