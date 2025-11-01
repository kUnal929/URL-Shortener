import { useState, useEffect } from "react";
import "./App.css";
import Auth from "./components/Auth";
import CreateUrl from "./components/CreateUrl";
import UrlList from "./components/UrlList";
import { fetchUrls, deleteUrl } from "./utils/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [urls, setUrls] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadUrls = async (authToken) => {
    if (!authToken) return;

    setLoading(true);
    try {
      const data = await fetchUrls(authToken);
      setUrls(data || []);
    } catch (error) {
      console.log("Error fetching URLs:", error);
      setMessage("Failed to load URLs");
      setUrls([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUrl(id, token);
      setMessage("URL deleted!");
      loadUrls(token);
    } catch (error) {
      setMessage("Error deleting URL");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setMessage("Copied to clipboard!");
    setTimeout(() => setMessage(""), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUrls([]);
    setMessage("Logged out successfully");
  };

  useEffect(() => {
    if (token) {
      loadUrls(token);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">
          URL Shortener
        </h1>

        {message && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        {!token ? (
          <Auth
            setToken={setToken}
            setMessage={setMessage}
            onAuthSuccess={loadUrls}
          />
        ) : loading ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : (
          <div>
            <CreateUrl
              token={token}
              setMessage={setMessage}
              onUrlCreated={() => loadUrls(token)}
              onLogout={handleLogout}
            />
            <UrlList
              urls={urls}
              onDelete={handleDelete}
              onCopy={copyToClipboard}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
