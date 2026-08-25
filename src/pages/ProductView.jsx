import { Link, useParams } from "react-router";
import { useGetProductQuery } from "../services/productApi";

const SingleProductView = () => {
  const { id } = useParams();
  const { data: product } = useGetProductQuery(id);

  if (!product) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="mb-8 text-sm text-gray-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="flex flex-col gap-8 md:flex-row">
        <div className="md:w-1/2">
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="w-full rounded-lg object-cover max-h-125"
          />
          {product.images?.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.slice(0, 4).map((img, i) => (
                <img key={i} src={img} alt="" className="w-20 h-20 rounded-lg object-cover border border-gray-200" />
              ))}
            </div>
          )}
        </div>

        <div className="md:w-1/2 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-gray-500">⭐ {product.rating}</span>
            <span className="text-sm text-gray-400">|</span>
            <span className="text-sm text-gray-500">{product.brand}</span>
          </div>

          <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3">
              <span className="text-gray-500">Category</span>
              <p className="font-medium text-gray-900">{product.category}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <span className="text-gray-500">Stock</span>
              <p className="font-medium text-gray-900">{product.stock} units</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <span className="text-gray-500">Warranty</span>
              <p className="font-medium text-gray-900">{product.warrantyInformation}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <span className="text-gray-500">Shipping</span>
              <p className="font-medium text-gray-900">{product.shippingInformation}</p>
            </div>
          </div>

          <p className="mt-6 text-3xl font-bold text-gray-900">${product.price}</p>

          <div className="mt-8 flex gap-4">
            <button className="flex-1 rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 transition">
              Buy Now
            </button>
            <button className="flex-1 rounded-lg border-2 border-gray-900 px-6 py-3 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-gray-900">{review.reviewerName}</span>
                  <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="text-gray-600 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProductView;
