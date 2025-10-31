"use client";

import Image from "next/image";

export function MasonryGallery() {
  const images = [
    require("@/media/CS-25-10-25--16.jpg"),
    require("@/media/CS-25-10-25--17.jpg"),
    require("@/media/CS-25-10-25--18.jpg"),
    require("@/media/DSC04614-Mejorado-NR.jpg"),
    require("@/media/DSC04634.jpg"),
    require("@/media/DSC04667.jpg"),
    require("@/media/DSC04711-Mejorado-NR.jpg"),
    require("@/media/DSC06125-Mejorado-NR.jpg"),
    require("@/media/DSC06133-Mejorado-NR.jpg"),
    require("@/media/DSC06162-Mejorado-NR.jpg"),
    require("@/media/DSC06177-Mejorado-NR.jpg"),
  ] as unknown as { src: string; width: number; height: number }[];

  return (
    <section className="section" id="galeria">
      <div className="container">
        <h2 className="gallery-title text-3xl md:text-5xl font-bold mb-12 uppercase font-mono tracking-wider">
          [ Gallery ]
        </h2>
        <div className="masonry">
          {images.map((img, i) => (
            <div key={i} className="masonry-item">
              <div className="card group cursor-pointer">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={img}
                    alt={`gallery-${i}`}
                    width={(img as any).width || 1600}
                    height={(img as any).height || 1067}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    quality={90}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
