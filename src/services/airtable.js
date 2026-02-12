import axios from 'axios';

const API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY;
const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const TABLE_NAME = 'Applications'; // Adjust this to your table name

export const submitApplication = async (data) => {
    if (!API_KEY || !BASE_ID) {
        console.warn('Airtable credentials are missing. Mocking submission.');
        return new Promise((resolve) => setTimeout(resolve, 1000));
    }

    const url = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

    const payload = {
        fields: {
            "Camp Name": data.campName,
            "Contact": data.contact,
            "Email": data.email,
            "Email": data.email,
            "Region": data.region, // Changed from Address to Region
            "Budget": data.budget === 'custom' ? '직접 결정' : `${data.budget}만원`,
            "Package": data.package ? data.package.name : 'N/A',
            "Submitted At": new Date().toISOString()
        }
    };

    try {
        const response = await axios.post(url, payload, {
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Airtable submission error:', error);
        throw error;
    }
};
