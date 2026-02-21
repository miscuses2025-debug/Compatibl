import React from 'react';
import './styles.css';  // Assuming styles are in a separate CSS file

// Profile Component
const Profile = () => {
    return (
        <div className="profile">
            <h2>Profile</h2>
            {/* Profile content goes here */}
        </div>
    );
};

// Discover Component
const Discover = () => {
    return (
        <div className="discover">
            <h2>Discover</h2>
            {/* Discover content goes here */}
        </div>
    );
};

// Certifications Component
const Certifications = () => {
    return (
        <div className="certifications">
            <h2>Certifications</h2>
            {/* Certifications content goes here */}
        </div>
    );
};

// Employer Dashboard Component
const EmployerDashboard = () => {
    return (
        <div className="employer-dashboard">
            <h2>Employer Dashboard</h2>
            {/* Dashboard content goes here */}
        </div>
    );
};

// Analytics Component
const Analytics = () => {
    return (
        <div className="analytics">
            <h2>Analytics</h2>
            {/* Analytics content goes here */}
        </div>
    );
};

// Main Hospitality OS Component
const HospitalityOS = () => {
    return (
        <div className="hospitality-os">
            <Profile />
            <Discover />
            <Certifications />
            <EmployerDashboard />
            <Analytics />
        </div>
    );
};

export default HospitalityOS;