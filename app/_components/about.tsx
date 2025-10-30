import Image from 'next/image';
import { MapPinIcon} from 'lucide-react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
});

export function About() {
    return (
        <section className=" bg-pink-300  pt-16 ">

          <div className="container px-4 mx-auto">

            <div className="container mx-auto flex flex-col lg:flex-row gap-12 items-center"> 

            <div className='relative w-full h-[400px] rounded-2xl overflow-hidden'>
                <Image
                    src="/imagens/dogocat.png"
                    alt="Gato"
                    fill
                    quality={100}
                    sizes="(max-width: 1024px) 100vw, 50vw" 
                    className='object-cover hover:scale-110 transition-all duration-900'
                    priority
                />
                
            </div>

            <div className='space-y-4 text-center font-poppins text-white lg:text-left'> 
              
               <h2 className='text-5xl font-semibold'>SOBRE</h2>
             <p className=' text-2xl'>
               A Jujuba Pet, localizada em Passos (MG), cuida com carinho dos melhores amigos do homem, oferecendo banho e tosa com conforto e confiança. A tia Emilly é especializada em tosa e adestramento, com anos de experiência e dedicação a cada pet. Todos os produtos utilizados são de revendedores autorizados e credenciados pela ANVISA.
             </p>

              <div className="flex justify-center lg:justify-start pt-4">
                <a 
                href="https://maps.app.goo.gl/ayCQCTQ6hQR6ma4M6" 
                target="_blank" 
                rel="noopener noreferrer"
                className='bg-pink-400 text-white flex items-center justify-center w-fit px-6 py-3 rounded-md font-semibold hover:bg-pink-500 transition-colors'
                >
                  <MapPinIcon className='w-6 h-6 inline-block mr-2' />
                  Nosso endereço
                </a>
              </div>
            </div>

            </div>


          </div>
            
        </section>  
      )
}
