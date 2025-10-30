"use client"

import useEmblaCarousel from "embla-carousel-react"
import Image from "next/image"
import { useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
})

const services = [
  {
    title: "Pacote Semanal Plus* (4 banhos por mês)",
    description:
      "Inclui banho completo, 2 tosas higiênicas, corte de unhas, finalização com protetor térmico + leave-in, 1 hidratação.",
    imageUrl: "/imagens/banho1.jpg",
  },
  {
    title: "Pacote Semanal Premium* (4 banhos por mês)",
    description:
      "Inclui banho completo, 3 tosas higiênicas, corte de unhas, finalização com protetor térmico + leave-in, 2 hidratações.",
    imageUrl: "/imagens/pbanho.jpg",
  },
  {
    title: "Pacote Semanal Super Premium* (4 banhos por mês)",
    description:
      "Inclui banho completo, 4 tosas higiênicas, corte de unhas, finalização com protetor térmico + leave-in, 4 hidratações.",
    imageUrl: "/imagens/tosa1.jpg",
  },
  {
    title: "Pacote Quinzenal Simples* (2 banhos por mês)",
    description:
      "Inclui banho completo, 1 tosa higiênica, corte de unhas, finalização com protetor térmico + leave-in.",
    imageUrl: "/imagens/tosa2.jpg",
  },
  {
    title: "Pacote Quinzenal Plus* (2 banhos por mês)",
    description:
      "Inclui banho completo, 1 tosa higiênica, corte de unhas, finalização com protetor térmico + leave-in, 1 hidratação.",
    imageUrl: "/imagens/tossa4.webp",
  },
  {
    title: "Pacote Quinzenal Premium* (2 banhos por mês)",
    description:
      "Inclui banho completo, 2 tosas higiênicas, limpeza de ouvidos, corte de unhas, finalização com protetor térmico + leave-in, 2 hidratações.",
    imageUrl: "/imagens/dogtosa.webp",
  },
]

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section className={`${poppins.className} bg-white py-16`}>
      <div className="container mx-auto px-4 relative">
        <h2 className="text-4xl font-semibold text-center pt-2 mb-12 text-pink-500">
          Nossos Serviços
        </h2>

        
        <button
          onClick={scrollPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-pink-500 hover:bg-pink-300 text-white p-3 rounded-full shadow-md transition-all"
          aria-label="Anterior"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={scrollNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-pink-500 hover:bg-pink-300 text-white p-3 rounded-full shadow-md transition-all"
          aria-label="Próximo"
        >
          <ChevronRight size={24} />
        </button>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {services.map((item, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] md:flex-[0_0_calc(33.333%-1rem)] min-w-0"
              >
                <article className="bg-white border-4 border-pink-300 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                  <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1 items-center text-center">
                    <h3 className="text-pink-700 font-semibold text-lg mb-2 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 text-sm flex-1">
                      {item.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
