'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              Canopy Stone Aviation
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {/* Training & Rental Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                onMouseEnter={() => setTrainingOpen(true)}
                onMouseLeave={() => setTrainingOpen(false)}
              >
                TRAINING & RENTAL
              </button>
              {trainingOpen && (
                <div
                  className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50"
                  onMouseEnter={() => setTrainingOpen(true)}
                  onMouseLeave={() => setTrainingOpen(false)}
                >
                  <Link href="/pilot-training" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    PILOT TRAINING
                  </Link>
                  <Link href="/aircraft-rental" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    AIRCRAFT RENTAL
                  </Link>
                  <Link href="/cirrus-life" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    CIRRUS LIFE
                  </Link>
                  <Link href="/meet-our-staff" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    MEET OUR STAFF
                  </Link>
                </div>
              )}
            </div>

            {/* Aircraft Services Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                AIRCRAFT SERVICES
              </button>
              {servicesOpen && (
                <div
                  className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link href="/maintenance" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    MAINTENANCE
                  </Link>
                  <Link href="/detailing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    DETAILING
                  </Link>
                  <Link href="/management" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    MANAGEMENT
                  </Link>
                </div>
              )}
            </div>

            <Link href="/sales" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              SALES
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
              CONTACT
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link href="/pilot-training" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              PILOT TRAINING
            </Link>
            <Link href="/aircraft-rental" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              AIRCRAFT RENTAL
            </Link>
            <Link href="/cirrus-life" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              CIRRUS LIFE
            </Link>
            <Link href="/meet-our-staff" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              MEET OUR STAFF
            </Link>
            <Link href="/maintenance" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              MAINTENANCE
            </Link>
            <Link href="/detailing" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              DETAILING
            </Link>
            <Link href="/management" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              MANAGEMENT
            </Link>
            <Link href="/sales" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              SALES
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              CONTACT
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
