import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CircleDollarSign, Clock3, Download, Instagram, ReceiptText, ShieldCheck, Smartphone, Users, Wallet } from "lucide-react";
import Brand from "@/components/Brand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devoo — saiba o que entra e o que sai",
  description: "Registe dívidas, acompanhe pagamentos e mantenha os seus compromissos organizados num só lugar.",
};

const steps = [
  { icon: ReceiptText, title: "Registe o combinado", text: "Guarde o valor, a pessoa, a data e os detalhes de cada dívida." },
  { icon: Clock3, title: "Acompanhe os pagamentos", text: "Veja o que já foi pago, o que falta e os prazos que se aproximam." },
  { icon: CircleDollarSign, title: "Tenha as contas claras", text: "Consulte o total a receber e a pagar sem depender da memória." },
];
const faqCategories = [
  {
    id: "faq-geral", title: "Geral", questions: [
      { q: "O que posso organizar na Devoo?", a: "Na conta pessoal, pode registar valores a receber e a pagar, associá-los a pessoas e acompanhar datas, saldos e pagamentos. Se precisar de gerir membros e cobranças de um grupo, pode criar uma organização Devoo Business." },
      { q: "A Devoo é gratuita?", a: "A conta pessoal é gratuita permanentemente e não exige trial nem subscrição. As organizações funcionam com planos próprios, cujas condições e preços são apresentados no momento da criação ou gestão da organização." },
      { q: "Consigo registar pagamentos parciais?", a: "Sim. Na gestão de uma cobrança, podem ser registados pagamentos parciais e consultado o saldo que ainda falta pagar." },
    ],
  },
  {
    id: "faq-conta", title: "Conta e acesso", questions: [
      { q: "Preciso de ter uma conta para usar a Devoo?", a: "Sim. Crie uma conta pessoal e confirme o seu email antes de iniciar sessão. A conta pessoal dá acesso às funcionalidades pessoais sem subscrição paga." },
      { q: "Posso criar uma organização usando a minha conta pessoal?", a: "Sim. Inicie sessão na sua conta Devoo e crie uma organização na área Business. A organização e a respetiva subscrição ficam associadas à sua conta, que passa a ser a conta do proprietário." },
      { q: "Qual é a diferença entre a conta pessoal e a organização?", a: "A conta pessoal é gratuita e serve para gerir os seus próprios registos. A organização é um espaço de equipa, sujeito a um plano pago ou a um trial elegível. O proprietário paga a subscrição à Devoo; a organização gere separadamente as cobranças que faz aos seus membros." },
    ],
  },
  {
    id: "faq-organizacoes", title: "Organizações", questions: [
      { q: "O que é uma organização na Devoo?", a: "É um espaço Business para uma equipa ou entidade gerir membros, cobranças, pagamentos registados e relatórios num contexto partilhado." },
      { q: "Quem pode criar uma organização e como?", a: "Qualquer utilizador com sessão iniciada pode iniciar a criação. Escolha um dos planos apresentados e, se a sua conta for elegível, pode optar pelo período de teste. Caso contrário, inicie uma subscrição paga. O primeiro utilizador fica como proprietário." },
      { q: "Quem é o proprietário da organização?", a: "É a pessoa que criou a organização. Só o proprietário pode gerir a subscrição, e algumas ações — como alterar funções de membros — são exclusivas do proprietário." },
      { q: "O proprietário pode gerir os membros e as cobranças?", a: "Sim. O proprietário e os administradores podem gerir membros, convites e cobranças. O proprietário mantém ações exclusivas, como alterar funções. Os membros consultam as próprias cobranças e podem indicar pagamentos." },
      { q: "Posso adicionar ou remover membros?", a: "O proprietário ou um administrador pode convidar membros por email e remover membros existentes, respeitando os limites do plano. A organização também pode aceitar entradas por código quando o código estiver ativo e a subscrição permitir adesões." },
      { q: "Posso acompanhar quem pagou e quem ainda tem valores pendentes?", a: "Sim. A área de cobranças, o painel e os relatórios mostram os estados e pagamentos das cobranças emitidas pela organização aos membros. Estes valores são devidos à organização, não à Devoo." },
      { q: "Posso gerir cobranças recorrentes?", a: "Se o plano incluir essa funcionalidade, o responsável pode configurar cobranças mensais, trimestrais ou anuais para membros selecionados. A Devoo gera um registo individual por membro e ciclo; cada pagamento continua a ser feito manualmente, sem retirar dinheiro automaticamente da conta do membro." },
      { q: "O que acontece aos dados se a subscrição terminar?", a: "A expiração, por si só, não elimina os dados da organização. O acesso às operações Business fica bloqueado até a situação ser regularizada; o proprietário pode continuar a consultar a subscrição e os pagamentos." },
      { q: "Posso voltar a utilizar a organização depois de regularizar o pagamento?", a: "Sim. Depois de o pagamento ser confirmado e a subscrição ficar válida, o acesso às funcionalidades da organização é restabelecido. As cobranças dos membros não ativam nem renovam a subscrição." },
    ],
  },
  {
    id: "faq-planos", title: "Planos e preços", questions: [
      { q: "Quais são os planos disponíveis e o que inclui cada um?", a: "Os planos publicados, os preços, as periodicidades, os limites de membros e administradores e as funcionalidades incluídas são apresentados a partir da configuração atual da Devoo quando cria ou gere uma organização. Consulte essa lista para ver as condições em vigor; não há preços ou limites fixos nesta FAQ." },
      { q: "Como escolho um plano?", a: "Durante a criação da organização, consulte os planos disponíveis, compare as funcionalidades e os limites apresentados e escolha a periodicidade disponível. O preço final é validado pelo backend a partir da configuração do plano." },
      { q: "Posso alterar o plano mais tarde?", a: "O proprietário pode iniciar a contratação de outro plano na página de subscrição da organização. A nova subscrição depende do pagamento e da respetiva confirmação; uma cobrança pendente pode suspender o acesso operacional até ser regularizada." },
      { q: "Existe um período de teste gratuito? Quanto dura e quem pode usá-lo?", a: "Existe um trial de 14 dias para uma organização. A elegibilidade é controlada por proprietário: cada proprietário pode beneficiar do trial uma vez. Se não for elegível, pode escolher um plano pago." },
      { q: "Posso usar uma organização sem escolher um plano?", a: "Não. Para criar a organização é necessário escolher um plano e iniciar um trial elegível ou uma subscrição paga. O acesso operacional só é permitido durante um trial válido ou com a subscrição regularizada." },
    ],
  },
  {
    id: "faq-pagamentos", title: "Subscrições e pagamentos", questions: [
      { q: "Qual é a diferença entre pagar a subscrição e pagar uma cobrança de membro?", a: "São operações independentes. O proprietário paga à Devoo a subscrição do plano para utilizar o Business. Já as cobranças aos membros são valores que os membros pagam à própria organização. Uma não altera o saldo, o estado ou os pagamentos da outra." },
      { q: "Como pago a subscrição da organização?", a: "O checkout de subscrição utiliza Multicaixa Express através da MoMenu, quando a integração está configurada. O proprietário inicia o pagamento na página de subscrição, introduz o telefone associado ao MCX e pode consultar o estado do pedido." },
      { q: "A subscrição é renovada ou cobrada automaticamente?", a: "Não. A Devoo não debita automaticamente a conta para renovar a subscrição. O proprietário inicia manualmente o pagamento de renovação; pode receber um aviso quando o período estiver próximo do fim." },
      { q: "Como renovo a subscrição?", a: "Aceda à organização e à página Subscrição. Consulte a cobrança de renovação ou escolha um plano disponível e inicie o pagamento. A renovação só é aplicada depois de o pagamento ser confirmado." },
      { q: "Que métodos de pagamento estão disponíveis?", a: "Para pagar a subscrição da Devoo, o checkout disponível é Multicaixa Express pela MoMenu, se estiver configurado. Para pagamentos dos membros à organização, os métodos dependem do que a própria organização configurou, como transferência bancária, Multicaixa Express ou pagamento presencial." },
      { q: "Posso enviar um comprovativo? Como é confirmado o pagamento?", a: "No checkout MCX, a confirmação é consultada junto da MoMenu; não basta uma mensagem de sucesso no ecrã. A interface de subscrição apresenta a fatura do provedor quando esta é disponibilizada. Para pagamentos de membros, a organização regista e confirma os pagamentos na gestão de cobranças; pode guardar uma referência, mas a FAQ não promete envio de ficheiro de comprovativo." },
      { q: "O que significa pagamento pendente?", a: "Significa que o pagamento ainda não foi confirmado. Enquanto a subscrição estiver pendente, a organização não tem acesso operacional. O proprietário pode consultar ou tentar novamente o pagamento na página de subscrição." },
      { q: "O que acontece se não pagar até ao vencimento ou se a subscrição expirar?", a: "O acesso às funcionalidades empresariais fica bloqueado enquanto não existir uma subscrição válida e sem renovação pendente. O proprietário continua a poder iniciar sessão, consultar a situação e regularizar o pagamento." },
      { q: "Como sei se a subscrição está ativa e onde vejo o histórico?", a: "Consulte a página Subscrição da organização para ver o plano, estado, datas, cobranças e pagamentos registados. O acesso é libertado pelo backend após validação do pagamento, não apenas por uma resposta do browser." },
    ],
  },
  {
    id: "faq-seguranca", title: "Segurança e dados", questions: [
      { q: "Quem pode ver os dados da organização?", a: "Os dados são separados por organização. O proprietário e os administradores têm acesso às ferramentas de gestão; um membro só pode consultar as próprias cobranças e pagamentos, de acordo com as permissões da aplicação." },
      { q: "A Devoo envia avisos de vencimento?", a: "A organização pode ativar lembretes por email e configurar os dias em que quer avisar sobre cobranças aos membros. A entrega depende das definições de email do serviço. Não são enviadas notificações por SMS atualmente." },
      { q: "Consigo consultar os meus dados pessoais separadamente?", a: "Sim. A conta pessoal e as organizações são áreas distintas. As obrigações pessoais não são usadas para calcular a subscrição de uma organização, e as cobranças dos membros não são receita da Devoo." },
    ],
  },
];

