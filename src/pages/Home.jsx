import { UserContext } from "../context/UserContext";
import { useContext } from "react";

function Home() {
  const { user, setUser } = useContext(UserContext);

  function formSubmit() {}
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Home {user}
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          This is your home page. It's the first page visitors see when they
          arrive at your website.
        </p>
        <form onSubmit={formSubmit}>
          <input type="text" onChange={(e) => setUser(e.target.value)} />
          <button type="submit">Cambiar User</button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
          <h3 className="text-xl font-semibold text-blue-900 mb-2">
            Feature 1
          </h3>
          <p className="text-gray-700">
            Discover amazing features on our platform.
          </p>
        </div>
        <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-600">
          <h3 className="text-xl font-semibold text-green-900 mb-2">
            Feature 2
          </h3>
          <p className="text-gray-700">
            Experience seamless integration and ease of use.
          </p>
        </div>
        <div className="bg-purple-50 rounded-lg p-6 border-l-4 border-purple-600">
          <h3 className="text-xl font-semibold text-purple-900 mb-2">
            Feature 3
          </h3>
          <p className="text-gray-700">
            Get support and updates whenever you need them.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
