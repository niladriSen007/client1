import Carousel from "@/components/shared/carousel"

const page = () => {
  return (
    <div className="grid grid-cols-4 max-w-7xl mx-auto gap-4 p-4">
      <div className="w-full col-span-3 flex">
        <Carousel />
      </div>
      <div className="w-full col-span-1 flex flex-col gap-4">
        <div className="rounded-[32px] flex flex-col gap-2 p-4 bg-white border border-gray-200 shadow-md">
          <span className="font-semibold text-xl">Popular Colors</span>
          <div className="flex gap-4 ">
            {
              ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"].map((color) => (
                <div
                  key={color}
                  className="w-10 h-10 rounded-full border-6 border-white shadow-2xl"
                  style={{ backgroundColor: color }}
                />
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
export default page