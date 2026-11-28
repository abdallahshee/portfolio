
const Brand = () => {
  return (
    <div className="group flex items-center gap-3">
      {/* Monogram */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-sm font-bold tracking-tight text-white shadow-sm shadow-teal-600/20 transition-transform duration-200 group-hover:scale-105 dark:bg-teal-500">
        AS
      </div>

      {/* Brand text */}
      <div className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-400">
          Abdallah Shee
        </span>

        <span className="mt-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
          Full-Stack Developer
        </span>
      </div>
    </div>
  )
}

export default Brand
