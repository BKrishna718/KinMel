import { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import { FaBars } from "react-icons/fa";
import { useLazyGetProductBySearchQuery } from "../../services/productApi";
import { useGetCategoryQuery } from "../../services/categoryApi";
import { useDebounce } from "../../hooks/useDebounce";

const Toolbar = ({ setMenuToggle, searchQuery, setSearchQuery }) => {
  const nav = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  const debouncedQuery = useDebounce(searchQuery, 300);
  const [triggerSearch, { data }] = useLazyGetProductBySearchQuery();
  const { data: categories } = useGetCategoryQuery();

  const productResults = debouncedQuery.length >= 1 ? data?.products ?? [] : [];

  const matchedCategory = useMemo(() => {
    if (!debouncedQuery || !categories) return null;
    const q = debouncedQuery.toLowerCase();
    return categories.find(
      (c) => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    );
  }, [debouncedQuery, categories]);

  useEffect(() => {
    if (debouncedQuery.length >= 1) {
      triggerSearch(debouncedQuery);
      setSearchOpen(true);
    } else {
      setSearchOpen(false);
    }
  }, [debouncedQuery, triggerSearch]);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleSelectProduct = (id) => {
    nav(`/product/${id}`);
    setSearchQuery("");
    setSearchOpen(false);
  };

  const handleSelectCategory = (slug) => {
    setSearchQuery("");
    setSearchOpen(false);
    nav(`/category/${slug}`);
  };

  const highlight = (text, q) => {
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="font-bold underline">{text.slice(idx, idx + q.length)}</span>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div className="sticky top-14 z-40 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 h-12">
          <button
            onClick={() => setMenuToggle((prev) => !prev)}
            className="p-2 rounded-lg text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors flex-shrink-0"
            aria-label="Toggle menu"
          >
            <FaBars className="w-5 h-5" />
          </button>

          <div ref={searchRef} className="relative flex-1 max-w-md">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="block w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 text-sm text-gray-900 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400"
              />
            </div>

            {searchOpen && debouncedQuery.length >= 1 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">
                {matchedCategory && (
                  <button
                    onClick={() => handleSelectCategory(matchedCategory.slug)}
                    className="w-full px-4 py-2.5 hover:bg-indigo-50 transition-colors text-left border-b border-gray-100"
                  >
                    <p className="text-sm font-medium text-indigo-700">
                      {highlight(matchedCategory.name, debouncedQuery)}
                    </p>
                  </button>
                )}

                {productResults.length === 0 && !matchedCategory ? (
                  <div className="px-4 py-3 text-sm text-gray-500">No products found</div>
                ) : productResults.length > 0 ? (
                  <ul>
                    {productResults.map((p) => (
                      <li key={p.id}>
                        <button
                          onClick={() => handleSelectProduct(p.id)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                        >
                          <img src={p.thumbnail} alt="" className="w-10 h-10 rounded object-cover flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm text-gray-900 truncate">
                              {highlight(p.title, debouncedQuery)}
                            </p>
                            <p className="text-xs text-gray-400">{p.category}</p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
