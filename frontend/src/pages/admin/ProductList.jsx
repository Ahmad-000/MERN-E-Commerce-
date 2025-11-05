import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useCreateProductMutation,
  useUploadProductImageMutation,
} from "../../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../../redux/api/categoryApiSlice";
import { toast } from "react-toastify";
import AdminMenu from "./AdminMenu";

const ProductList = () => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState(0);
  const [imageUrl, setImageUrl] = useState(null);
  const navigate = useNavigate();

  const [uploadProductImage] = useUploadProductImageMutation();
  const [createProduct] = useCreateProductMutation();
  const { data: categories } = useFetchCategoriesQuery();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = new FormData();
      productData.append("image", image);
      productData.append("name", name);
      productData.append("description", description);
      productData.append("price", price);
      productData.append("category", category);
      productData.append("quantity", quantity);
      productData.append("brand", brand);
      productData.append("countInStock", stock);

      const { data } = await createProduct(productData);

      if (data?.error) {
        toast.error("Product creation failed. Try Again.");
      } else {
        toast.success(`${data?.name} has been created`);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Product creation failed. Try Again.");
    }
  };

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);

    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res.message);
      setImage(res.image);
      setImageUrl(res.image);
      console.log({image , res ,imageUrl})
    } catch (error) {
      toast.error(error?.data?.message || error.error);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 bg-white text-gray-800">
      <div className="flex flex-col md:flex-row gap-6">
        <AdminMenu />

        <div className="md:w-3/4 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            Create Product
          </h2>

          {imageUrl && (
            <div className="text-center mb-5">
              <img
                src={imageUrl}
                alt="product"
                className="mx-auto max-h-[200px] rounded-lg shadow-md"
              />
            </div>
          )}

          {/* Upload Image */}
          <div className="mb-6">
            <label className="border-2 border-dashed border-gray-300 text-gray-600 px-4 py-8 block w-full text-center rounded-lg cursor-pointer font-medium hover:bg-gray-50 transition">
              {image ? image.name : "Click to Upload Image"}
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={uploadFileHandler}
                className="hidden"
              />
            </label>
          </div>

          {/* Product Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Grid 1: Name & Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label htmlFor="name" className="font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="price" className="font-medium mb-1">
                  Price
                </label>
                <input
                  type="number"
                  id="price"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>

            {/* Grid 2: Quantity & Brand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label htmlFor="quantity" className="font-medium mb-1">
                  Quantity
                </label>
                <input
                  type="number"
                  id="quantity"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="brand" className="font-medium mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  id="brand"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label htmlFor="description" className="font-medium mb-1">
                Description
              </label>
              <textarea
                id="description"
                className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none resize-none min-h-[120px]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            {/* Grid 3: Stock & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label htmlFor="stock" className="font-medium mb-1">
                  Count In Stock
                </label>
                <input
                  type="text"
                  id="stock"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="category" className="font-medium mb-1">
                  Category
                </label>
                <select
                  id="category"
                  className="p-3 border rounded-lg bg-gray-50 text-gray-800 focus:ring-2 focus:ring-pink-500 outline-none"
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  {categories?.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-right">
              <button
                type="submit"
                className="py-3 px-8 mt-3 rounded-lg text-lg font-semibold bg-pink-600 text-white hover:bg-pink-700 transition"
              >
                Create Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
