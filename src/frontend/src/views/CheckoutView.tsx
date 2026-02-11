import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ShieldCheck, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useHashRoute } from '../hooks/useHashRoute';

export default function CheckoutView() {
  const { navigate } = useHashRoute();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: ''
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitted(true);
      // Scroll to top to show confirmation
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="fixed top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
          <nav className="container flex h-20 items-center justify-between" aria-label="Main navigation">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <div>
                <span className="block text-xl font-bold tracking-tight text-white">Sentri Ring</span>
                <span className="block text-xs text-white/60">Sentri Shakti Ring</span>
              </div>
            </div>
          </nav>
        </header>

        <main className="pt-24 md:pt-28 pb-16">
          <div className="container">
            <div className="mx-auto max-w-2xl">
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 text-center space-y-6">
                <div className="mx-auto w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle2 className="h-12 w-12 text-primary" />
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-3xl md:text-4xl font-bold text-white">
                    Order Confirmed!
                  </h1>
                  <p className="text-lg text-white/70">
                    Thank you for your order. We'll contact you shortly at <span className="text-white font-medium">{formData.email}</span> to confirm your purchase and arrange delivery.
                  </p>
                </div>

                <div className="pt-6">
                  <Button
                    onClick={() => navigate('landing')}
                    size="lg"
                    className="bg-primary text-white hover:bg-primary/90 font-semibold"
                  >
                    Back to Product
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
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
            onClick={() => navigate('landing')}
            variant="ghost"
            size="sm"
            className="text-white/70 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to product
          </Button>
        </nav>
      </header>

      <main className="pt-24 md:pt-28 pb-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Order Summary */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    Checkout
                  </h1>
                  <p className="text-white/60">
                    Complete your order for the Sentri Ring
                  </p>
                </div>

                <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 space-y-6">
                  <h2 className="text-xl font-bold text-white">Order Summary</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-lg bg-white/10 overflow-hidden flex-shrink-0">
                        <img
                          src="/assets/IMG_1391.jpeg"
                          alt="Sentri Ring"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">Sentri Ring</h3>
                        <p className="text-sm text-white/60">Sentri Shakti Ring</p>
                        <p className="text-sm text-white/60 mt-1">Quantity: 1</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">₹5,500</p>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-4 space-y-2">
                      <div className="flex justify-between text-white/70">
                        <span>Subtotal</span>
                        <span>₹5,500</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>Shipping</span>
                        <span>Calculated at next step</span>
                      </div>
                      <div className="border-t border-white/10 pt-2 flex justify-between text-lg font-bold text-white">
                        <span>Total</span>
                        <span>₹5,500</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkout Form */}
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 md:p-8">
                <h2 className="text-xl font-bold text-white mb-6">Shipping Information</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-white">
                      Full Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-primary ${
                        errors.fullName ? 'border-destructive' : ''
                      }`}
                      placeholder="Enter your full name"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="text-sm text-destructive" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">
                      Phone Number <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-primary ${
                        errors.phone ? 'border-destructive' : ''
                      }`}
                      placeholder="+91 98765 43210"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-sm text-destructive" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Email Address <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-primary ${
                        errors.email ? 'border-destructive' : ''
                      }`}
                      placeholder="your.email@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-sm text-destructive" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-white">
                      Shipping Address <span className="text-primary">*</span>
                    </Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-primary min-h-[100px] ${
                        errors.address ? 'border-destructive' : ''
                      }`}
                      placeholder="Enter your complete shipping address"
                      aria-invalid={!!errors.address}
                      aria-describedby={errors.address ? 'address-error' : undefined}
                    />
                    {errors.address && (
                      <p id="address-error" className="text-sm text-destructive" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-white hover:bg-primary/90 font-bold text-lg py-6 h-auto"
                    >
                      Place Order
                    </Button>
                    <p className="text-xs text-white/60 text-center mt-3">
                      By placing your order, you agree to our terms and conditions
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
