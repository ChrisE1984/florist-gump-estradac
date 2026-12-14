interface BouquetsLayoutProps {
  children: React.ReactNode;
}

export default function BouquetsLayout({ children }: BouquetsLayoutProps) {
  return (
    <main className="p-8">
      <h1 className="mb-6 text-3xl font-bold text-green-900">Bouquets</h1>
      <p className="text-xl font-bold text-green-700">Build your own Bouquet!</p>
      {children}
    </main>
  );
}