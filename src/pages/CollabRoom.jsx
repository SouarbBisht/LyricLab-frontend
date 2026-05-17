import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import toast from "react-hot-toast";

const CollabRoom = ({ song, onClose }) => {

  const user = JSON.parse(localStorage.getItem("user"));

  const ownerId = song.createdBy?._id || song.createdBy;
  const isOwner = ownerId?.toString() === user?.id;

  const [fields, setFields] = useState({
    verse: song.verse || "",
    chorus: song.chorus || "",
    bridge: song.bridge || "",
  });

  const [activeUsers, setActiveUsers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveRequested, setSaveRequested] = useState(false);
  const [requesterName, setRequesterName] = useState("");

  const socketRef = useRef(null);
  const roomId = song._id;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    socketRef.current = io("http://localhost:4000", {
      reconnection: false,
    });

    // Join the song's collab room
    socketRef.current.emit("join_room", {
      roomId,
      name: user?.fullName || "Anonymous",
      email: user?.email || "unknown",
    });

    // Receive online users list
    socketRef.current.on("room_users", (users) => {
      setActiveUsers(users);
    });

    // Receive real-time field updates from other users
    socketRef.current.on("receive_update", ({ field, value }) => {
      setFields((prev) => ({ ...prev, [field]: value }));
    });

    // Owner receives save request from collaborator
    socketRef.current.on("save_requested", ({ name }) => {
      toast(`💾 ${name} has requested a save!`, {
        icon: "🔔",
        duration: 4000,
      });
      setRequesterName(name);
      setSaveRequested(true);
    });

    const handleBeforeUnload = () => {
      socketRef.current.emit("leave_room", roomId);
      socketRef.current.disconnect();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      socketRef.current.emit("leave_room", roomId);
      socketRef.current.disconnect();
    };

  }, [roomId]);

  // Broadcast field change to all users in the room
  const handleChange = (field, value) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    socketRef.current.emit("send_update", { roomId, field, value });
  };

  // Owner saves the current state to the database
  const handleSave = async () => {
    try {
      setSaving(true);
      setSaveRequested(false);
      setRequesterName("");
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:4000/api/music/update/${song._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          songTitle: song.songTitle,
          verse: fields.verse,
          chorus: fields.chorus,
          bridge: fields.bridge,
        }),
      });

      const data = await response.json();

      if (response.status === 200) {
        toast.success("Saved to database!");
      } else {
        toast.error(data.message || "Save failed");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // Collaborator sends a save request to the owner via socket
  const handleRequestSave = () => {
    socketRef.current.emit("request_save", {
      roomId,
      name: user?.fullName || "Anonymous",
    });
    toast.success("Save request sent to owner!");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Save Request Banner — only visible to owner when a collaborator requests */}
        {isOwner && saveRequested && (
          <div className="flex items-center justify-between bg-yellow-50 border border-yellow-300 rounded-2xl px-6 py-4 mb-6">

            <div className="flex items-center gap-3">
              <span className="text-2xl">🔔</span>
              <div>
                <p className="font-semibold text-yellow-800">Save Request!</p>
                <p className="text-sm text-yellow-600">
                  <span className="font-medium">{requesterName}</span> wants you to save the current lyrics
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-gradient-to-r from-[#9A6CE5] to-[#EC4699] text-white px-5 py-2 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Now"}
              </button>
              <button
                onClick={() => { setSaveRequested(false); setRequesterName(""); }}
                className="border border-yellow-300 text-yellow-700 px-4 py-2 rounded-xl font-semibold hover:bg-yellow-100 transition"
              >
                Dismiss
              </button>
            </div>

          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-10">

          {/* Left — title, creator, online users */}
          <div>
            <h1 className="text-4xl font-bold text-black">{song.songTitle}</h1>

            <p className="text-gray-400 text-xs mt-1">
              Created by{" "}
              <span className="font-medium text-gray-600">
                {song.createdBy?.fullName || "Unknown"}
              </span>
            </p>

            <p className="text-gray-500 mt-1 text-sm">
              Collaborating in real-time ·{" "}
              <span className="text-green-500 font-medium">
                {activeUsers.length} {activeUsers.length === 1 ? "user" : "users"} online
              </span>
            </p>

            {/* Online user pills */}
            <div className="flex items-center gap-2 flex-wrap mt-2">
              {activeUsers.map((u) => (
                <div
                  key={u.email}
                  className="flex items-center gap-1 bg-green-50 border border-green-200 px-3 py-1 rounded-full text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                  <span className="font-medium text-green-700">{u.name}</span>
                  <span className="text-gray-400">({u.email})</span>
                </div>
              ))}
            </div>

            {/* Collaborator mode badge */}
            {!isOwner && (
              <p className="text-xs text-yellow-600 bg-yellow-50 border border-yellow-200 px-3 py-1 rounded-full mt-2 inline-block">
                ✏️ Collaborator mode — only the owner can save
              </p>
            )}
          </div>

          {/* Right — action buttons */}
          <div className="flex items-center gap-3">

            {/* Owner Save button with red ping dot when save is requested */}
            {isOwner && (
              <button
                onClick={handleSave}
                disabled={saving}
                className="relative text-white px-6 py-2 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 bg-gradient-to-r from-[#9A6CE5] to-[#EC4699]"
              >
                {saving ? "Saving..." : "Save"}
                {saveRequested && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                )}
              </button>
            )}

            {/* Collaborator Request Save button */}
            {!isOwner && (
              <button
                onClick={handleRequestSave}
                className="border border-[#9A6CE5] text-[#9A6CE5] px-6 py-2 rounded-xl font-semibold hover:bg-purple-50 transition"
              >
                Request Save
              </button>
            )}

            <button
              onClick={onClose}
              className="border border-gray-300 px-5 py-2 rounded-xl text-gray-600 hover:bg-gray-100 transition"
            >
              ← Back
            </button>

          </div>
        </div>

        {/* Lyric Fields */}
        <div className="flex flex-col gap-8">

          <div>
            <h2 className="text-2xl font-bold text-[#9A6CE5] mb-3">Verse</h2>
            <textarea
              value={fields.verse}
              onChange={(e) => handleChange("verse", e.target.value)}
              placeholder="Write the verse..."
              className="w-full h-48 border border-gray-200 rounded-2xl p-5 text-lg outline-none resize-none focus:border-[#9A6CE5] leading-8"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#EC4699] mb-3">Chorus</h2>
            <textarea
              value={fields.chorus}
              onChange={(e) => handleChange("chorus", e.target.value)}
              placeholder="Write the chorus..."
              className="w-full h-48 border border-gray-200 rounded-2xl p-5 text-lg outline-none resize-none focus:border-[#EC4699] leading-8"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-indigo-500 mb-3">Bridge</h2>
            <textarea
              value={fields.bridge}
              onChange={(e) => handleChange("bridge", e.target.value)}
              placeholder="Write the bridge..."
              className="w-full h-48 border border-gray-200 rounded-2xl p-5 text-lg outline-none resize-none focus:border-indigo-500 leading-8"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default CollabRoom;