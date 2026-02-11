import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Zap, MapPin, Bell, Feather, Battery, Radio, Shield, Smartphone, AlertCircle } from 'lucide-react';
import { productImages } from './content/productImages';
import LightboxModal from './components/LightboxModal';
import CheckoutView from './views/CheckoutView';
import { useHashRoute } from './hooks/useHashRoute';

function App() {
  const { route, navigate } = useHashRoute();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState({ src: '', alt: '' });

  useEffect(() => {
    // Smooth scroll behavior for anchor links (but not for checkout navigation)
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        // Don't handle checkout navigation here
        if (href === '#checkout') {
          return;
        }
        e.preventDefault();
        if (href && href !== '#') {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Close lightbox when switching views
  useEffect(() => {
    if (route === 'checkout') {
      setLightboxOpen(false);
    }
  }, [route]);

  const openLightbox = (src: string, alt: string) => {
    setSelectedImage({ src, alt });
    setLightboxOpen(true);
  };

  const handleBuyNowClick = () => {
    navigate('checkout');
  };

  // Render checkout view
  if (route === 'checkout') {
    return <CheckoutView />;
  }

  // Filter out the hero image from the gallery to prevent duplication
  const heroImage = productImages[0];
  const galleryImages = productImages.filter((img) => img.src !== heroImage.src);

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Navigation */}
      <header className="fixed top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
        <nav className="container flex h-20 items-center justify-between" aria-label="Main navigation">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <div>
              <span className="block text-xl font-bold tracking-tight text-white">Sentri Ring</span>
              <span className="block text-xs text-white/60">Sentri Shakti Ring</span>
            </div>
          </div>
          
          <Button 
            onClick={handleBuyNowClick}
            size="lg"
            className="bg-primary text-white hover:bg-primary/90 font-semibold"
          >
            BUY NOW
          </Button>
        </nav>
      </header>

      <main className="pt-24 md:pt-28">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="container py-16 md:py-24 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                    Power in Every Tap.
                  </h1>
                  <p className="text-2xl text-white/80 md:text-3xl font-light">
                    Instant Emergency Alerts. Silent. Smart. Reliable.
                  </p>
                </div>
                
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">₹5,500</span>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleBuyNowClick}
                    size="lg"
                    className="bg-primary text-white hover:bg-primary/90 font-semibold text-lg px-8 py-6 h-auto w-full sm:w-auto"
                  >
                    BUY NOW
                  </Button>
                  <p className="text-white/60 text-sm">
                    Secure Checkout | Limited Availability
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-2xl">
                  <img
                    src={heroImage.src}
                    alt={heroImage.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalogue Section */}
        <section className="py-20 md:py-32 border-b border-white/10">
          <div className="container">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Product Gallery
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => openLightbox(image.src, image.alt)}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Post-Gallery CTA Section */}
        <section className="py-16 md:py-24 border-b border-white/10 bg-gradient-to-b from-background to-black/40">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center space-y-6">
              <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Secure Your Safety?
              </h3>
              <Button 
                onClick={handleBuyNowClick}
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 font-bold text-xl px-12 py-8 h-auto rounded-xl shadow-2xl shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105"
              >
                BUY NOW
              </Button>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 md:py-32 border-b border-white/10">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Emergencies Don't Give Warnings.
              </h2>
              <p className="text-xl text-white/70 leading-relaxed">
                In moments of danger, every second counts. Fumbling with your phone, unlocking screens, or searching for apps can cost precious time. Your safety deserves better—a solution that's instant, discreet, and always within reach.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-32 border-b border-white/10">
          <div className="container">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                How It Works
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white">Tap the ring 3 times</h3>
                <p className="text-white/70">
                  A simple, discreet triple-tap activates the emergency alert system
                </p>
              </div>

              <div className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bell className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white">Alert activates instantly</h3>
                <p className="text-white/70">
                  Your emergency signal is transmitted immediately without delay
                </p>
              </div>

              <div className="relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white">Location shared with trusted contacts</h3>
                <p className="text-white/70">
                  Your exact location is sent to your emergency contacts for immediate help
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-20 md:py-32 border-b border-white/10">
          <div className="container">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Key Features
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">⚡ Instant SOS Activation</h3>
                <p className="text-white/70">
                  Triple-tap to send emergency alerts in seconds
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">🛡️ Discreet & Stylish Design</h3>
                <p className="text-white/70">
                  Elegant design that blends seamlessly with any outfit
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Feather className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">🪶 Lightweight & Comfortable</h3>
                <p className="text-white/70">
                  Wear it all day without discomfort or irritation
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Battery className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">🔋 Long Battery Backup</h3>
                <p className="text-white/70">
                  Extended battery life ensures protection when you need it most
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Radio className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">📡 Reliable Alert Transmission</h3>
                <p className="text-white/70">
                  Dependable connectivity ensures your alerts always reach help
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Sentri Ring Section */}
        <section className="py-20 md:py-32 border-b border-white/10">
          <div className="container">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Why Sentri Ring
              </h2>
            </div>

            <div className="mx-auto max-w-3xl space-y-6">
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 flex items-start gap-6">
                <div className="flex-shrink-0">
                  <Smartphone className="h-8 w-8 text-white/40" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Phone – requires unlocking</h3>
                  <p className="text-white/70">
                    Precious seconds wasted fumbling with passwords and face recognition
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 flex items-start gap-6">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-8 w-8 text-white/40" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Safety apps – need screen access</h3>
                  <p className="text-white/70">
                    Requires opening your phone, finding the app, and navigating menus
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-primary/10 backdrop-blur-sm border-2 border-primary p-8 flex items-start gap-6">
                <div className="flex-shrink-0">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Sentri Ring – instant & silent</h3>
                  <p className="text-white/70">
                    Three taps. That's all it takes. No screens, no delays, no compromises.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section id="buy" className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                  Your Safety Should Never Be Optional.
                </h2>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-6xl font-bold text-white">₹5,500</span>
                </div>
              </div>

              <Button 
                onClick={handleBuyNowClick}
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 font-bold text-xl px-12 py-8 h-auto rounded-xl shadow-2xl shadow-primary/30 transition-all hover:shadow-primary/50 hover:scale-105"
              >
                Order Sentri Ring Now
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-black/40">
        <div className="container py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© {new Date().getFullYear()} Sentri Ring. All rights reserved.</p>
            <p>
              Built with love using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'sentri-ring')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <LightboxModal
        isOpen={lightboxOpen}
        imageSrc={selectedImage.src}
        imageAlt={selectedImage.alt}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}

export default App;
