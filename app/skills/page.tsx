import UserCard, { type UserCardProps } from "@/components/UserCard"

export default async function SkillsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  const users: UserCardProps[] = await res.json()

  return (
    <div className="page-container">
      <div className="mb-8 text-center">
        <h1 className="page-title">Top Freelancers</h1>
        <p className="mt-2 text-slate-600">
          Discover talented professionals ready for your next project
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserCard key={user.id} {...user} />
        ))}
      </div>
    </div>
  )
}
