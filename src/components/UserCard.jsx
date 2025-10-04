import { useState } from "react";

function UserCard({ name, bio, image }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-80 flex flex-col items-center hover:shadow-2xl transition">
      {/* Header con imagen */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 w-full h-24"></div>
      
      {/* Avatar */}
      <img 
        src={image} 
        alt={name} 
        className="w-24 h-24 object-cover rounded-full border-4 border-white -mt-12 shadow-md"
      />

      {/* Nombre y bio */}
      <div className="p-4 text-center">
        <h2 className="text-lg font-bold text-gray-800">{name}</h2>
        <p className="text-gray-500 text-sm mt-1">{bio}</p>
      </div>

      {/* Botón seguir */}
      <button
        onClick={() => setFollowing(!following)}
        className={`mb-4 px-5 py-2 rounded-full font-medium transition 
          ${following ? "bg-red-500 text-white hover:bg-red-600" : "bg-blue-500 text-white hover:bg-blue-600"}`}
      >
        {following ? "✅ Siguiendo" : "➕ Seguir"}
      </button>
    </div>
  );
}

export default UserCard;
