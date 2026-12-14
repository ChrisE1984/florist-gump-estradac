interface AboutLayoutProps {
  children: React.ReactNode;
}

export default function AboutLayout({ children }: AboutLayoutProps) {
    return(<main className="p-8">
      <h1 className="mb-6 text-3xl font-bold text-green-900">About</h1>
      <p className="text-xl font-bold text-green-700">We&apos;re a local collective growing flowers since 1890.</p>
     {children}
    </main>
    );
}

