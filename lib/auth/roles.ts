export type UserRole = "FREELANCER" | "CLIENT"

export function isClient(role?: string | null): role is UserRole {
  return role === "CLIENT"
}

export function isFreelancer(role?: string | null): role is UserRole {
  return role === "FREELANCER"
}
