export type UserCardProps = {
  id: number
  name: string
  company: {
    name: string
  }
}

export default function UserCard({ name, company }: UserCardProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="card card-hover flex items-center gap-4 p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
        {initials}
      </span>
      <div className="min-w-0">
        <h2 className="truncate font-semibold text-slate-500">{name}</h2>
        <p className="truncate text-sm text-slate-500">{company.name}</p>
      </div>
    </div>
  )
}
