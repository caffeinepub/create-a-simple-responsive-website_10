import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LightboxModalProps {
  isOpen: boolean;
  imageSrc: string;
  imageAlt: string;
  onClose: () => void;
}

export default function LightboxModal({ isOpen, imageSrc, imageAlt, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains('lightbox-overlay')) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('click', handleClickOutside);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lightbox-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
      <div className="relative max-h-[90vh] max-w-[90vw]">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute -top-12 right-0 h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white"
          aria-label="Close lightbox"
        >
          <X className="h-6 w-6" />
        </Button>
        <img
          src={imageSrc}
          alt={imageAlt}
          className="max-h-[90vh] max-w-full object-contain"
        />
      </div>
    </div>
  );
}
