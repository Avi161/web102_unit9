import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="logo">
                    <Heart className="logo-icon" />
                    <span>Vipassana</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/create" className="nav-link create-btn">Create New Post</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
