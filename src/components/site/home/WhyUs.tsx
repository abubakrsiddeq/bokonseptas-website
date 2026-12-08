import { Img } from "@/components/Img";
import { delay, SectionHeader } from "../ui";

const ITEMS = [
  {
    title: "Bred Erfaring",
    text: "Vårt team har dyp klinisk og praktisk erfaring med demens og kognitive utfordringer.",
    icon: "/img/site/bred-erfaring.png",
  },
  {
    title: "Kvalifisert Personell",
    text: "Sertifiserte norske helsearbeidere sikrer trygg, pålitelig og ekspertomsorg.",
    icon: "/img/site/kvalifisert-personell.png",
  },
  {
    title: "Innovasjon i Omsorg",
    text: "Vi kombinerer medfølelse med banebrytende velferdsteknologi for bedre livskvalitet.",
    icon: "/img/site/innovasjon-i-omsorg.png",
  },
  {
    title: "Fremtidsrettede Løsninger",
    text: "Vi forbereder oss på morgendagens omsorgsbehov med fremtidsrettede løsninger.",
    icon: "/img/site/fremtidsrettede-losninger.png",
  },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-brand/[0.05] py-24 md:py-32">
      <div aria-hidden="true" className="absolute -top-24 right-[-8%] size-[420px] rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeader
          title="Hvorfor velge oss?"
          subtitle="Ekspertpleie og innovative løsninger for demens og kognitive svekkelser."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              data-reveal
              style={delay(i)}
              className="group rounded-3xl bg-white p-7 text-center shadow-soft ring-1 ring-ink/[0.05] transition duration-500 ease-out-soft hover:-translate-y-2 hover:shadow-lift"
            >
              <span className="mx-auto grid size-24 place-items-center rounded-full bg-brand-50 ring-8 ring-brand-50/50 transition-transform duration-500 ease-out-soft group-hover:scale-110">
                <Img src={item.icon} alt="" sizes="64px" className="size-16" />
              </span>
              <h3 className="mt-6 text-[1.12rem] font-semibold text-ink transition-colors group-hover:text-brand-600">
                {item.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
