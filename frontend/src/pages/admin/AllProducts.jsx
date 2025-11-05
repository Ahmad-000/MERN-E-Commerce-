import { Link } from "react-router-dom";
import moment from "moment";
import { useAllProductsQuery } from "../../redux/api/productApiSlice";
import AdminMenu from "./AdminMenu";

const AllProducts = () => {
  const { data, isLoading, isError } = useAllProductsQuery();
  const products = data?.products || data || [];
  // ✅ handles both cases safely
  console.log(products);

  if (isLoading)
    return <div className="text-center py-10 text-lg">Loading...</div>;
  if (isError)
    return (
      <div className="text-center py-10 text-red-600">
        Error loading products
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        {/* <aside className="md:w-1/4 bg-white rounded-xl shadow-md p-4 h-fit"> */}
        <AdminMenu />
        {/* </aside> */}

        {/* Main section */}
        <section className="flex-1 bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              All Products{" "}
              <span className="text-pink-600">({products.length})</span>
            </h2>
            <Link
              to="/admin/createproduct"
              className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
            >
              + Add New Product
            </Link>
          </div>

          {/* Product grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {products.map((product) => (
    <div
      key={product._id}
      className="border rounded-xl shadow-sm hover:shadow-md transition bg-gray-50 overflow-hidden flex flex-col"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-800">
              {product.name}
            </h3>
            <span className="text-xs text-gray-400">
              {moment(product.createdAt).format("MMM D, YYYY")}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-3">
            {product.description?.substring(0, 100)}...
          </p>
        </div>

        <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-200">
          <p className="text-pink-700 font-semibold text-lg">
            ${product.price}
          </p>
          <Link
            to={`/admin/product/update/${product._id}`}
            className="inline-flex items-center gap-1 bg-pink-600 text-white px-3 py-1.5 rounded-md text-sm hover:bg-pink-700 transition"
          >
            Update
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  ))}
</div>


          {products.length === 0 && (
            <div className="text-center text-gray-500 mt-10 text-lg">
              No products found. Create one to get started!
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AllProducts;
