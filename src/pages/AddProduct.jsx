import { useForm } from "react-hook-form";
import { useGetProductADDMutation } from "../services/addApi";

const Add = () => {
  const { register, handleSubmit } = useForm();
  const [addProduct] = useGetProductADDMutation();

  const onSubmit = async (formData) => {
    try {
      await addProduct(formData).unwrap();
      alert("Product added successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6 space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Add Product</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Title
            </label>
            <input
              {...register("title")}
              type="text"
              id="title"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="Product title"
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Description
            </label>
            <textarea
              {...register("description")}
              id="description"
              required
              rows={3}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="Product description"
            />
          </div>
          <div>
            <label
              htmlFor="price"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Price
            </label>
            <input
              {...register("price")}
              type="number"
              id="price"
              step="0.01"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="0.00"
            />
          </div>
          <div>
            <label
              htmlFor="category"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Category
            </label>
            <input
              {...register("category")}
              type="text"
              id="category"
              required
              className="w-full border border-gray-300 rounded-lg p-2.5 text-sm"
              placeholder="e.g. smartphones"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-blue-700"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default Add;
