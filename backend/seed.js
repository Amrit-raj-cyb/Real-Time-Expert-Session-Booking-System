/**
 * Database Seed Script
 * Populates the database with sample experts and available slots
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Expert = require('./src/models/Expert');
const Booking = require('./src/models/Booking');
const connectDB = require('./src/config/db');

const experts = [
  {
    name: 'Dr. Priya Sharma',
    category: 'Mental Health',
    experience: 12,
    rating: 4.9,
    bio: 'Licensed clinical psychologist specializing in cognitive behavioral therapy, stress management, and anxiety disorders. I have helped over 1,000 clients achieve mental wellness and live fulfilling lives.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
      { date: '2026-05-13', timeSlots: ['10:00 AM', '11:00 AM', '12:00 PM', '04:00 PM'] },
      { date: '2026-05-14', timeSlots: ['09:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'] },
    ],
  },
  {
    name: 'James Mitchell',
    category: 'Fitness',
    experience: 8,
    rating: 4.7,
    bio: 'Certified personal trainer and sports nutrition coach. Specializing in strength training, HIIT, and body transformation programs. Former NCAA athlete with a passion for helping others reach their fitness peaks.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['06:00 AM', '07:00 AM', '08:00 AM', '05:00 PM', '06:00 PM'] },
      { date: '2026-05-13', timeSlots: ['06:00 AM', '07:00 AM', '05:00 PM', '06:00 PM'] },
      { date: '2026-05-15', timeSlots: ['07:00 AM', '08:00 AM', '04:00 PM', '05:00 PM'] },
    ],
  },
  {
    name: 'Sarah Chen',
    category: 'Nutrition',
    experience: 10,
    rating: 4.8,
    bio: 'Registered dietitian and functional medicine practitioner. Expert in gut health, hormonal balance through diet, and plant-based nutrition. Author of "Eat Your Way to Wellness".',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
      { date: '2026-05-14', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM'] },
      { date: '2026-05-15', timeSlots: ['10:00 AM', '02:00 PM', '03:00 PM'] },
    ],
  },
  {
    name: 'Michael Torres',
    category: 'Career',
    experience: 15,
    rating: 4.6,
    bio: 'Executive career coach and LinkedIn Top Voice. Specializing in career transitions, leadership development, and interview preparation. Helped 500+ professionals land their dream roles at Fortune 500 companies.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
      { date: '2026-05-13', timeSlots: ['09:00 AM', '10:00 AM', '03:00 PM', '04:00 PM'] },
      { date: '2026-05-16', timeSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
    ],
  },
  {
    name: 'Amelia Johnson',
    category: 'Finance',
    experience: 20,
    rating: 4.9,
    bio: 'Certified Financial Planner (CFP) and wealth management expert. Specializing in retirement planning, investment strategy, and tax optimization. Former Goldman Sachs VP with a client portfolio of $500M+.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amelia',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM'] },
      { date: '2026-05-14', timeSlots: ['09:00 AM', '10:00 AM', '03:00 PM', '04:00 PM'] },
      { date: '2026-05-15', timeSlots: ['11:00 AM', '12:00 PM', '01:00 PM'] },
    ],
  },
  {
    name: 'Raj Patel',
    category: 'Technology',
    experience: 11,
    rating: 4.7,
    bio: 'Senior software architect and startup mentor. Expert in system design, cloud architecture (AWS/GCP), and AI/ML integration. Ex-Google engineer who has built products serving millions of users.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Raj',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'] },
      { date: '2026-05-13', timeSlots: ['10:00 AM', '11:00 AM', '12:00 PM', '03:00 PM'] },
      { date: '2026-05-16', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
    ],
  },
  {
    name: 'Dr. Anita Verma',
    category: 'Medical',
    experience: 18,
    rating: 4.8,
    bio: 'Board-certified internal medicine physician and telemedicine expert. Specializing in preventive care, chronic disease management, and second medical opinions. MBBS, MD from AIIMS Delhi.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM'] },
      { date: '2026-05-13', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'] },
      { date: '2026-05-14', timeSlots: ['02:00 PM', '03:00 PM', '04:00 PM'] },
    ],
  },
  {
    name: 'Kevin O\'Brien',
    category: 'Business',
    experience: 22,
    rating: 4.5,
    bio: 'Serial entrepreneur and business growth consultant. Founded and exited 3 companies. Expert in business strategy, fundraising, go-to-market, and scaling startups from 0 to 1. MBA from Harvard Business School.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin',
    availableSlots: [
      { date: '2026-05-13', timeSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
      { date: '2026-05-14', timeSlots: ['10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM'] },
      { date: '2026-05-15', timeSlots: ['09:00 AM', '10:00 AM', '03:00 PM', '04:00 PM'] },
    ],
  },
  {
    name: 'Dr. Elena Rodriguez',
    category: 'Education',
    experience: 14,
    rating: 4.6,
    bio: 'EdD in curriculum design and learning sciences. Expert in personalized learning strategies, academic coaching, and study skills. Former MIT professor who has helped thousands of students ace their exams and admissions.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    availableSlots: [
      { date: '2026-05-12', timeSlots: ['11:00 AM', '12:00 PM', '01:00 PM', '04:00 PM'] },
      { date: '2026-05-14', timeSlots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
      { date: '2026-05-15', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM'] },
    ],
  },
  {
    name: 'David Park',
    category: 'Legal',
    experience: 16,
    rating: 4.7,
    bio: 'Senior partner and legal consultant specializing in startup law, IP protection, and contract review. Advised 200+ startups on legal structure, fundraising docs, and regulatory compliance. Bar certified in CA and NY.',
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    availableSlots: [
      { date: '2026-05-13', timeSlots: ['09:00 AM', '10:00 AM', '03:00 PM', '04:00 PM'] },
      { date: '2026-05-14', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
      { date: '2026-05-16', timeSlots: ['10:00 AM', '11:00 AM', '03:00 PM', '04:00 PM'] },
    ],
  },
];

const seed = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Expert.deleteMany({});
    await Booking.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert experts
    const inserted = await Expert.insertMany(experts);
    console.log(`✅ Seeded ${inserted.length} experts successfully`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