export default function ApresentacaoPage() {
  return <main className="min-h-screen overflow-hidden bg-[#F4F6F3] text-[#18211F]">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
      <Link href="/apresentacao" aria-label="Devoo, início"><Brand className="!h-9" /></Link>
      <nav className="flex items-center gap-2 sm:gap-5">
        <a href="#instalar" className="hidden text-sm text-ink/65 hover:text-ink sm:inline">Instalar app</a>
        <a href="#como-funciona" className="hidden text-sm text-ink/65 hover:text-ink sm:inline">Como funciona</a>
        <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-ink/70 hover:bg-white">Entrar</Link>
        <Link href="/registro" className="btn btn-dark !px-3 !py-2 sm:!px-4">Criar conta <ArrowUpRight size={15} /></Link>
      </nav>
    </header>

    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[1.04fr_.96fr] lg:gap-16 lg:px-12 lg:pt-20">
      <div className="max-w-2xl">
        <p className="mb-5 flex items-center gap-2 text-sm font-medium text-[#28765D]"><span className="h-2 w-2 rounded-full bg-[#78AD69]" />As contas do dia a dia, em ordem</p>
        <h1 className="text-[clamp(3rem,7vw,5.8rem)] font-semibold leading-[.96] tracking-[-.075em]">Saiba o que tem a receber.<br /><span className="text-[#28765D]">E o que falta pagar.</span></h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-ink/65 sm:text-lg">A Devoo ajuda a registar dívidas, acompanhar pagamentos e consultar prazos — tudo num só lugar.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/registro" className="btn btn-dark h-12 !px-5">Criar conta grátis <ArrowRight size={16} /></Link>
          <Link href="/login" className="btn btn-ghost h-12 !px-5">Já tenho conta</Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/55"><span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#28765D]" />Gratuita neste momento</span><span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-[#28765D]" />Os seus dados ficam na sua conta</span></div>
      </div>

      <div className="relative mx-auto w-full max-w-[530px] lg:ml-auto">
        <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#BDE8A5]/50 blur-3xl" />
        <div className="relative rotate-[1deg] rounded-[28px] border border-[#DDE6DD] bg-white p-5 shadow-[0_28px_70px_-42px_rgba(25,61,51,.4)] sm:p-7">
          <div className="flex items-start justify-between border-b border-ink/10 pb-5">
            <div><p className="text-xs text-ink/45">Exemplo de resumo</p><h2 className="mt-1 text-xl font-semibold tracking-tight">Este mês</h2></div>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E8F0EA] text-[#193D33]"><Wallet size={19} /></span>
          </div>
          <div className="grid grid-cols-2 gap-3 py-5">
            <div className="rounded-2xl bg-[#E8F0EA] p-4"><span className="text-xs text-ink/55">A receber</span><div className="mt-2 text-2xl font-semibold tracking-tight">280.000 <small className="text-xs font-medium">Kz</small></div><div className="mt-4 h-1.5 rounded-full bg-ink/10"><div className="h-full w-[72%] rounded-full bg-[#28765D]" /></div></div>
            <div className="rounded-2xl bg-[#F2F4F1] p-4"><span className="text-xs text-ink/55">A pagar</span><div className="mt-2 text-2xl font-semibold tracking-tight">85.000 <small className="text-xs font-medium">Kz</small></div><div className="mt-4 h-1.5 rounded-full bg-ink/10"><div className="h-full w-[38%] rounded-full bg-[#86928A]" /></div></div>
          </div>
          <div className="rounded-2xl bg-[#193D33] p-5 text-white">
            <div className="flex items-center justify-between"><div><span className="text-xs text-white/60">Saldo líquido</span><p className="mt-1 text-2xl font-semibold tracking-tight">195.000 Kz</p></div><span className="grid h-10 w-10 place-items-center rounded-full bg-[#BDE8A5] text-[#193D33]"><CircleDollarSign size={20} /></span></div>
            <div className="mt-5 border-t border-white/15 pt-3 text-xs text-white/60">Um exemplo de como pode ver as suas contas.</div>
          </div>
        </div>
        <div className="relative -mt-4 ml-auto flex w-fit items-center gap-2 rounded-2xl border border-[#DDE6DD] bg-white px-4 py-3 shadow-lg sm:mr-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#BDE8A5]"><Users size={17} /></span><span className="text-xs text-ink/55"><b className="block text-sm text-ink">Pessoas e pagamentos</b>Tudo ligado a cada dívida</span></div>
      </div>
    </section>

    <section id="instalar" className="border-y border-[#DDE6DD] bg-[#E8F0EA]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#28765D]">Leve a Devoo consigo</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Instale no seu telefone</h2>
          <p className="mt-3 text-sm leading-6 text-ink/60">Escolha a opção para o seu aparelho. No iPhone, a Devoo é adicionada pelo Safari como app web.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="flex flex-col items-start rounded-2xl bg-[#193D33] p-6 text-white sm:p-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#BDE8A5]"><Download size={21} /></span>
            <h3 className="mt-5 text-xl font-semibold">Android</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/70">Baixe o APK e abra o ficheiro no telefone para instalar a Devoo.</p>
            <a href="/downloads/devoo.apk" download="Devoo.apk" className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#BDE8A5] px-4 text-sm font-semibold text-[#193D33] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Baixar APK <Download size={16} />
            </a>
            <span className="mt-3 text-xs text-white/55">Instalação direta · ficheiro APK</span>
          </article>

          <article className="flex flex-col items-start rounded-2xl border border-[#D5E0D6] bg-white p-6 sm:p-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#E8F0EA] text-[#193D33]"><Smartphone size={21} /></span>
            <h3 className="mt-5 text-xl font-semibold">iPhone e iPad</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">Abra a Devoo no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.</p>
            <a href="/" className="btn btn-dark mt-6 h-11 !px-4">Abrir Devoo <ArrowUpRight size={16} /></a>
            <span className="mt-3 text-xs text-ink/45">Abre como app, sem precisar da App Store.</span>
          </article>
        </div>
      </div>
    </section>

    <section id="como-funciona" className="border-y border-[#E0E7E0] bg-white/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-xl"><p className="text-sm font-medium text-[#28765D]">Simples de acompanhar</p><h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Menos contas na cabeça.<br />Mais clareza no dia a dia.</h2></div>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map(({ icon: Icon, title, text }, index) => <article key={title} className="border-t-2 border-[#BDE8A5] pt-5">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-ink/40">0{index + 1}</span><Icon size={20} strokeWidth={1.7} className="text-[#28765D]" /></div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3><p className="mt-2 max-w-xs text-sm leading-6 text-ink/60">{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="perguntas" className="border-t border-[#E0E7E0] bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-12">
        <aside className="lg:sticky lg:top-8 lg:self-start"><p className="text-sm font-medium text-[#28765D]">Dúvidas comuns</p><h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Perguntas sobre a Devoo</h2><p className="mt-4 max-w-sm text-sm leading-6 text-ink/60">Respostas sobre contas pessoais, organizações, planos e pagamentos.</p><nav aria-label="Categorias de perguntas frequentes" className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:items-start">{faqCategories.map(category=><a key={category.id} href={`#${category.id}`} className="rounded-full border border-[#DDE6DD] bg-white px-3 py-2 text-xs text-ink/65 transition hover:border-[#28765D] hover:text-[#28765D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28765D] lg:rounded-lg">{category.title}</a>)}</nav></aside>
        <div className="space-y-8">{faqCategories.map(category=><section key={category.id} id={category.id} className="scroll-mt-6"><h3 className="mb-2 border-b border-[#DDE6DD] pb-3 text-lg font-semibold tracking-tight">{category.title}</h3><div className="divide-y divide-[#E0E7E0]">{category.questions.map(({ q, a })=><details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden sm:py-5 sm:text-base">{q}<ChevronDown size={18} className="shrink-0 text-ink/45 transition-transform group-open:rotate-180" /></summary>
          <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-ink/60">{a}</p>
        </details>)}</div></section>)}</div>
      </div>
    </section>

    <section className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between lg:px-12">
      <div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Comece hoje a organizar o que entra e o que sai.</h2><p className="mt-3 text-sm text-ink/60">A Devoo é gratuita neste momento. Crie a sua conta e comece a registar.</p></div>
      <Link href="/registro" className="btn btn-dark h-12 shrink-0 !px-5">Criar conta grátis <ArrowRight size={16} /></Link>
    </section>

    <footer className="border-t border-[#E0E7E0] bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><Link href="/apresentacao" aria-label="Devoo, início"><Brand className="!h-7 opacity-75" /></Link><span>Mais clareza para as suas decisões.</span><div className="flex items-center gap-4"><a href="https://www.instagram.com/devoo.ao/" target="_blank" rel="noopener noreferrer" aria-label="Instagram oficial da Devoo" className="inline-flex items-center gap-2 rounded-lg py-2 hover:text-[#28765D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28765D]"><Instagram size={17}/>Instagram</a><Link href="/login" className="hover:text-ink">Entrar na Devoo</Link></div></div>
    </footer>
  </main>;
}
