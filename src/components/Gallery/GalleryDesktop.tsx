"use client";
import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  "/30Baker.jpg",
  "/26Baker.jpg",
  "/47Calming Mdws.jpg",
  
  "/38Calming Mdws.jpg",
  "/28Calming Mdws.jpg",
  "/25House Ct.jpg",
  
  "/24Calming Mdws.jpg",
  "/36Calming Mdws.jpg",
  "/45Chase Road.jpg",
  

  "/32Calming Mdws.jpg",
  "/30King St.jpg",
  "/37Chase Road.jpg",
  "/47Chase Road.jpg",
  "/49House Ct.jpg",
  "/26Calming Mdws.jpg",
  "/20King St.jpg",
  "/29Baker.jpg",
];

// Only show first 9 images in the grid
const displayedImages = galleryImages.slice(0, 9);

function GalleryDesktop() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [imageLoaded, setImageLoaded] = useState<boolean[]>(
    new Array(displayedImages.length).fill(false),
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
      <div className="flex flex-col pt-6 pr-6">
        <h1 className="text-6xl text-pebble font-semibold self-end">GALLERY</h1>
      </div>
      {/* Gallery Grid - Only shows first 9 images */}
      <div className="columns-2 lg:columns-3 gap-4 min-h-screen px-5 place-content-center">
        {displayedImages.map((imageUrl, index) => (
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
              <div className="absolute inset-0 bg-slate opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-lg" />
            </div>
          </div>
        ))}
      </div>

      {/* Modal/Lightbox - Can navigate through all 17 images */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[120] bg-iron bg-opacity-95 flex items-center justify-center transition-opacity duration-300"
          onClick={closeModal}
        >
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 text-cloud hover:text-pebble transition-colors duration-300 z-10"
            aria-label="Close gallery"
          >
            <X size={36} strokeWidth={1.5} />
          </button>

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

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-cloud text-xl font-light">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </>
  );
}

export default GalleryDesktop;
