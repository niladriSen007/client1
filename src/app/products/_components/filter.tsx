"use client"
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Filter = () => {

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

   const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("sort", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };


  return (
    <div>
      <span>Sort by : </span>
      <select name="sort" id="sort" className="p-2 border rounded-md bg-white" onChange={(e)=> handleFilter(e.target.value)} >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">Price (asc)</option>
        <option value="desc">Price (desc)</option>
      </select>
    </div>
  )
}
export default Filter