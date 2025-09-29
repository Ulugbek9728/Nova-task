import React from 'react';

function ProductCard(props) {
    const data =props?.data
    return (
        <div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{data?.category}</h3>
                    <p className="text-gray-600 text-sm mt-2">{data?.name}</p>
                    <p className="text-gray-600 text-sm mt-2">Qoldi:{data?.stock}</p>
                    <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-blue-600">${data?.price}</span>
                        <button className="text-sm bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors">
                            Add to Cart
                        </button>
                    </div>
                </div>
        </div>

);
}

export default ProductCard;