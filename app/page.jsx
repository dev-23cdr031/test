'use client'

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      {/* Windmill Farm Background Section */}
      <section 
        className="relative w-full h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1466611653386-c173966f2dfc?w=1920&h=1080&fit=crop&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
      </section>
    </main>
  )
}
