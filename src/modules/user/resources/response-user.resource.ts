import { User } from "../user.entity";

export function toUserResponse(user: User | null) {
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    type: user.type,
    status: user.status,
    created_at: user.created_at,
    updated_at: user.updated_at,
  };
}
