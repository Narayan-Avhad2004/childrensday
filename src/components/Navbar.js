import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const items = [
    { name: 'Home', to: '/' },
    { name: 'Activities', to: '/activities' },
    { name: 'Wishes', to: '/wishes' },
    { name: 'Send Wish', to: '/send' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="zap">⚡</span>
          <span>Kid's Fest</span>
        </div>
        <nav className="nav" aria-label="Main navigation">
          {items.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
