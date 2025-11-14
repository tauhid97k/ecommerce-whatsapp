import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <main className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Connect with Buyers & Sellers
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
            A powerful directory and CRM platform with integrated WhatsApp communication.
            Find the right business partners and grow your network.
          </p>
          <div className="mt-10 flex items-center justify-center gap-6">
            <Link
              href="/directory"
              className="rounded-md bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800"
            >
              Browse Directory
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
            >
              Get Started
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold">
              1
            </div>
            <h3 className="mt-4 text-lg font-semibold">Create Your Profile</h3>
            <p className="mt-2 text-sm text-gray-600">
              Register as a buyer or seller and showcase your business
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold">
              2
            </div>
            <h3 className="mt-4 text-lg font-semibold">Search & Connect</h3>
            <p className="mt-2 text-sm text-gray-600">
              Find the right partners using our powerful search and filters
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold">
              3
            </div>
            <h3 className="mt-4 text-lg font-semibold">Communicate via WhatsApp</h3>
            <p className="mt-2 text-sm text-gray-600">
              Connect instantly through WhatsApp or send bulk campaigns
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
