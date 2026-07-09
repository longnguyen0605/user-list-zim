"use client";

import { useMemo, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  active: boolean;
};

type StatusFilter = "all" | "active" | "inactive";
type SortOrder = "asc" | "desc";

type SearchableUserListProps = {
  users: User[];
};

/**
 * Test cases:
 * 1. Renders all users when no filters applied.
 * 2. Search matches by name, case-insensitive.
 * 3. Search matches by email, case-insensitive.
 * 4. Search with no match shows empty state.
 * 5. Status filter "Active" shows only active users.
 * 6. Status filter "Inactive" shows only inactive users.
 * 7. Status filter "All" shows everyone.
 * 8. Sort A-Z orders names ascending.
 * 9. Sort Z-A orders names descending.
 * 10. Combining search + filter + sort works together.
 * 11. Original `users` prop array is not mutated after interactions.
 */
export default function SearchableUserList({ users }: SearchableUserListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const visibleUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = users.filter((user) => {
      const matchesSearch =
        term === "" ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && user.active) ||
        (statusFilter === "inactive" && !user.active);

      return matchesSearch && matchesStatus;
    });

    return [...filtered].sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [users, searchTerm, statusFilter, sortOrder]);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or email..."
          className="min-w-55 flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          className="rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          className="rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="asc">Name: A-Z</option>
          <option value="desc">Name: Z-A</option>
        </select>
      </div>

      {visibleUsers.length === 0 ? (
        <p className="rounded-md border border-dashed border-zinc-300 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          No users found.
        </p>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-zinc-300 text-left dark:border-zinc-700">
              <th className="py-2 pr-4 font-medium">Name</th>
              <th className="py-2 pr-4 font-medium">Email</th>
              <th className="py-2 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b border-zinc-200 dark:border-zinc-800"
              >
                <td className="py-2 pr-4">{user.name}</td>
                <td className="py-2 pr-4">{user.email}</td>
                <td className="py-2 pr-4">
                  <span
                    className={
                      user.active
                        ? "rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700 dark:bg-green-900 dark:text-green-300"
                        : "rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }
                  >
                    {user.active ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
