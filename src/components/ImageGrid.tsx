import type { UnsplashPhoto } from "../types/photo.types";
import ImageCard from "./ImageCard";

interface ImageGridProps {
    images: UnsplashPhoto[];
}

const ImageGrid = ({ images }: ImageGridProps) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((img) => (
                <ImageCard
                    key={img.id}
                    src={img.urls.small}
                    alt={img.description || "Unsplash Photo"}
                    author={img.user.name}
                />
            ))}
        </div>
    );
};

export default ImageGrid;
