export interface Quote {
  text: string;
  author: string;
  category: Category;
}

export type Category = "Motivation" | "Life" | "Wisdom" | "Success" | "Persistence";

export const categories: Category[] = ["Motivation", "Life", "Wisdom", "Success", "Persistence"];

export const quotes: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Motivation" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
  { text: "The mind is everything. What you think you become.", author: "Buddha", category: "Wisdom" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Wisdom" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs", category: "Life" },
  { text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.", author: "Benjamin Franklin", category: "Wisdom" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Persistence" },
  { text: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Confucius", category: "Persistence" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "Motivation" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis", category: "Motivation" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu", category: "Persistence" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson", category: "Wisdom" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Success" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", category: "Motivation" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "Motivation" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Motivation" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra", category: "Success" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Success" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Motivation" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", category: "Persistence" },
  { text: "The secret to getting ahead is getting started.", author: "Mark Twain", category: "Success" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Persistence" },
];
