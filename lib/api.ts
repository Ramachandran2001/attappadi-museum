const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
        const res = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
        });

        if (!res.ok) {
            console.warn(`API Error: ${res.status} ${res.statusText} for ${url}`);
            return null;
            // Alternatively throw error
        }

        return await res.json();
    } catch (error) {
        console.error(`Fetch Error for ${url}:`, error);
        return null;
    }
}

export const getMuseumSections = () => fetchAPI('/api/museum/');
export const getTribes = () => fetchAPI('/api/tribes/');
export const getGalleryImages = () => fetchAPI('/api/gallery/');
export const submitContact = (data: any) => fetchAPI('/api/contact/', {
    method: 'POST',
    body: JSON.stringify(data),
});
