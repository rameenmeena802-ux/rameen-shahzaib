import React from 'react';  // ✅ YEH LINE ADD KAREIN
import { 
  Compass, Target, Rocket, Heart, Star, Globe, Book, Music, Camera, 
  Coffee, Sun, Moon, Cloud, Trees, Home, Briefcase, GraduationCap, Trophy, 
  Sparkles, Crown, Diamond, Award, Zap, Flame, Shield, Anchor, Plane, 
  Ship, Car, Bike, Phone, Mail, User, Users, Smile, Laugh, PartyPopper, Gift 
} from 'lucide-react';

const FutureDreams = () => {
  const dreams = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Achieve New Heights',
      description: 'May you soar higher in all your endeavors and reach for the stars.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Goals Accomplished',
      description: 'Every goal you set, every dream you chase - may they all become reality.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Love & Happiness',
      description: 'Surrounded by love, filled with happiness, blessed with beautiful moments.',
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'New Adventures',
      description: 'Exciting journeys await you, full of discoveries and wonderful experiences.',
    },
    // Agar Trees icon use karna hai toh:
    // {
    //   icon: <Trees className="w-8 h-8" />,
    //   title: 'Grow Like a Tree',
    //   description: 'May you grow strong and wise with each passing year.',
    // },
  ];

  return (
    <section className="min-h-screen-safe relative py-20 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-charcoal/20 to-luxury-black" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl gold-text mb-4">
            Dreams & Aspirations
          </h2>
          <p className="font-body text-xl text-luxury-cream/70 max-w-2xl mx-auto">
            Looking forward to the amazing journey ahead
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6" />
        </div>

        {/* Dreams grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dreams.map((dream, index) => (
            <div
              key={index}
              className="glass-panel p-8 rounded-xl hover-lift group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-luxury-black shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {dream.icon}
                </div>
                <div>
                  <h3 className="font-display text-xl text-gold-300 mb-2">
                    {dream.title}
                  </h3>
                  <p className="font-body text-luxury-cream/70">
                    {dream.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Personal message box */}
        <div className="mt-16">
          <div className="glass-panel p-8 md:p-12 rounded-xl text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="font-display text-2xl gold-text mb-4">
                A Message for Your Future
              </h3>
              <p className="font-body text-lg text-luxury-cream/80 leading-relaxed mb-8">
                As you step into this new year of your life, remember that the universe
                is conspiring to make all your dreams come true. You have the power to
                shape your destiny, and I believe in you more than words can express.
                This year, may you find success in every step, joy in every moment,
                and love in every heart that you touch.
              </p>

              <div className="inline-flex items-center gap-4 border-t border-gold-500/30 pt-8">
                <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500/50" />
                <span className="font-elegant text-xl text-gold-400">
                  Onwards and Upwards
                </span>
                <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Add your dreams button */}
        <div className="mt-8 text-center">
          <p className="font-body text-luxury-cream/50 text-sm">
            Customize this section with personal dreams and goals for Shahzaib
          </p>
        </div>
      </div>
    </section>
  );
};

export default FutureDreams;