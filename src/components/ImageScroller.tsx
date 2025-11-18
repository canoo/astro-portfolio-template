import React, {useRef} from 'react';

interface ImageScrollerProps {
    images: string[];
    projectTitle: string;
}

export function ImageScroller({images, projectTitle}: ImageScrollerProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
        <div className="relative">
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
            >
                {images.map((src, index) => (
                    <div key={index} className="flex-shrink-0 w-full snap-center">
                        <img
                            src={src}
                            alt={`${projectTitle} screenshot ${index + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}