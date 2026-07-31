import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>
        <h1>Bem vindo ao MyWallet</h1>
        <p>Aqui você gerencia seus investimentos</p>
      </div>

      <div>
        <Button path="/login">Login</Button>
      </div>

      <div>
        <Button path="/register">Se Cadastrar</Button>
      </div>
    </>
  );
}

function Button({ children, path }: { children: React.ReactNode; path: string }) {
  return (
    <button>
      <Link href={path}>{children}</Link>
    </button>
  );
}