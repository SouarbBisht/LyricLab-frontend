import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const MusicLibrary = () => {

  const [music, setMusic] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    songTitle: "",
    verse: "",
    chorus: "",
    bridge: "",
  });

  // ✅ Get logged in user
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ GET ALL MUSIC
  const fetchMusic = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("You are not logged in");
        return;
      }

      const response = await fetch("http://localhost:4000/api/music/all", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 200 && Array.isArray(data)) {
        setMusic(data);
      } else {
        toast.error(data.message || "Failed to load music");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchMusic();
  }, []);

  // ✅ DELETE MUSIC
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:4000/api/music/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 200) {
        toast.success(data.message);
        fetchMusic();
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ✅ START EDIT
  const handleEditClick = (item) => {
    setEditingId(item._id);
    setEditData({
      songTitle: item.songTitle,
      verse: item.verse,
      chorus: item.chorus,
      bridge: item.bridge,
    });
  };

  // ✅ UPDATE MUSIC
  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:4000/api/music/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(editData),
      });

      const data = await response.json();

      if (response.status === 200) {
        toast.success(data.message);
        setEditingId(null);
        fetchMusic();
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ✅ ownership check helper
  // createdBy ab populate ke baad object hai { _id, fullName, email }
  const isOwner = (item) => {
    const ownerId = item.createdBy?._id || item.createdBy;
    return ownerId?.toString() === user?.id;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] px-6 py-14">
      <div className="max-w-7xl mx-auto">

        <div className="mb-12">
          <h1 className="text-5xl font-bold text-black">Music Library</h1>
          <p className="text-gray-500 mt-3 text-lg">Explore, edit, and manage your saved lyrics.</p>
        </div>

        {music.length === 0 ? (
          <p className="text-gray-400 text-lg">No songs yet. Go write one!</p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {music.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl shadow-lg p-7 border border-gray-100 hover:shadow-2xl transition-all duration-300"
              >

                {editingId === item._id ? (
                  <>
                    <input
                      type="text"
                      value={editData.songTitle}
                      onChange={(e) => setEditData({ ...editData, songTitle: e.target.value })}
                      className="w-full border rounded-xl px-4 py-3 mb-5 outline-none"
                      placeholder="Song Title"
                    />
                    <textarea
                      value={editData.verse}
                      onChange={(e) => setEditData({ ...editData, verse: e.target.value })}
                      className="w-full h-32 border rounded-xl p-4 mb-5 outline-none resize-none"
                      placeholder="Verse"
                    />
                    <textarea
                      value={editData.chorus}
                      onChange={(e) => setEditData({ ...editData, chorus: e.target.value })}
                      className="w-full h-32 border rounded-xl p-4 mb-5 outline-none resize-none"
                      placeholder="Chorus"
                    />
                    <textarea
                      value={editData.bridge}
                      onChange={(e) => setEditData({ ...editData, bridge: e.target.value })}
                      className="w-full h-32 border rounded-xl p-4 mb-5 outline-none resize-none"
                      placeholder="Bridge"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleUpdate(item._id)}
                        className="bg-green-500 text-white px-6 py-3 rounded-xl font-semibold"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h1 className="text-3xl font-bold text-black mb-1">{item.songTitle}</h1>

                    {/* ✅ Creator name */}
                    <p className="text-xs text-gray-400 mb-5">
                      by {item.createdBy?.fullName || "Unknown"}
                    </p>

                    <div className="mb-6">
                      <h2 className="text-xl font-semibold text-[#9A6CE5] mb-2">Verse</h2>
                      <p className="text-gray-700 whitespace-pre-line leading-7">{item.verse}</p>
                    </div>

                    <div className="mb-6">
                      <h2 className="text-xl font-semibold text-[#EC4699] mb-2">Chorus</h2>
                      <p className="text-gray-700 whitespace-pre-line leading-7">{item.chorus}</p>
                    </div>

                    <div className="mb-8">
                      <h2 className="text-xl font-semibold text-indigo-500 mb-2">Bridge</h2>
                      <p className="text-gray-700 whitespace-pre-line leading-7">{item.bridge}</p>
                    </div>

                    {/* ✅ Edit/Delete sirf owner ko dikhega */}
                    {isOwner(item) ? (
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleEditClick(item)}
                          className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-5 py-3 rounded-xl font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="bg-red-500 text-white px-5 py-3 rounded-xl font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      // ✅ Non-owner ko sirf read-only badge dikhega
                      <p className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full inline-block">
                        👁 View only
                      </p>
                    )}
                  </>
                )}

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MusicLibrary;