import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface SearchBarProps {
    onSearch: (query: string) => void;
    placeholder?: string;
}

const SearchBar = ({ onSearch, placeholder = "Search for images..." }: SearchBarProps) => {
    return (
        <div className="relative max-w-2xl mx-auto">
            <input
                type="text"
                placeholder={placeholder}
                onChange={(e) => onSearch(e.target.value)}
                className="w-full px-6 py-4 pr-14 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 shadow-sm"
            />
            <MagnifyingGlassIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
        </div>
    )
}

export default SearchBar;