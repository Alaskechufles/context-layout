import { UserContext } from "../context/UserContext";
import { useContext } from "react";

function Contact() {
  const { user } = useContext(UserContext);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
        <p className="text-gray-700 text-lg">
          We'd love to hear from you. Get in touch with us today! {user}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Send us a Message
          </h3>
          <form className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Email</h4>
            <p className="text-gray-700">contact@example.com</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-600">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Phone</h4>
            <p className="text-gray-700">+1 (555) 123-4567</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-600">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              Address
            </h4>
            <p className="text-gray-700">
              123 Main Street
              <br />
              City, State 12345
            </p>
          </div>
          <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-600">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Hours</h4>
            <p className="text-gray-700">
              Mon - Fri: 9:00 AM - 6:00 PM
              <br />
              Sat: 10:00 AM - 4:00 PM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
