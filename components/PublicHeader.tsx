import { ArrowUpRight, Layers3 } from "lucide-react";
export default function PublicHeader() {
  return (
    <header className="between publicHead">
      <a href="/" className="logo">
        <Layers3 size={28} />
        Prepverse
      </a>
      <a className="row" href="/">
        My practice <ArrowUpRight size={16} />
      </a>
    </header>
  );
}
