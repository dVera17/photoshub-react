import { useEffect, useState } from "react";
import ImageGrid from "../../components/ImageGrid";
import SearchBar from "../../components/SearchBar";
import type { UnsplashPhoto } from "../../types/photo.types";
import { getPhotos } from "../../services/unsplashService";

const Dashboard = () => {
    const [photos, setPhotos] = useState<UnsplashPhoto[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                setLoading(true)
                const data = await getPhotos(1, 5)
                setPhotos(data)
                console.log('✅ Fotos cargadas:', data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error desconocido')
                console.error('❌ Error:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchPhotos()
    }, [])

    if (loading) return <div>Cargando...</div>
    if (error) return <div>Error: {error}</div>

    const handleSearch = (query: string) => {
        console.log("Searching for:", query);
        // TODO: Implement search functionality
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-6">
                <h1 className="text-4xl font-bold text-gray-900">
                    Discover Amazing Photos
                </h1>
                <p className="text-gray-600">
                    Explore thousands of high-quality images
                </p>

                <SearchBar onSearch={handleSearch} />
            </div>

            <div className="flex justify-center gap-6 text-sm text-gray-600">
                <span>📸 10,000+ Images</span>
                <span>•</span>
                <span>🎨 500+ Artists</span>
                <span>•</span>
                <span>🆓 Free to Use</span>
            </div>

            <ImageGrid images={photos} />
        </div>
    );
};

export default Dashboard;