export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr]">
        <aside>
        <nav aria-label="Левое меню">
            <ul>
                <li>123</li>
            </ul>
        </nav>
        </aside>
        {children}
    </div>
  )
}