function About() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">About Us</h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          We are a team dedicated to creating amazing digital experiences. Our
          mission is to build products that make a difference in the lives of
          our users.
        </p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 border border-blue-200">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Founded with a passion for innovation, we've grown from a small team
          to a diverse group of professionals working towards a common goal.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Every day, we strive to deliver excellence and exceed expectations of
          our clients and partners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">
            Our Values
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>Integrity
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>Innovation
            </li>
            <li className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>Excellence
            </li>
          </ul>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">
            Our Vision
          </h4>
          <p className="text-gray-700">
            To be the leading provider of innovative solutions that empower
            businesses and individuals to achieve their goals.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
