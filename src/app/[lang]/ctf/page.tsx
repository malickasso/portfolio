import Ctf from "@/components/Ctf";
import PageShell from "@/components/PageShell";
import { getCtfs } from "@/lib/content";
import { resolvePage, subpageMetadata } from "@/lib/page";

export function generateMetadata() {
  return subpageMetadata("ctf", (d) => ({ title: d.nav.ctf, intro: d.ctf.intro }));
}

export default async function CtfPage() {
  const { lang, dict } = await resolvePage();
  const items = await getCtfs();
  return (
    <PageShell lang={lang} dict={dict}>
      <Ctf ctf={dict.ctf} certs={dict.certs} common={dict.common} lang={lang} items={items} />
    </PageShell>
  );
}
