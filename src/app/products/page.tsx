import { Suspense } from "react"
import Categories from "./_components/categories"
import ProductCard from "./_components/product-card"
import { products } from "./utils"
import Filter from "./_components/filter"


const page = () => {
  return (
    <div className="w-full max-w-7xl mx-auto ">
      <Suspense fallback={<div>Loading...</div>}>
        <Categories />
      </Suspense>
      <div className="text-end my-4 ">
        <Filter />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/*   <Link
        href={category ? `/products/?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </Link> */}
    </div>
  )
}
export default page 