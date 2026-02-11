export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6">
            <p className="text-sm text-muted-foreground">
              © 2026 Om Ambole. Designed and built with systems thinking.
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <p className="text-sm text-muted-foreground">
              Applying to{" "}
              <a 
                href="https://www.summerofbitcoin.org/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
                style={{ fontWeight: 500 }}
              >
                Summer of Bitcoin
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
