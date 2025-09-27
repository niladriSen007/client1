import { Card } from "@/components/ui/card"

const steps = [
  {
    id: 1,
    title: "Shopping Cart",
  },
  {
    id: 2,
    title: "Shipping Address",
  },
  {
    id: 3,
    title: "Payment Method",
  },
];
const currentStep = 1

const Page = () => {
  return (
    <Card className="w-full bg-gradient-to-r from-green-50 via-purple-50 to-green-100 py-12 rounded-4xl shadow-lg border-2 border-green-200">
      {/* multi step progress bar */}
      <div className="relative mx-auto flex w-full max-w-2xl items-center justify-between px-6">
        <div
          className=" absolute left-16 right-16 top-1/3 -translate-y-1/2 h-[2px]  bg-green-400"
          aria-hidden="true"
        />
        {steps.map((step) => {
          const isActive = step?.id === currentStep

          return (
            <div key={step?.id} className="flex flex-col items-center ">
              <div
                key={step?.id}
                className={`relative z-[1] flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${isActive
                  ? "border-green-400 bg-green-500 text-white "
                  : "border-green-200 bg-white text-slate-600"
                  }`}
              >
                {step?.id}
              </div>
              <p className="mt-4 w-32 text-center text-xs font-medium text-slate-700">{step?.title}</p>
            </div>
          )
        })}
      </div>


       <div className="w-full flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-7/12 shadow-lg border-1 border-gray-100 p-8 rounded-lg flex flex-col gap-8">
            
        </div>
       </div>
    </Card>
  )
}

export default Page