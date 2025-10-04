import { useState } from "react";

function ProductCard({ name, description, price, image }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-80 hover:shadow-2xl transition flex flex-col">
      {/* Imagen */}
      <img src={image} alt={name} className="h-48 w-full object-cover" />

      {/* Contenido */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-bold text-gray-800">{name}</h2>
        <p className="text-gray-500 text-sm mt-1 flex-grow">{description}</p>
        <p className="text-blue-600 font-bold mt-2 text-lg">${price}</p>
      </div>

      {/* Botón de like */}
      <div className="p-4 border-t">
        <button
          onClick={() => setLiked(!liked)}
          className={`w-full px-4 py-2 rounded-lg text-white font-medium transition 
            ${liked ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
        >
          {liked ? "❤️ Me gusta" : "🤍 Dar like"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
