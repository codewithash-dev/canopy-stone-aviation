import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-900 to-blue-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              EXPLORE
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              TAKE TO THE SKIES
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              FLIGHT TRAINING • AIRCRAFT RENTAL • SALES • MANAGEMENT • SERVICE
            </p>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-blue-100">
              Enjoy modern and legacy aircraft rentals for solo practice, dual instruction, or scenic trips. Our flexible booking keeps you current, confident, and flying on your schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Three Service Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Aircraft Rental */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">ALL IN ONE PLACE</h3>
                <h4 className="text-xl font-semibold text-gray-800 mb-4">EVERYTHING YOU NEED TO FLY</h4>
                <h5 className="text-lg font-semibold text-gray-700 mb-4">AIRCRAFT RENTAL</h5>
              </div>
              <p className="text-gray-600 mb-6">
                Enjoy modern and legacy aircraft rentals for solo practice, dual instruction, or scenic trips. Our flexible booking keeps you current, confident, and flying on your schedule.
              </p>
              <Link
                href="/aircraft-rental"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold"
              >
                VIEW FLEET
              </Link>
            </div>

            {/* Cirrus Experience */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">CIRRUS EXPERIENCE</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Whether you're training in the SR Series or transitioning into ownership, our expert team helps you embrace the Cirrus Life with confidence.
              </p>
              <Link
                href="/cirrus-life"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold"
              >
                DISCOVER CIRRUS
              </Link>
            </div>

            {/* Pilot Training */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">PILOT TRAINING</h3>
              </div>
              <p className="text-gray-600 mb-6">
                From discovery flights to professional certifications, our FAA-approved instructors guide you every step of the way—whether you're flying for fun or building a career.
              </p>
              <Link
                href="/pilot-training"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold"
              >
                LEARN TO FLY
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cirrus Authorized Training Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              CIRRUS AUTHORIZED TRAINING<br />& SERVICE CENTER
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-6">
              At Canopy Stone Aviation, we're proud to be an <strong>Official Cirrus Authorized Training Center</strong>. Cirrus represents the pinnacle of modern general aviation—combining advanced avionics, performance, and the revolutionary <strong>CAPS® parachute system</strong> for unmatched safety.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Whether you're a new pilot, transitioning into a technologically advanced cockpit, or preparing for ownership, our <strong>Cirrus-Authorized instructors</strong> ensure your training is as safe, efficient, and enjoyable as possible.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              From <strong>transition courses</strong> to <strong>owner instruction</strong> and <strong>ongoing flight support</strong>, Canopy Stone gives you the confidence to master the most advanced aircraft in the industry.
            </p>
            <div className="text-center">
              <Link
                href="/cirrus-life"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-md hover:bg-blue-700 transition-colors font-semibold text-lg"
              >
                Train in a Cirrus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Sky. No Limits Section */}
      <section className="py-20 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ALL SKY.<br />NO LIMITS.
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100">
            More than a flight school—Canopy Stone Aviation is your partner in the journey from student to seasoned aviator. From Cirrus Authorized training and aircraft rentals to ownership management and maintenance, our team is here to guide you with professionalism and personal attention.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 px-8 py-4 rounded-md hover:bg-blue-50 transition-colors font-semibold text-lg"
          >
            START FLYING TODAY
          </Link>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            VISIT OUR CHARLOTTE-AREA LOCATIONS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Location 1 */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">COMING SOON</h3>
              <p className="text-gray-600 mb-4">
                3670 Airport Loop<br />
                Salisbury, NC 28147
              </p>
              <a
                href="https://www.google.com/maps?q=3670+Airport+Loop+Salisbury,+NC+28147"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                View on Map
              </a>
            </div>

            {/* Location 2 */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">CHARLOTTE-MONROE EXECUTIVE AIRPORT</h3>
              <p className="text-gray-600 mb-4">
                1650 Aviation Drive<br />
                Monroe, NC 28110
              </p>
              <a
                href="https://www.google.com/maps?q=1650+Aviation+Drive+Monroe,+NC+28110"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                View on Map
              </a>
            </div>

            {/* Location 3 */}
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">CONCORD-PADGETT REGIONAL AIRPORT</h3>
              <p className="text-gray-600 mb-4">
                8700 Aviation Boulevard NW<br />
                Concord, NC 28027
              </p>
              <a
                href="https://www.google.com/maps?q=8700+Aviation+Boulevard+NW+Concord,+NC+28027"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                View on Map
              </a>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold"
            >
              CONTACT US
            </Link>
          </div>
          <p className="text-center text-gray-500 mt-4">Mid-Carolina Regional Airport</p>
        </div>
      </section>
    </div>
  );
}
