"use client";
import { useEffect, useMemo, useState } from "react";
import { allProducts, categories } from "@/lib/productData";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import { SlidersVertical, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

function paginate(array, page_size, page_number) {
  return array.slice((page_number - 1) * page_size, page_number * page_size);
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pageSize = 6;

  // Seed filters from query params
  useEffect(() => {
    const seed = {};
    if (searchParams.get("onsale")) seed.onsale = true;
    if (searchParams.get("newArrival")) seed.newArrival = true;
    if (searchParams.get("brand")) seed.brand = searchParams.get("brand");
    if (searchParams.get("category")) seed.dressStyle = searchParams.get("category");
    setFilters((prev) => ({ ...prev, ...seed }));
    setPage(1);
  }, [searchParams]);

  // Filtering logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;
    if (filters.type) filtered = filtered.filter((p) => p.name.toLowerCase().includes(filters.type.toLowerCase()));
    if (filters.price) filtered = filtered.filter((p) => {
      const price = Number(p.price.replace(/[^\d.]/g, ""));
      return price >= filters.price[0] && price <= filters.price[1];
    });
    if (filters.color) filtered = filtered.filter((p) => p.color === filters.color);
    if (filters.size) filtered = filtered.filter((p) => p.size === filters.size);
    if (filters.dressStyle) filtered = filtered.filter((p) => p.category && p.category.toLowerCase() === filters.dressStyle.toLowerCase());
    if (filters.onsale) filtered = filtered.filter((p) => p.onSale);
    if (filters.newArrival) filtered = filtered.filter((p) => p.newArrival);
    if (filters.brand) filtered = filtered.filter((p) => p.brand.toLowerCase() === filters.brand.toLowerCase());
    return filtered;
  }, [filters]);

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = paginate(filteredProducts, pageSize, page);

  return (
    <div className="max-w-7xl w-full mx-auto py-10 px-3 relative flex">
      {/* Sidebar - large screens */}
      <aside className="hidden lg:block w-[260px] mr-8">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <div className="mt-4 p-2">
          <h3 className="text-sm font-semibold mb-2">Categories</h3>
          <ul className="space-y-1 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <button className={`hover:underline ${filters.dressStyle === c.id ? 'font-semibold' : ''}`} onClick={() => setFilters((f) => ({ ...f, dressStyle: c.id }))}>{c.name}</button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Sidebar Drawer for mobile/tablet */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed left-0 top-0 bottom-0 h-full w-full sm:w-72 max-w-full overflow-y-auto bg-white z-50 shadow-xl p-6 animate-slide-in-left">
            <button
              className="absolute top-6 right-6 text-gray-500 hover:text-black"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="w-7 h-7" />
            </button>
            <FilterSidebar filters={filters} setFilters={setFilters} />
            <div className="mt-4 p-2">
              <h3 className="text-sm font-semibold mb-2">Categories</h3>
              <ul className="space-y-1 text-sm">
                {categories.map((c) => (
                  <li key={c.id}>
                    <button className={`hover:underline ${filters.dressStyle === c.id ? 'font-semibold' : ''}`} onClick={() => setFilters((f) => ({ ...f, dressStyle: c.id }))}>{c.name}</button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </>
      )}

      {/* Main content */}
      <main className="flex-1">
        {/* Heading and sidebar toggle */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold" data-heading={true}>Products</h1>
          <button
            className="inline-flex items-center gap-2 p-2 rounded-full border border-gray-300 bg-[#F0F0F0] text-sm font-medium hover:bg-gray-100 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open filters"
          >
            <SlidersVertical className='h-5 w-5' />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-1">
          {paginatedProducts.length === 0 && (
            <div className="w-full text-center text-gray-500 py-10">
              No products found.
            </div>
          )}
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-10">
          <button
            className="px-3 py-1 rounded border disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </button>

          <div className="flex gap-2 justify-center flex-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded border ${page === i + 1 ? "bg-black text-white" : ""}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            className="px-3 py-1 rounded border disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </main>

      <style jsx global>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left {
          animation: slide-in-left 0.2s ease;
        }
      `}</style>
    </div>
  );
}
