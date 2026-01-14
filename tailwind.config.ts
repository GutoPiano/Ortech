import type { Config } from 'tailwindcss'

export default <Config>{
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0F2A22',
                    light: '#16382E',
                },
                secondary: {
                    DEFAULT: '#D4AF37', // Gold
                    light: '#F4E5B0',
                }
            },
            fontFamily: {
                sans: ['Quicksand', 'sans-serif'],
                display: ['Quicksand', 'sans-serif'],
            },
        }
    }
}
