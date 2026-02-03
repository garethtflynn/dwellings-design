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

// Only show first 3 images in the grid
const displayedImages = galleryImages.slice(0, 3);

function GalleryMobile() {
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

  // Swipe handling
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    }
    if (isRightSwipe) {
      goToPrevious();
    }
  };

  return (
    <>
      <div className="flex flex-col pt-12 pl-3">
        <h1 className="text-5xl text-pebble">GALLERY</h1>
      </div>
      {/* Gallery Grid */}
      <div className=" py-2 columns-1 gap-3 min-h-screen px-3 place-content-center ">
        {displayedImages.map((imageUrl, index) => (
          <div
            key={index}
            className={`mb-3 break-inside-avoid cursor-pointer relative overflow-hidden rounded-lg transition-all duration-700 active:opacity-75 active:scale-95 ${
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
                className="rounded-lg"
                width={1000}
                height={1000}
                alt={`Gallery image ${index + 1}`}
                onLoad={() => handleImageLoad(index)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Modal/Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-120 bg-iron bg-opacity-95 flex items-center justify-center transition-opacity duration-300"
          onClick={closeModal}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-cloud active:text-pebble transition-colors duration-300 z-10"
            aria-label="Close gallery"
          >
            <X size={32} strokeWidth={1.5} />
          </button>

          {/* Previous button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-2 text-cloud active:text-pebble transition-colors duration-300 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={36} strokeWidth={1.5} />
          </button>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-2 text-cloud active:text-pebble transition-colors duration-300 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={36} strokeWidth={1.5} />
          </button>

          {/* Image container */}
          <div
            className="relative w-full h-full flex items-center justify-center px-12 py-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
              width={1920}
              height={1080}
              className="w-[90vw] h-auto object-contain rounded-lg animate-fadeIn"
              priority
            />
          </div>

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-cloud text-lg font-light">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </>
  );
}

export default GalleryMobile;
