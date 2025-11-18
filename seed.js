import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const URL = process.env.VITE_SUPABASE_URL;
const API_KEY = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(URL, API_KEY);

const posts = [
    {
        title: "What is Vipassana Meditation?",
        content: "Vipassana, which means to see things as they really are, is one of India's most ancient techniques of meditation. It was taught in India more than 2500 years ago as a universal remedy for universal ills, i.e., an Art of Living. The technique is taught at ten-day residential courses during which participants learn the basics of the method, and practice sufficiently to experience its beneficial results.",
        image_url: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?q=80&w=2070&auto=format&fit=crop",
        upvotes_count: 12
    },
    {
        title: "The Practice of Anapana",
        content: "Anapana meditation is the observation of natural, normal respiration, as it comes in and as it goes out. It is an easy to learn, objective and scientific technique that helps develop concentration of the mind. Observation of the breath is the ideal object for meditation because it is always available, and it is completely non-sectarian.",
        image_url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2031&auto=format&fit=crop",
        upvotes_count: 8
    },
    {
        title: "Benefits of a 10-Day Course",
        content: "A 10-day Vipassana course provides a deep immersion into the technique. Students follow a rigorous schedule, observing Noble Silence to minimize distractions. The course allows one to dissolve deep-rooted mental impurities and experience the peace of real liberation. It is a challenging but rewarding journey inward.",
        image_url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop",
        upvotes_count: 15
    }
];

async function seed() {
    console.log('Seeding database...');

    for (const post of posts) {
        const { error } = await supabase.from('posts').insert([post]);
        if (error) {
            console.error('Error inserting post:', post.title, error);
        } else {
            console.log('Inserted:', post.title);
        }
    }

    console.log('Seeding complete!');
}

seed();
