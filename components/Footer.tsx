import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">CONTACT DETAILS</h3>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Email</strong><br />
                frontdesk@canopystoneaviation.com
              </p>
              <p>
                <strong>Phone</strong><br />
                980-263-9025
              </p>
              <p>
                <strong>Address</strong><br />
                1650 Aviation Drive<br />
                Monroe, NC 28110<br />
                <br />
                8700 Aviation Boulevard NW<br />
                Concord, NC 28027
              </p>
            </div>
          </div>

          {/* What We Do */}
          <div>
            <h3 className="text-lg font-semibold mb-4">WHAT WE DO</h3>
            <p className="text-gray-300">
              We are Canopy Stone Aviation.
              <br /><br />
              A Cirrus Authorized Flight Center. Cirrus Authorized Full Service Center, and Certified Aircraft Management Company. We will take you from zero hours to your full CFI/CFII (Certificated Flight Instructor and CFI-Instrument) certificate and then help you purchase and maintain your own aircraft.
              <br /><br />
              With 28 rental aircraft, the sky is the limit on where you want to go.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">QUICK LINKS</h3>
            <div className="space-y-2 text-gray-300">
              <Link href="/pilot-training" className="block hover:text-white">
                Pilot Training
              </Link>
              <Link href="/aircraft-rental" className="block hover:text-white">
                Aircraft Rental
              </Link>
              <Link href="/cirrus-life" className="block hover:text-white">
                Cirrus Life
              </Link>
              <Link href="/contact" className="block hover:text-white">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; Copyright {new Date().getFullYear()}. Canopy Stone Aviation - A Cirrus Certified Partner</p>
        </div>
      </div>
    </footer>
  );
}
