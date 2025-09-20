import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Star, MoreVertical } from 'lucide-react';
import { Booking } from '../types';
import './MyRides.css';

// Mock data for user bookings with real Aruba boats
const mockBookings: Booking[] = [
  {
    id: '1',
    boatId: '1',
    boat: {
      id: '1',
      name: 'Living Easy Sport Fishing',
      type: 'fishing-boat',
      capacity: 6,
      pricePerHour: 120,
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
    userId: 'user1',
    startTime: new Date('2024-01-15T10:00:00'),
    endTime: new Date('2024-01-15T14:00:00'),
    duration: 4,
    totalPrice: 480,
    status: 'confirmed',
    pickupLocation: 'L.G. Smith Blvd Marina',
    dropoffLocation: 'L.G. Smith Blvd Marina',
    passengers: 4,
    specialRequests: 'Please prepare our catch at the restaurant',
    createdAt: new Date('2024-01-10T09:00:00')
  },
  {
    id: '2',
    boatId: '2',
    boat: {
      id: '2',
      name: 'Driftwood Fishing Charters',
      type: 'fishing-boat',
      capacity: 6,
      pricePerHour: 120,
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
    userId: 'user1',
    startTime: new Date('2024-01-20T17:00:00'),
    endTime: new Date('2024-01-20T20:00:00'),
    duration: 3,
    totalPrice: 360,
    status: 'completed',
    pickupLocation: 'L.G. Smith Blvd Marina',
    dropoffLocation: 'L.G. Smith Blvd Marina',
    passengers: 2,
    specialRequests: 'Catch preparation at Driftwood Restaurant',
    createdAt: new Date('2024-01-12T14:30:00')
  },
  {
    id: '3',
    boatId: '3',
    boat: {
      id: '3',
      name: 'Mahi Mahi Fishing Charter',
      type: 'fishing-boat',
      capacity: 4,
      pricePerHour: 112.5,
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
    userId: 'user1',
    startTime: new Date('2024-01-25T09:00:00'),
    endTime: new Date('2024-01-25T15:00:00'),
    duration: 6,
    totalPrice: 675,
    status: 'pending',
    pickupLocation: 'Renaissance Marina',
    dropoffLocation: 'Renaissance Marina',
    passengers: 4,
    specialRequests: 'Group fishing adventure',
    createdAt: new Date('2024-01-18T11:15:00')
  }
];

const MyRides: React.FC = () => {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

  const filteredBookings = bookings.filter(booking => 
    filter === 'all' || booking.status === filter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#f59e0b';
      case 'confirmed':
        return '#10b981';
      case 'completed':
        return '#6b7280';
      case 'cancelled':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'confirmed':
        return '✅';
      case 'completed':
        return '🏁';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleBookingAction = (booking: Booking, action: string) => {
    console.log(`${action} booking:`, booking.id);
    // In a real app, this would handle the actual action
    alert(`${action} booking ${booking.id}`);
  };

  return (
    <div className="my-rides">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Rides</h1>
          <p className="page-subtitle">
            Manage your boat bookings and view ride history
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {[
            { key: 'all', label: 'All Rides', count: bookings.length },
            { key: 'pending', label: 'Pending', count: bookings.filter(b => b.status === 'pending').length },
            { key: 'confirmed', label: 'Confirmed', count: bookings.filter(b => b.status === 'confirmed').length },
            { key: 'completed', label: 'Completed', count: bookings.filter(b => b.status === 'completed').length },
            { key: 'cancelled', label: 'Cancelled', count: bookings.filter(b => b.status === 'cancelled').length }
          ].map(tab => (
            <button
              key={tab.key}
              className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
              onClick={() => setFilter(tab.key as any)}
            >
              {tab.label}
              <span className="tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Bookings List */}
        <div className="bookings-list">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-image">
                  <img src={booking.boat.image} alt={booking.boat.name} />
                  <div className="status-badge" style={{ backgroundColor: getStatusColor(booking.status) }}>
                    {getStatusIcon(booking.status)}
                    <span>{booking.status}</span>
                  </div>
                </div>

                <div className="booking-content">
                  <div className="booking-header">
                    <h3 className="boat-name">{booking.boat.name}</h3>
                    <div className="booking-actions">
                      <button className="action-btn">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="booking-details">
                    <div className="detail-row">
                      <Calendar className="detail-icon" />
                      <span>{formatDate(booking.startTime)}</span>
                    </div>
                    <div className="detail-row">
                      <Clock className="detail-icon" />
                      <span>{formatTime(booking.startTime)} - {formatTime(booking.endTime)}</span>
                    </div>
                    <div className="detail-row">
                      <Users className="detail-icon" />
                      <span>{booking.passengers} passengers</span>
                    </div>
                    <div className="detail-row">
                      <MapPin className="detail-icon" />
                      <span>{booking.pickupLocation} → {booking.dropoffLocation}</span>
                    </div>
                  </div>

                  {booking.specialRequests && (
                    <div className="special-requests">
                      <strong>Special Requests:</strong> {booking.specialRequests}
                    </div>
                  )}

                  <div className="booking-footer">
                    <div className="price-info">
                      <span className="duration">{booking.duration} hours</span>
                      <span className="price">${booking.totalPrice}</span>
                    </div>
                    <div className="booking-buttons">
                      {booking.status === 'pending' && (
                        <>
                          <button 
                            className="btn-secondary"
                            onClick={() => handleBookingAction(booking, 'Cancel')}
                          >
                            Cancel
                          </button>
                          <button 
                            className="btn-primary"
                            onClick={() => handleBookingAction(booking, 'Confirm')}
                          >
                            Confirm
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button 
                          className="btn-secondary"
                          onClick={() => handleBookingAction(booking, 'Cancel')}
                        >
                          Cancel Booking
                        </button>
                      )}
                      {booking.status === 'completed' && (
                        <button 
                          className="btn-primary"
                          onClick={() => handleBookingAction(booking, 'Rate')}
                        >
                          <Star size={16} />
                          Rate Experience
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-bookings">
              <div className="no-bookings-icon">🚤</div>
              <h3>No rides found</h3>
              <p>You don't have any rides in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyRides;
