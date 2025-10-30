import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
});

export function Hero() {
  return (
    <section
      className={`${poppins.className} bg-pink-300 shadow-xl text-white relative overflow-hidden h-[500px]`} 
    > 

    <div>
      <Image
        src="/imagens/hero-dog.webp"
        alt="Photo of a dog"
        fill
        sizes="100vw"
        priority
        className="object-cover opacity-30 lg:hidden"
      />
      <div className="absolute inset-0 bg-black opacity-40 md:hidden"></div>
    </div>

      <div className='container mx-auto pt-16 px-4 relative h-full flex flex-col'>
        <article className='grid grid-cols-1 lg:grid-cols-2 gap-8 grow'>
          <div className='space-y-6 flex flex-col justify-center'> 
            <h1 className="text-5xl font-semibold">
            Tudo feito com muito carinho para
            deixar seu pet ainda mais feliz!
            </h1>
            <p className='text-2xl'>
              Oferecemos serviços de banho e tosa com produtos de alta qualidade.
            </p>
            <a
              href="https://wa.me/5535984218028?text=Ol%C3%A1%2C+tudo+bem%3F+Gostaria+de+agendar+um+hor%C3%A1rio+para+o+meu+pet."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-400 px-5 py-3 rounded-md font-semibold flex items-center justify-center w-fit hover:bg-green-500 transition-colors"
            >
              <WhatsappLogoIcon className="w-6 h-6 mr-2" />
              Agende agora!
            </a>
          </div>

          <div className='hidden md:block h-full relative'> 
            <Image
              src="/imagens/hero-dog.webp"
              alt="Cachorro sorrindo após o banho"
              fill
              className='object-contain absolute bottom-0 hover:scale-120 transition-all duration-700' 
              sizes='(min-width: 768px  ) 50vw, 100vw' 
            />
          </div>

        </article>
      </div>
    </section>
   );
}
