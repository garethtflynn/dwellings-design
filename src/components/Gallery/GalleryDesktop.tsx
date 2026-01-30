"use client";
import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  "/baker 1.jpg",
  "/baker 2.jpg",
  "/baker3.jpg",
  "/baker4.jpg",
  "/baker5.jpg",
  "/calm meadow1.jpg",
  "/calm meadow2.jpg",
  "/baker 1.jpg",
  "/king2.jpg",
];

function GalleryDesktop() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageLoaded, setImageLoaded] = useState<boolean[]>(
    new Array(galleryImages.length).fill(false),
  );

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1,
      );
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1,
      );
    }
  };

  const handleImageLoad = (index: number) => {
    setImageLoaded((prev) => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  };

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;

      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <>
      {/* Gallery Grid */}
      <div className="columns-2 lg:columns-3 gap-4 min-h-screen px-5 pt-2 place-content-center border-b border-cloud">
        {galleryImages.map((imageUrl, index) => (
          <div
            key={index}
            className={`mb-4 break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg transition-opacity duration-700 ${
              imageLoaded[index] ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => openModal(index)}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <div className="relative">
              <Image
                src={imageUrl}
                className="rounded-lg transition-transform duration-500 ease-out group-hover:scale-105"
                width={1000}
                height={1000}
                alt={`Gallery image ${index + 1}`}
                onLoad={() => handleImageLoad(index)}
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-slate opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-lg" />
            </div>
          </div>
        ))}
      </div>

      {/* Modal/Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-iron bg-opacity-95 flex items-center justify-center transition-opacity duration-300"
          onClick={closeModal}
        >
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 text-cloud hover:text-pebble transition-colors duration-300 z-10"
            aria-label="Close gallery"
          >
            <X size={36} strokeWidth={1.5} />
          </button>

          {/* Previous button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-6 text-cloud hover:text-pebble transition-colors duration-300 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={48} strokeWidth={1.5} />
          </button>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-6 text-cloud hover:text-pebble transition-colors duration-300 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={48} strokeWidth={1.5} />
          </button>

          {/* Image container */}
          <div
            className="relative max-w-[75vw] max-h-[85vh] w-full h-full flex items-center justify-center px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
              width={1920}
              height={1080}
              className="w-screen h-auto object-contain rounded-lg animate-fadeIn"
              priority
            />
          </div>

          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-cloud text-xl font-light">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </>
  );
}

export default GalleryDesktop;
