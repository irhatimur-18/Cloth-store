import React, { useEffect, useMemo, useState } from "react";
import API from "../services/api";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalUsers: 0,
    limit: 10,
  });

  // ==========================================
  // Fetch Users
  // ==========================================
  const fetchUsers = async (currentPage = 1) => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(
        `/admin/users?page=${currentPage}&limit=10`
      );

      if (response.data.success) {
        setUsers(response.data.users || []);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      console.error("Fetch Users Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  // ==========================================
  // Clear Messages
  // ==========================================
  useEffect(() => {
    if (!success && !error) return;

    const timer = setTimeout(() => {
      setSuccess("");
      setError("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [success, error]);

  // ==========================================
  // Filter Users
  // ==========================================
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "all" ||
        user.role === roleFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "blocked" && user.isBlocked) ||
        (statusFilter === "active" && !user.isBlocked);

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );
    });
  }, [users, search, roleFilter, statusFilter]);

  // ==========================================
  // Statistics
  // ==========================================
  const activeUsers = users.filter(
    (user) => !user.isBlocked
  ).length;

  const blockedUsers = users.filter(
    (user) => user.isBlocked
  ).length;

  const adminUsers = users.filter(
    (user) => user.role === "admin"
  ).length;

  // ==========================================
  // Block / Unblock
  // ==========================================
  const handleBlockToggle = async (user) => {
    const action = user.isBlocked
      ? "unblock"
      : "block";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.name}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const endpoint = user.isBlocked
        ? `/admin/users/${user._id}/unblock`
        : `/admin/users/${user._id}/block`;

      const response = await API.put(endpoint);

      if (response.data.success) {
        setSuccess(
          user.isBlocked
            ? "User unblocked successfully."
            : "User blocked successfully."
        );

        await fetchUsers(page);
      }
    } catch (err) {
      console.error("Block/Unblock Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update user status"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // Change Role
  // ==========================================
  const handleRoleChange = async (user) => {
    const newRole =
      user.role === "admin" ? "user" : "admin";

    const confirmed = window.confirm(
      `Change ${user.name}'s role to ${newRole}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const response = await API.put(
        `/admin/users/${user._id}/role`,
        {
          role: newRole,
        }
      );

      if (response.data.success) {
        setSuccess(
          `User role changed to ${newRole} successfully.`
        );

        await fetchUsers(page);
      }
    } catch (err) {
      console.error("Role Update Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update user role"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // Delete User
  // ==========================================
  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${user.name}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const response = await API.delete(
        `/admin/users/${user._id}`
      );

      if (response.data.success) {
        setSuccess("User deleted successfully.");

        if (
          users.length === 1 &&
          page > 1
        ) {
          setPage((prev) => prev - 1);
        } else {
          await fetchUsers(page);
        }
      }
    } catch (err) {
      console.error("Delete User Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete user"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // Create User
  // ==========================================
  const handleCreateUser = async (e) => {
    e.preventDefault();

    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.password.trim()
      ) {
        setError(
          "Name, email and password are required."
        );
        return;
      }

      const response = await API.post(
        "/admin/users",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          role: formData.role,
        }
      );

      if (response.data.success) {
        setSuccess(
          `${
            formData.role === "admin"
              ? "Admin"
              : "User"
          } created successfully.`
        );

        setFormData({
          name: "",
          email: "",
          password: "",
          role: "user",
        });

        setShowCreateModal(false);

        setPage(1);

        await fetchUsers(1);
      }
    } catch (err) {
      console.error(
        "Create User Error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to create user"
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // Form Change
  // ==========================================
  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // Loading State
  // ==========================================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-[500px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />

              <p className="mt-4 text-sm font-medium text-gray-500">
                Loading users...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] p-3 sm:p-5 lg:p-8">
      <div className="mx-auto max-w-[1500px]">

        {/* ======================================
            HEADER
        ====================================== */}
        <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gray-900" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Administration
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
              User Management
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
              Manage customer accounts, permissions,
              access and user activity from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setShowCreateModal(true)
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 active:scale-[0.98] sm:w-auto"
          >
            <span className="text-lg leading-none">
              +
            </span>

            Create User
          </button>
        </div>

        {/* ======================================
            SUCCESS MESSAGE
        ====================================== */}
        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <span className="font-bold">
              ✓
            </span>

            <span>{success}</span>
          </div>
        )}

        {/* ======================================
            ERROR MESSAGE
        ====================================== */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span className="font-bold">
              !
            </span>

            <span>{error}</span>
          </div>
        )}

        {/* ======================================
            STATISTICS
        ====================================== */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">

          {/* Total */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Total Users
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-gray-950 sm:text-3xl">
                  {pagination.totalUsers}
                </h2>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 sm:flex">
                👥
              </div>
            </div>
          </div>

          {/* Active */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Active
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-gray-950 sm:text-3xl">
                  {activeUsers}
                </h2>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 sm:flex">
                ✓
              </div>
            </div>
          </div>

          {/* Blocked */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Blocked
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-gray-950 sm:text-3xl">
                  {blockedUsers}
                </h2>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 sm:flex">
                !
              </div>
            </div>
          </div>

          {/* Admins */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Administrators
                </p>

                <h2 className="mt-2 text-2xl font-semibold text-gray-950 sm:text-3xl">
                  {adminUsers}
                </h2>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 sm:flex">
                ★
              </div>
            </div>
          </div>
        </div>

        {/* ======================================
            FILTER BAR
        ====================================== */}
        <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_auto]">

            {/* Search */}
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name or email..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100"
              />
            </div>

            {/* Role */}
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-gray-400 focus:bg-white"
            >
              <option value="all">
                All Roles
              </option>

              <option value="user">
                Users
              </option>

              <option value="admin">
                Administrators
              </option>
            </select>

            {/* Status */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none focus:border-gray-400 focus:bg-white"
            >
              <option value="all">
                All Status
              </option>

              <option value="active">
                Active
              </option>

              <option value="blocked">
                Blocked
              </option>
            </select>
          </div>
        </div>

        {/* ======================================
            USERS DESKTOP TABLE
        ====================================== */}
        <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:block">

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px]">

              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    User
                  </th>

                  <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Role
                  </th>

                  <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Verification
                  </th>

                  <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Joined
                  </th>

                  <th className="px-6 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-16 text-center"
                    >
                      <p className="text-sm font-medium text-gray-700">
                        No users found
                      </p>

                      <p className="mt-1 text-sm text-gray-400">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="transition hover:bg-gray-50/80"
                    >
                      {/* User */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-900 text-sm font-semibold text-white">
                            {user.avatar ? (
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              user.name
                                ?.charAt(0)
                                .toUpperCase()
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-semibold text-gray-900">
                              {user.name}
                            </p>

                            <p className="mt-0.5 max-w-[240px] truncate text-sm text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "admin"
                              ? "bg-purple-50 text-purple-700 ring-1 ring-purple-100"
                              : "bg-blue-50 text-blue-700 ring-1 ring-blue-100"
                          }`}
                        >
                          {user.role === "admin"
                            ? "Administrator"
                            : "User"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            user.isBlocked
                              ? "bg-red-50 text-red-700 ring-1 ring-red-100"
                              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              user.isBlocked
                                ? "bg-red-500"
                                : "bg-emerald-500"
                            }`}
                          />

                          {user.isBlocked
                            ? "Blocked"
                            : "Active"}
                        </span>
                      </td>

                      {/* Verification */}
                      <td className="px-6 py-5">
                        <span
                          className={`text-sm font-medium ${
                            user.isVerified
                              ? "text-emerald-600"
                              : "text-gray-400"
                          }`}
                        >
                          {user.isVerified
                            ? "Verified"
                            : "Not verified"}
                        </span>
                      </td>

                      {/* Joined */}
                      <td className="px-6 py-5 text-sm text-gray-500">
                        {user.createdAt
                          ? new Date(
                              user.createdAt
                            ).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "-"}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            disabled={actionLoading}
                            onClick={() =>
                              handleRoleChange(user)
                            }
                            className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                          >
                            {user.role === "admin"
                              ? "Make User"
                              : "Make Admin"}
                          </button>

                          <button
                            type="button"
                            disabled={actionLoading}
                            onClick={() =>
                              handleBlockToggle(user)
                            }
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                              user.isBlocked
                                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                : "bg-amber-500 text-white hover:bg-amber-600"
                            }`}
                          >
                            {user.isBlocked
                              ? "Unblock"
                              : "Block"}
                          </button>

                          {user.role !== "admin" && (
                            <button
                              type="button"
                              disabled={actionLoading}
                              onClick={() =>
                                handleDelete(user)
                              }
                              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Desktop Pagination */}
          <Pagination
            page={page}
            pagination={pagination}
            setPage={setPage}
          />
        </div>

        {/* ======================================
            MOBILE / TABLET USER CARDS
        ====================================== */}
        <div className="space-y-3 lg:hidden">

          {filteredUsers.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
              <p className="text-sm font-semibold text-gray-700">
                No users found
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <div
                key={user._id}
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-900 text-sm font-semibold text-white">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        user.name
                          ?.charAt(0)
                          .toUpperCase()
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">
                        {user.name}
                      </p>

                      <p className="truncate text-sm text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      user.role === "admin"
                        ? "bg-purple-50 text-purple-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {user.role === "admin"
                      ? "Admin"
                      : "User"}
                  </span>
                </div>

                {/* Card Details */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-y border-gray-100 py-4">

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Status
                    </p>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        user.isBlocked
                          ? "text-red-600"
                          : "text-emerald-600"
                      }`}
                    >
                      {user.isBlocked
                        ? "Blocked"
                        : "Active"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Verification
                    </p>

                    <p
                      className={`mt-1 text-sm font-semibold ${
                        user.isVerified
                          ? "text-emerald-600"
                          : "text-gray-400"
                      }`}
                    >
                      {user.isVerified
                        ? "Verified"
                        : "Not verified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Joined
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {user.createdAt
                        ? new Date(
                            user.createdAt
                          ).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      User ID
                    </p>

                    <p className="mt-1 truncate text-sm font-medium text-gray-500">
                      {user._id}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() =>
                      handleRoleChange(user)
                    }
                    className="rounded-xl border border-gray-200 px-3 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                  >
                    {user.role === "admin"
                      ? "Make User"
                      : "Make Admin"}
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() =>
                      handleBlockToggle(user)
                    }
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
                      user.isBlocked
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-amber-500 text-white hover:bg-amber-600"
                    }`}
                  >
                    {user.isBlocked
                      ? "Unblock"
                      : "Block"}
                  </button>

                  {user.role !== "admin" && (
                    <button
                      type="button"
                      disabled={actionLoading}
                      onClick={() =>
                        handleDelete(user)
                      }
                      className="col-span-2 rounded-xl bg-red-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50 sm:col-span-1"
                    >
                      Delete User
                    </button>
                  )}
                </div>
              </div>
            ))
          )}

          {/* Mobile Pagination */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <Pagination
              page={page}
              pagination={pagination}
              setPage={setPage}
            />
          </div>
        </div>
      </div>

      {/* ======================================
          CREATE USER MODAL
      ====================================== */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-gray-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                  Administration
                </p>

                <h2 className="mt-1 text-xl font-semibold text-gray-950">
                  Create User
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Add a new user or administrator.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowCreateModal(false)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleCreateUser}
              className="space-y-5 p-5 sm:p-6"
            >
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="user@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleFormChange}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100"
                />
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Account Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100"
                >
                  <option value="user">
                    User
                  </option>

                  <option value="admin">
                    Administrator
                  </option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() =>
                    setShowCreateModal(false)
                  }
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {actionLoading
                    ? "Creating..."
                    : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// Pagination Component
// ==========================================
const Pagination = ({
  page,
  pagination,
  setPage,
}) => {
  return (
    <div className="flex flex-col gap-3 border-t border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

      <p className="text-sm text-gray-500">
        Page{" "}
        <span className="font-semibold text-gray-700">
          {pagination.currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-700">
          {pagination.totalPages}
        </span>
      </p>

      <div className="flex w-full gap-2 sm:w-auto">

        <button
          type="button"
          disabled={page <= 1}
          onClick={() =>
            setPage((prev) => prev - 1)
          }
          className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
        >
          ← Previous
        </button>

        <button
          type="button"
          disabled={
            page >= pagination.totalPages
          }
          onClick={() =>
            setPage((prev) => prev + 1)
          }
          className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default AdminUsers;