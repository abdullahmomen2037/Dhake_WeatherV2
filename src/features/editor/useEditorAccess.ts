import { useQuery } from "@tanstack/react-query";
import { blocksClient } from "../../lib/blocks/client";

const EDITOR_ROLE = "editor";

type MeUser = {
  roles?: unknown;
  permissions?: unknown;
};

/** In a project with companies a person's roles come back grouped by company; a plain list is accepted too. */
function roleSlugs(roles: unknown): string[] {
  if (Array.isArray(roles)) return roles.filter((role): role is string => typeof role === "string");
  if (roles && typeof roles === "object") {
    return Object.values(roles as Record<string, unknown>)
      .flatMap((group) => (Array.isArray(group) ? group : []))
      .filter((role): role is string => typeof role === "string");
  }
  return [];
}

export function hasEditorRole(roles: unknown): boolean {
  return roleSlugs(roles).includes(EDITOR_ROLE);
}

/** Reads the signed-in person's own account, to see whether they hold the Editor role. */
export function useCurrentUser() {
  return useQuery({
    queryFn: () => blocksClient.iam.me(),
    queryKey: ["iam", "me"],
    staleTime: 60_000
  });
}

export type EditorAccess = "loading" | "editor" | "not-editor" | "refused";

/** Whether the signed-in person may open the editors' area. A refused read is not "not an editor". */
export function useEditorAccess(): EditorAccess {
  const me = useCurrentUser();
  if (me.isLoading) return "loading";
  if (me.isError) return "refused";
  const user = (me.data?.data ?? {}) as MeUser;
  return hasEditorRole(user.roles) ? "editor" : "not-editor";
}
