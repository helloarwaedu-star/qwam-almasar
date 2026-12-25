"use client";

import Image from "next/image";
import { useState } from "react";
import { GraduationCap } from "lucide-react";

interface TrainingTrackImageProps {
  src: string;
  alt: string;
  highPriority?: boolean;
  sizes: string;
  className?: string;
}

export function TrainingTrackImage({
  src,
  alt,
  highPriority = false,
  sizes,
  className = "",
}: TrainingTrackImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`trainingTrackImage ${className}`}>
      <div className="trainingTrackImage__placeholder" aria-hidden="true">
        <GraduationCap size={38} strokeWidth={1.35} />
      </div>
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={highPriority ? "eager" : "lazy"}
          fetchPriority={highPriority ? "high" : undefined}
          className="trainingTrackImage__photo"
          onError={() => {
            console.error(`Failed to load training track image: ${src}`);
            setFailed(true);
          }}
        />
      )}
      {failed && <span className="sr-only">{alt}</span>}
    </div>
  );
}
