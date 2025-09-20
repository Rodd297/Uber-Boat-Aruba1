import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Search } from 'lucide-react';
import BoatCard from '../components/BoatCard';
import { Boat } from '../types';
import './BookRide.css';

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
  },
  {
    id: '7',
    name: 'J-String Fishing Charter',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 120, // $480 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: 'Professional fishing charter offering half-day trips targeting Caribbean game fish species.',
    amenities: ['Professional crew', 'Fishing equipment', 'Bait included', 'Cooler', 'Expert guide'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Oranjestad, Aruba'
    },
    rating: 4.3,
    reviews: 18,
    available: true,
    website: 'https://www.jstringfishing.com'
  },
  {
    id: '8',
    name: 'Tropic Charters',
    type: 'fishing-boat',
    capacity: 6,
    pricePerHour: 125, // $500 for 4 hours
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
    description: 'Specialized fishing charter targeting Great Barracuda, Amberjack, Bonito, and Mahi Mahi.',
    amenities: ['Professional guide', 'Fishing equipment', 'Bait included', 'Cooler', 'Safety equipment'],
    location: {
      lat: 12.5211,
      lng: -70.0369,
      address: 'Oranjestad, Aruba'
    },
    rating: 4.4,
    reviews: 22,
    available: true,
    website: 'https://www.tropiccharters.com'
  }
];

const BookRide: React.FC = () => {
  const [searchFilters, setSearchFilters] = useState({
    date: '',
    time: '',
    passengers: 1,
    location: '',
    boatType: 'all'
  });

  const [filteredBoats, setFilteredBoats] = useState(mockBoats);

  const handleFilterChange = (key: string, value: string | number) => {
    const newFilters = { ...searchFilters, [key]: value };
    setSearchFilters(newFilters);
    
    // Filter boats based on search criteria
    let filtered = mockBoats.filter(boat => {
      if (newFilters.boatType !== 'all' && boat.type !== newFilters.boatType) {
        return false;
      }
      if (newFilters.passengers > boat.capacity) {
        return false;
      }
      if (newFilters.location && !boat.location.address.toLowerCase().includes(newFilters.location.toLowerCase())) {
        return false;
      }
      return boat.available;
    });
    
    setFilteredBoats(filtered);
  };

  const handleBookBoat = (boat: Boat) => {
    // In a real app, this would open a booking modal or navigate to booking form
    console.log('Booking boat:', boat);
    alert(`Booking ${boat.name} for ${searchFilters.passengers} passengers!`);
  };

  const boatTypes = [
    { value: 'all', label: 'All Boats' },
    { value: 'speedboat', label: 'Speedboat' },
    { value: 'yacht', label: 'Yacht' },
    { value: 'catamaran', label: 'Catamaran' },
    { value: 'fishing-boat', label: 'Fishing Boat' }
  ];

  return (
    <div className="book-ride">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Book Your Boat Ride</h1>
          <p className="page-subtitle">
            Find and book the perfect boat for your Aruba adventure
          </p>
        </div>

        {/* Search Filters */}
        <div className="search-filters">
          <div className="filter-row">
            <div className="filter-group">
              <label className="filter-label">
                <Calendar className="filter-icon" />
                Date
              </label>
              <input
                type="date"
                className="filter-input"
                value={searchFilters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                <Clock className="filter-icon" />
                Time
              </label>
              <input
                type="time"
                className="filter-input"
                value={searchFilters.time}
                onChange={(e) => handleFilterChange('time', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                <Users className="filter-icon" />
                Passengers
              </label>
              <select
                className="filter-input"
                value={searchFilters.passengers}
                onChange={(e) => handleFilterChange('passengers', parseInt(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">
                <MapPin className="filter-icon" />
                Location
              </label>
              <input
                type="text"
                className="filter-input"
                placeholder="e.g., Palm Beach"
                value={searchFilters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                <Search className="filter-icon" />
                Boat Type
              </label>
              <select
                className="filter-input"
                value={searchFilters.boatType}
                onChange={(e) => handleFilterChange('boatType', e.target.value)}
              >
                {boatTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              Available Boats ({filteredBoats.length})
            </h2>
            <p className="results-subtitle">
              {searchFilters.date && `For ${searchFilters.date}`}
              {searchFilters.time && ` at ${searchFilters.time}`}
              {searchFilters.passengers > 1 && ` • ${searchFilters.passengers} passengers`}
            </p>
          </div>

          {filteredBoats.length > 0 ? (
            <div className="boats-grid">
              {filteredBoats.map((boat) => (
                <BoatCard
                  key={boat.id}
                  boat={boat}
                  onBook={handleBookBoat}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🚤</div>
              <h3>No boats found</h3>
              <p>Try adjusting your search filters to find available boats.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookRide;
