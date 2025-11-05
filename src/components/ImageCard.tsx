import { HeartIcon } from '@heroicons/react/24/outline'

interface ImageCardProps {
    src: string;
    alt: string;
    author?: string;
}

const ImageCard = ({ src, alt, author }: ImageCardProps) => {
    return (
        <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white">
            {/* Image */}
            <div className="relative overflow-hidden">
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <p className="text-white font-medium text-sm">{author || "Unknown"}</p>
                        <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                            <HeartIcon className="w-5 h-5 text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageCard;