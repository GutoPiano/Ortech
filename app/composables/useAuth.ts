export const useAuth = () => {
    const loading = useState('auth-loading', () => false)
    const error = useState<string | null>('auth-error', () => null)
    const user = useState<any | null>('auth-user', () => null)

    const login = async (email: string, password: string) => {
        loading.value = true
        error.value = null
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            // Mock success
            user.value = { email, name: 'User' }
            console.log('Login successful', { email })
            return true
        } catch (e) {
            error.value = 'Login failed'
            console.error(e)
            return false
        } finally {
            loading.value = false
        }
    }

    const register = async (firstName: string, lastName: string, email: string, password: string) => {
        loading.value = true
        error.value = null
        try {
            // Basic validation
            if (!firstName || !lastName || !email || !password) {
                throw new Error('Por favor, preencha todos os campos.')
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(email)) {
                throw new Error('Por favor, insira um email válido.')
            }

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            // Mock success
            user.value = { email, name: `${firstName} ${lastName}` }
            console.log('Registration successful', { firstName, lastName, email })
            return true
        } catch (e: any) {
            error.value = e.message || 'Registration failed'
            console.error(e)
            return false
        } finally {
            loading.value = false
        }
    }

    return {
        login,
        register,
        loading,
        error,
        user
    }
}
