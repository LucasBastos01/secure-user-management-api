import { User } from "../../user/user.entity";

export function toLoginResponse(user: User) {
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    type: user.type,
    status: user.status,
    created_at: user.created_at,
  };
}
