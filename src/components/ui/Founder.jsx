import logo from '../../assets/logo.webp'

// Add a real photo of Ashish here to show it in place of the logo.
const photo = null

export default function Founder() {
    return (
        <section className="w-full flex flex-col items-center py-10 lg:py-20 px-4 bg-black text-white relative z-50">
            <h2 className="text-center font-medium text-4xl sm:text-5xl lg:text-[66px] leading-tight lg:leading-[84px] tracking-tight lg:tracking-[-3.5px] mb-10 lg:mb-16">Meet the founder</h2>

            <div className="flex flex-col md:flex-row md:items-center w-full max-w-[1000px] gap-8 lg:gap-14">
                <div className="w-full md:w-[340px] aspect-[4/3] md:aspect-[5/6] rounded-[20px] lg:rounded-[30px] overflow-hidden shrink-0 border border-white/10 flex items-center justify-center bg-[radial-gradient(ellipse_at_bottom,rgba(138,56,245,0.55)_0%,rgba(52,11,115,0.45)_45%,rgba(0,0,0,0)_100%)]">
                    {photo ? (
                        <img src={photo} alt="Ashish Chaubey, founder of Kripon Digital" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    ) : (
                        <img src={logo} alt="Kripon Digital logo" className="w-28 lg:w-32" loading="lazy" decoding="async" />
                    )}
                </div>

                <div>
                    <h3 className="text-3xl lg:text-5xl font-medium mb-2">Ashish Chaubey</h3>
                    <p className="text-lg lg:text-xl text-purple-400 mb-4 lg:mb-6">Founder & Lead Developer</p>
                    <p className="text-base lg:text-xl text-white/60 leading-relaxed max-w-[560px]">
                        Ashish is a professional web developer specializing in modern, high-performance websites. He focuses on clean code, responsive design, and seamless user experiences to build reliable and scalable digital solutions.
                    </p>
                    <a href="https://portfolio-final-amber.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:border-[#8A38F5] transition-colors">See Ashish's portfolio</a>
                </div>
            </div>
        </section>
    )
}
