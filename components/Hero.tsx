export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-24 md:pt-48 md:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-foreground mb-6 text-balance">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover our exclusive collection of handcrafted watches, blending traditional artistry with modern design.
          </p>
          
          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-border">
            <div>
              <div className="text-3xl md:text-4xl font-light text-accent mb-2">4.8★</div>
              <p className="text-sm text-foreground/60">Google Reviews</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-light text-accent mb-2">20+</div>
              <p className="text-sm text-foreground/60">Years Experience</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-light text-accent mb-2">1000+</div>
              <p className="text-sm text-foreground/60">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
