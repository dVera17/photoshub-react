import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string
    error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="space-y-1">
                <label
                    htmlFor={props.id}
                    className="block text-sm font-medium text-gray-700"
                >
                    {label}
                </label>

                <input
                    ref={ref}
                    className={`
            w-full px-4 py-3 
            border rounded-lg 
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent
            ${error
                            ? 'border-red-500 bg-red-50 focus:ring-red-500'
                            : 'border-gray-300 bg-white'
                        }
            ${className}
          `}
                    {...props}
                />

                {/* Espacio fijo para errores (siempre presente) */}
                <div className="h-5 flex items-center">
                    {error && (
                        <p className="text-sm text-red-600 animate-fade-in">
                            {error}
                        </p>
                    )}
                </div>
            </div>
        )
    }
)

Input.displayName = 'Input'

export default Input