import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import Input from '../../components/common/Input'
import { registerSchema, type RegisterFormData } from '../../schemas/authSchema'

const Register = () => {
    const { register: registerUser } = useAuth()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    })

    const onSubmit = async (data: RegisterFormData) => {
        try {
            await registerUser(data.email, data.password)
            navigate('/dashboard')
        } catch (error: unknown) {
            const errorMessages: Record<string, string> = {
                'auth/email-already-in-use': 'Este email ya está registrado',
                'auth/invalid-email': 'Email inválido',
                'auth/weak-password': 'La contraseña es muy débil',
            }

            // Safely narrow the error to extract a string `code` property
            const errorCode =
                typeof error === 'object' &&
                    error !== null &&
                    'code' in error &&
                    typeof (error as { code?: unknown }).code === 'string'
                    ? (error as { code: string }).code
                    : null


            setError('root', {
                message: (errorCode && errorMessages[errorCode]) || 'Error al crear la cuenta'
            })
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <div className="max-w-md w-full">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-gray-900 rounded-2xl mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Create account</h2>
                    <p className="mt-2 text-gray-600">Join us and explore amazing photos</p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                >
                    {/* Error global del servidor */}
                    <div className="h-14 mb-2">
                        {errors.root && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm animate-fade-in flex items-center gap-2">
                                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <span>{errors.root.message}</span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <Input
                            {...register('email')}
                            id="email"
                            type="email"
                            label="Email"
                            placeholder="tu@email.com"
                            error={errors.email?.message}
                        />

                        <Input
                            {...register('password')}
                            id="password"
                            type="password"
                            label="Password"
                            placeholder="••••••••"
                            error={errors.password?.message}
                        />

                        <Input
                            {...register('confirmPassword')}
                            id="confirmPassword"
                            type="password"
                            label="Confirm Password"
                            placeholder="••••••••"
                            error={errors.confirmPassword?.message}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-6 py-3 px-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Creating account...
                            </span>
                        ) : (
                            'Sign up'
                        )}
                    </button>

                    <p className="text-center text-sm text-gray-600 mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-gray-900 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </form>

                {/* Footer adicional (opcional) */}
                <p className="text-center text-xs text-gray-500 mt-6">
                    By signing up, you agree to our Terms and Privacy Policy
                </p>
            </div>
        </div>
    )
}

export default Register