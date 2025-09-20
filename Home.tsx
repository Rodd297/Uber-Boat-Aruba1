import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import BoatCard from '../components/BoatCard';
import { Boat } from '../types';
import './Home.css';

// Real Aruba boat companies with authentic pricing
const mockBoats: Boat[] = [
  {
    id: '1',
    name: 'Living Easy Sport Fishing',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 120, // $480 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: '35ft Bertram yacht specializing in deep-sea fishing. Professional crew with all equipment included.',
    amenities: ['Fishing gear', 'Bait included', 'Cooler', 'Professional captain', 'Catch preparation'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'L.G. Smith Blvd 9, Oranjestad, Aruba'
    },
    rating: 4.5,
    reviews: 8,
    available: true,
    website: 'https://www.livingeasyaruba.com'
  },
  {
    id: '2',
    name: 'Driftwood Fishing Charters',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 120, // $480 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: '35ft Bertram yacht for deep-sea fishing adventures. Catch preparation available at Driftwood Restaurant.',
    amenities: ['Fishing equipment', 'Bait & tackle', 'Professional crew', 'Restaurant preparation', 'Cooler'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'L.G. Smith Blvd 9, Oranjestad, Aruba'
    },
    rating: 4.2,
    reviews: 39,
    available: true,
    website: 'https://www.driftwoodfishingcharters.com'
  },
  {
    id: '3',
    name: 'Mahi Mahi Fishing Charter',
    type: 'fishing-boat',
    capacity: 4,
    pricePerHour: 112.5, // $450 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: '42ft Hatteras Sportfisherman yacht with captain, mate, bait, tackle, and soft drinks included.',
    amenities: ['Professional crew', 'All fishing gear', 'Bait & tackle', 'Soft drinks', 'Captain & mate'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Renaissance Marina Oranjestad, Aruba'
    },
    rating: 4.1,
    reviews: 10,
    available: true,
    website: 'https://www.mahimahifishingcharter.com'
  },
  {
    id: '4',
    name: 'The Hooker Charters',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 108.75, // $435 for 4 hours (half-day)
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: 'Professional fishing charter targeting Great Barracuda, Amberjack, Bonito, and Mahi Mahi.',
    amenities: ['Fishing equipment', 'Professional guide', 'Cooler', 'Bait included', 'Life jackets'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Noord, Aruba'
    },
    rating: 4.3,
    reviews: 15,
    available: true,
    website: 'https://www.thehookercharters.com'
  },
  {
    id: '5',
    name: 'Ke Pasa Fishing Charter',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 125, // $500 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: 'Half-day fishing trips targeting Great Barracuda, Amberjack, Bonito, and Mahi Mahi species.',
    amenities: ['Professional crew', 'Fishing gear', 'Bait included', 'Cooler', 'Expert guide'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Oranjestad, Aruba'
    },
    rating: 4.4,
    reviews: 12,
    available: true,
    website: 'https://www.kepasafishing.com'
  },
  {
    id: '6',
    name: 'High Times Bertram 33\'',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 115, // $460 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: '33ft Bertram yacht for half-day fishing adventures targeting various Caribbean species.',
    amenities: ['Professional captain', 'Fishing equipment', 'Bait & tackle', 'Cooler', 'Safety equipment'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Oranjestad, Aruba'
    },
    rating: 4.2,
    reviews: 8,
    available: true,
    website: 'https://www.hightimesbertram.com'
  }
];

const Home: React.FC = () => {
  const [selectedBoat, setSelectedBoat] = useState<Boat | null>(null);

  const handleBookBoat = (boat: Boat) => {
    setSelectedBoat(boat);
    // In a real app, this would navigate to booking page with boat pre-selected
    console.log('Booking boat:', boat);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Explore Aruba's Waters with
            <span className="highlight"> Uber Boat</span>
          </h1>
          <p className="hero-subtitle">
            Book premium boat rides around Aruba's stunning coastline. 
            From speedboats to luxury yachts, we have the perfect vessel for your adventure.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <Star className="stat-icon" fill="currentColor" />
              <span>4.8/5 Rating</span>
            </div>
            <div className="stat">
              <MapPin className="stat-icon" />
              <span>50+ Locations</span>
            </div>
            <div className="stat">
              <Clock className="stat-icon" />
              <span>24/7 Service</span>
            </div>
          </div>
          <Link to="/book" className="cta-button">
            Book Your Ride
            <ArrowRight className="cta-icon" />
          </Link>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop" alt="Boat in Aruba waters" />
        </div>
      </section>

      {/* Featured Boats Section */}
      <section className="featured-boats">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Boats</h2>
            <p className="section-subtitle">
              Choose from our premium selection of boats and yachts
            </p>
          </div>
          
          <div className="boats-grid">
            {mockBoats.map((boat) => (
              <BoatCard
                key={boat.id}
                boat={boat}
                onBook={handleBookBoat}
              />
            ))}
          </div>

          <div className="view-all">
            <Link to="/book" className="view-all-btn">
              View All Boats
              <ArrowRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Uber Boat Aruba?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Instant Booking</h3>
              <p>Book your boat ride in seconds with our streamlined booking process.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🛡️</div>
              <h3>Safety First</h3>
              <p>All boats are regularly inspected and equipped with safety equipment.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Competitive pricing with no hidden fees or surprise charges.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⭐</div>
              <h3>Top Rated</h3>
              <p>Highly rated captains and boats with excellent customer reviews.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
