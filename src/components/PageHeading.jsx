export default function PageHeading({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">{title}</h1>
      {subtitle && <p className="mt-1 break-words text-sm text-slate-600 sm:text-base">{subtitle}</p>}
    </div>
  )
}
