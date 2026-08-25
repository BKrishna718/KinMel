import { useMemo } from "react";
import { Link, useNavigate, useParams, useSearchParams, useOutletContext } from "react-router";
import { useGetProductByCategoryQuery, useGetProductsQuery } from "../services/productApi";
import { useGetCategoryQuery } from "../services/categoryApi";
import Pagination from "@rc-component/pagination";
import "@rc-component/pagination/assets/index.css";

const MAX_PAGES = 10;
const PAGE_SIZE = 10;

const Home = () => {
  const { cat } = useParams();
  const nav = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { menuOpen, searchQuery } = useOutletContext();

  const currentPage = Math.max(1, parseInt(searchParams.get("page") || "1", 10));

  const { data } = useGetProductsQuery({ page: currentPage, limit: PAGE_SIZE });
  const { data: categories } = useGetCategoryQuery();
  const { data: categoryProduct } = useGetProductByCategoryQuery(cat);

  const matchedCategorySlug = useMemo(() => {
    if (!searchQuery || !categories) return null;
    const q = searchQuery.toLowerCase();
    const match = categories.find(
      (c) => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    );
    return match?.slug ?? null;
  }, [searchQuery, categories]);

  const displayCategory = cat || matchedCategorySlug;

  const { data: searchCategoryProducts } = useGetProductByCategoryQuery(
    matchedCategorySlug,
    { skip: !matchedCategorySlug }
  );

  let productData;

  if (cat && categoryProduct) {
    productData = categoryProduct;
  } else if (matchedCategorySlug && searchCategoryProducts) {
    productData = searchCategoryProducts;
  } else {
    productData = data;
  }

  const rawTotal = productData?.total ?? 0;
  const total = Math.min(rawTotal, MAX_PAGES * PAGE_SIZE);

  const handlePageChange = (page) => {
    setSearchParams({ page: page.toString() });
  };

  const handleCategoryClick = (slug) => {
    nav(`/category/${slug}`);
  };

  const handleRemoveCategory = () => {
    nav("/");
  };

  return (
    <div className="flex-1 flex gap-6 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
      {menuOpen && (
        <aside className="w-56 shrink-0 overflow-y-auto">
          <div className="sticky top-0">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">Categories</p>
            <ul className="space-y-1">
              {categories?.map((c) => (
                <li key={c?.slug}>
                  <button
                    onClick={() => handleCategoryClick(c?.slug)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors text-left ${
                    displayCategory === c?.slug
                      ? "bg-indigo-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <span className="truncate">{c?.name}</span>
                    {displayCategory === c?.slug && (
                      <span
                        role="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveCategory();
                        }}
                        className="text-white/70 hover:text-white text-xs"
                      >
                        ✕
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productData?.products?.map((product) => (
            <div key={product?.id} className="border border-gray-300 p-4 rounded-lg bg-white hover:shadow-lg transition-shadow">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product?.images[0]}
                  alt={product?.title}
                  className="rounded w-full h-64 object-cover"
                />
              </Link>
              <h1 className="text-lg font-semibold text-gray-800 mt-3 line-clamp-2">
                {product?.title}
              </h1>
              <h3 className="text-base font-bold text-black mt-2">
                Rs {product?.price}
              </h3>
            </div>
          ))}
        </section>

        <div className="flex justify-center mt-8">
          <Pagination
            current={currentPage}
            total={total}
            pageSize={PAGE_SIZE}
            onChange={handlePageChange}
            hideOnSinglePage
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
