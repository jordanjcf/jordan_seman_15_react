import { useState } from "react";

function Card({ name, description, price, image }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 w-72 flex flex-col items-center hover:shadow-xl transition">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-44 object-cover rounded-lg"
      />

      <h2 className="mt-3 text-lg font-semibold">{name}</h2>
      <p className="text-gray-600 text-sm mt-1 text-center">{description}</p>
      <p className="text-blue-600 font-bold mt-2">${price}</p>

      <button
        onClick={() => setLiked(!liked)}
        className={`mt-4 px-4 py-2 rounded-lg text-white font-medium transition 
          ${liked ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
      >
        {liked ? "❤️ Me gusta" : "🤍 Dar like"}
      </button>
    </div>
  );
}

export default Card;
