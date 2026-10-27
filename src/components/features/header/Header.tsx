function Header() {
  return (
    <header className="flex items-center justify-end gap-3 border-b border-slate-200 bg-white px-8 py-4">
      <input
        type="search"
        placeholder="Search products..."
        className="w-full max-w-md rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
      />
    </header>
  )
}

export default Header