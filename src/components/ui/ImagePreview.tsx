"use client";

import { useState } from "react";

import Image from "next/image";

import { Modal } from "~/components/ui/Modal";
import { Text } from "~/components/ui/Text";

interface ImagePreviewProps {
  src: string;
  alt: string;
  title: string;
  loading?: "lazy" | "eager";
  priority?: boolean;
}

export function ImagePreview({ src, alt, title, loading = "lazy", priority = false }: ImagePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`Open image: ${title}`}
        className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        onClick={() => setIsOpen(true)}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center transition group-hover:scale-105"
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          loading={loading}
          priority={priority}
        />
        {/* Caption shows on hover, on keyboard focus, and always on touch screens (no hover there) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
          <div className="absolute inset-0 flex items-end p-6">
            <div className="translate-y-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
              <Text variant="lg" className="font-medium text-primary-foreground">
                {title}
              </Text>
            </div>
          </div>
        </div>
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel={`Image preview: ${title}`}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-7xl p-0 overflow-hidden"
      >
        <div className="relative aspect-[4/3] w-full">
          <Image src={src} alt={alt} fill className="object-contain" sizes="95vw" priority />
        </div>
        <div className="bg-background p-4 text-center">
          <Text variant="lg" className="font-medium">
            {title}
          </Text>
        </div>
      </Modal>
    </>
  );
}
