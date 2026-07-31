import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>
        <h1>Bem vindo ao MyWallet</h1>
        <p>Aqui você gerencia seus investimentos</p>
      </div>

      <div>
        <Button path="/login" children="Login" />
      </div>

      <div>
        <Button path="/register" children="Se Cadastrar" />
      </div>
    </>
  );
}

function Button({ children, path }: { children: string; path: string }) {
  return (
    <Link href={path}>
      {children}
    </Link>
  );
}
