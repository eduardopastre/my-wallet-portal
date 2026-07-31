import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>
        <h1>Bem vindo ao MyWallet</h1>
        <p>Aqui você gerencia seus investimentos</p>
      </div>

      <div>
        <LinkButton path="/login" children="Login" />
      </div>

      <div>
        <LinkButton path="/register" children="Se Cadastrar" />
      </div>
    </>
  );
}

function LinkButton({ children, path }: { children: string; path: string }) {
  return (
    <Link href={path}>
      {children}
    </Link>
  );
}
