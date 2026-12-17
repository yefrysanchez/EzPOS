
const MostSold = () => {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-darkGray/30 p-4 sm:p-5">
      <h3 className="mb-2 text-lg font-bold">Today's Most Sold</h3>
      {mostSold.map((ms, i) => (
        <div key={ms.title} className="h-16 flex items-center gap-4">
          <div className="h-12 w-12 flex-shrink-0 bg-darkGray flex items-center justify-center text-2xl font-bold rounded-xl">
            <span>{i + 1}</span>
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-bold sm:text-base">{ms.title}</span>
            <span className="text-lightGray">
              Order: <span className="text-white font-bold">{ms.value}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MostSold

const mostSold = [
  { title: "Espresso", value: 120 },
  { title: "Cappuccino", value: 114 },
  { title: "Iced Coffee", value: 98 },
  { title: "Breakfast Sandwich", value: 82 },
  { title: "Cold Brew Coffee", value: 75 },
];