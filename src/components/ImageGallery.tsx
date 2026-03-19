import type React from 'react';
import { useState } from 'react';
import { ImageModal } from '@/components/ImageModal';

interface ImageGalleryProps {
  images: string[];
  title: string;
  propertyType: string;
}

export function ImageGallery({
  images,
  title,
  propertyType,
}: ImageGalleryProps): React.ReactElement {
  const fallbackImage = `https://placehold.co/1200x600/e2e8f0/64748b?text=${encodeURIComponent(propertyType)}`;
  const galleryImages = images.length > 0 ? images : [fallbackImage];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (index: number): void => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = (): void => {
    setIsModalOpen(false);
  };

  const goToPrev = (): void => {
    setSelectedIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToNext = (): void => {
    setSelectedIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => openModal(selectedIndex)}
          className="w-full overflow-hidden rounded-lg"
        >
          <img
            src={galleryImages[selectedIndex]}
            alt={title}
            className="w-full h-[400px] object-cover hover:scale-[1.02] transition-transform"
          />
        </button>

        {galleryImages.length > 1 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {galleryImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`overflow-hidden rounded-lg border-2 transition ${
                  selectedIndex === index
                    ? 'border-primary'
                    : 'border-transparent hover:border-muted'
                }`}
              >
                <img
                  src={image}
                  alt={`${title} - miniatura ${index + 1}`}
                  className="w-full h-24 object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <ImageModal
        images={galleryImages}
        currentIndex={selectedIndex}
        isOpen={isModalOpen}
        onClose={closeModal}
        onPrev={goToPrev}
        onNext={goToNext}
      />
    </>
  );
}