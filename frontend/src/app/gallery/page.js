'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { apiFetch } from '../../utils/api';
import { Image, Calendar, MapPin } from 'lucide-react';

export default function Gallery() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await apiFetch('/academic/events');
        if (res.success) {
          setEvents(res.events);
        }
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Static high fidelity stock images representation for demonstration
  const mockImages = [
    { title: 'Relay Sprint Winners', category: 'Sports', desc: 'Relay Sprint team holding gold trophies.', url: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=500&auto=format&fit=crop&q=60' },
    { title: 'Robotics Project presentation', category: 'Science', desc: 'Students showing working robotic sensor.', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop&q=60' },
    { title: 'Dramatic Plays performance', category: 'Cultural', desc: 'Standard 9th performing theatre drama.', url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&auto=format&fit=crop&q=60' },
    { title: 'Football Championship Finals', category: 'Sports', desc: 'Final match score details and goal celebrations.', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60' },
    { title: 'Solar energy models representation', category: 'Science', desc: 'Mini solar grid representation project.', url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&auto=format&fit=crop&q=60' },
    { title: 'Choir singing competition', category: 'Cultural', desc: 'School choir singing traditional composition.', url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop&q=60' },
  ];

  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Sports', 'Science', 'Cultural'];

  const filteredImages = activeCategory === 'All' 
    ? mockImages 
    : mockImages.filter(img => img.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent_40%)]"></div>
        <div className="mx-auto max-w-4xl relative z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">School Event Gallery</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Take a visual tour of Horizon Academy. Highlighting campus achievements, sports celebrations, and science projects.
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-12 space-y-12">
        
        {/* Category Toggles */}
        <div className="flex justify-center gap-3 flex-wrap">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                  : 'bg-card-bg text-slate-600 border-border-color hover:border-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div key={idx} className="bg-card-bg border border-border-color rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
                  {img.category}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">{img.title}</h4>
                <p className="text-xs text-muted-text">{img.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Events Schedule logs */}
        <section className="space-y-6 pt-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Image className="h-5 w-5 text-primary" />
            Recent Logged Events
          </h2>
          {loading ? (
            <div className="text-xs text-muted-text">Loading events logs...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((ev, idx) => (
                <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-white">{ev.title}</h3>
                  <p className="text-xs text-muted-text leading-relaxed">{ev.description}</p>
                  <div className="flex gap-4 pt-1 text-[10px] text-muted-text">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{new Date(ev.date).toDateString()}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{ev.location}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
