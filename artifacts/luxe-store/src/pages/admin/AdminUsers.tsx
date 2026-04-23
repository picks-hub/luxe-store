import { useState } from "react";
import { motion } from "framer-motion";
import { Search, UserX, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { useAdminListUsers, useAdminBlockUser } from "@workspace/api-client-react";

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useAdminListUsers({ query: { search: search || undefined, page, limit: 20 } } as any);
  const toggleBlock = useAdminBlockUser();

  const users = (data as any)?.users ?? data ?? [];
  const totalPages = (data as any)?.totalPages ?? 1;

  const handleToggleBlock = (userId: number, isBlocked: boolean) => {
    toggleBlock.mutate({ id: userId, isBlocked: !isBlocked } as any, {
      onSuccess: () => { toast.success(isBlocked ? "User unblocked" : "User blocked"); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to update user"),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Users</h1>
      </div>

      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search users..." className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none" />
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">User</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Phone</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Role</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Joined</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-b border-border animate-pulse">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3"><div className="h-4 bg-muted rounded w-24" /></td>
                    ))}
                  </tr>
                ))
              ) : (Array.isArray(users) ? users : []).length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-muted-foreground">No users found</td></tr>
              ) : (Array.isArray(users) ? users : []).map((user: any) => (
                <motion.tr key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium flex-shrink-0">
                        {user.name?.[0]}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        {user.email && <p className="text-xs text-muted-foreground">{user.email}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{user.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-muted text-muted-foreground"}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">{new Date(user.createdAt).toLocaleDateString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${user.isBlocked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                      {user.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {user.role !== "admin" && (
                      <button
                        onClick={() => handleToggleBlock(user.id, user.isBlocked)}
                        disabled={toggleBlock.isPending}
                        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-colors disabled:opacity-50 ${user.isBlocked ? "border-green-200 text-green-600 hover:bg-green-50" : "border-red-200 text-red-600 hover:bg-red-50"}`}
                      >
                        {user.isBlocked ? <><UserCheck size={12} /> Unblock</> : <><UserX size={12} /> Block</>}
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 p-4 border-t border-border">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors">Prev</button>
            <span className="text-xs text-muted-foreground">{page} / {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors">Next</button>
          </div>
        )}
      </div>
    </div>
  );
}
