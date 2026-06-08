import React from 'react'

function Hero() {
  return (
    <section className="px-6 md:px-40 py-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-primary text-white">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8-o7TkEOB79TvqmBokvkON8sxn9i77Ijf9jMQ120xHZ3xacLDJGfYp91-_8DN7gxMlnWyHb-Xaq2b42kPrPsRqRfHOdTaE58ew1fRMvMCmLEkOE-WFgbzc8VcbB0Gfe22_jhzdt4CZ7ksCdCgcKxIDj8cgfm35WUN9vrXYRkzhoI1kEiEFLI4853U8Dax284s3PJY2jjR8Bmpy097GKy3x6w-YQN59MYQo5UtIcSm39No44HktA6a8oB_arSZMDIRcc8WCtUdAZOX")'}}></div>
          <div className="relative z-10 flex min-h-[400px] flex-col gap-6 items-center justify-center p-8 md:p-16 text-center" style={{backgroundImage: 'linear-gradient(135deg, rgba(19, 91, 236, 0.95) 0%, rgba(10, 50, 130, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJj1hRWLWg-gtwa9YeWtH1Cyu-L9ZTLsXwYDWvosOmO7THmoexOhsJYDn7_uTSzkXcNXMUiPphfgfVRaHN0LMSAvV5IVgH2tapslUhjZMb6zV1u51gjs-RlytqwLluiZwhmMxbIseeT3URaMoky_Dt0bPtX2_O61tokuikAWITjdCUHKoMeqbHzXh_24-oNAE9jQxNDzHnN6RD2l8ZFf2QfiXOc_N8pMhPjCijeO7m7neK5c8M04sPg0XDh7eqSSsZ2UjuAgATiClr")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-2">SIWALI Premium Edition</span>
              <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                Optimalkan Perencanaan Finansial Anda di Kota Surabaya
              </h1>
              <p className="text-white/90 text-base md:text-lg font-normal max-w-2xl mx-auto">
                Dapatkan akses eksklusif ke data biaya hidup real-time Surabaya dan konsultasi AI pribadi untuk masa depan finansial yang lebih cerah dan terukur.
              </p>
            </div>
            <div className="flex gap-4">
              <a className="flex items-center justify-center rounded-lg h-12 px-8 bg-white text-primary text-base font-bold shadow-lg hover:scale-105 transition-transform" href="#pricing">
                Lihat Paket
              </a>
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary/20 border border-white/30 text-white text-base font-bold hover:bg-primary/40 transition-all">
                Pelajari Fitur
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero