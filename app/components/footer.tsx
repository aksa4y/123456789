// components/Footer.tsx

export function Footer({ children }: React.PropsWithChildren<{}>) {
  // Если нет кастомного контента — не рендерим футер
  if (!children) return null;

  return (
    <footer className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-800">
      <div className="details flex justify-center text-sm text-gray-500 dark:text-gray-400">
        {children}
      </div>
    </footer>
  );
}