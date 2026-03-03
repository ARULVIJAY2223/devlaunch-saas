export default function Footer() {
  return (
    <footer className="py-16 bg-[#0B0F19] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        <div>
          <h3 className="text-white font-bold">DevLaunch</h3>
          <p className="mt-4 text-sm">All-in-one productivity platform.</p>
        </div>

        <div>
          <h4 className="text-white font-semibold">Product</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Features</li>
            <li>Pricing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>About</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Newsletter</h4>
          <input
            type="email"
            placeholder="Enter email"
            className="mt-4 w-full p-2 rounded bg-gray-800 text-white"
          />
        </div>

      </div>

      <div className="mt-12 text-center text-sm">
        © 2026 DevLaunch. All rights reserved.
      </div>
    </footer>
  );
}