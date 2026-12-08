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
    <section className="relative overflow-hidden bg-brand/[0.05] py-14 md:py-20">
      <div aria-hidden="true" className="absolute -top-24 right-[-8%] size-[420px] rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeader
          title="Hvorfor velge oss?"
          subtitle="Ekspertpleie og innovative løsninger for demens og kognitive svekkelser."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              data-reveal
              style={delay(i)}
              className="group flex items-start gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-ink/[0.05] transition duration-500 ease-out-soft hover:-translate-y-2 hover:shadow-lift sm:block sm:p-6 sm:text-center"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-50 ring-4 ring-brand-50/50 transition-transform duration-500 ease-out-soft group-hover:scale-110 sm:mx-auto sm:size-20 sm:ring-8">
                <Img src={item.icon} alt="" sizes="56px" className="size-11 sm:size-14" />
              </span>
              <div>
                <h3 className="text-[1.08rem] font-semibold text-ink transition-colors group-hover:text-brand-600 sm:mt-5">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed sm:mt-2.5">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
