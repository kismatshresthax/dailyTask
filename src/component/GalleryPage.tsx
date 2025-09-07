import { useState } from "react";
import { X } from "lucide-react";

const mockImages = Array.from({ length: 12 }, (_, i) =>
  `https://picsum.photos/600/400?random=${i + 1}`
);

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-6">Our Gallery</h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {mockImages.map((img, idx) => (
          <div
            key={idx}
            className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:scale-105 transition-transform"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Popup */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white cursor-pointer bg-black/60 p-2 rounded-full"
            onClick={() => setSelectedImage(null)}
          >
            <X size={28} />
          </button>

          {/* Big Image */}
          <img
            src={selectedImage}
            alt="Selected"
            className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
}
