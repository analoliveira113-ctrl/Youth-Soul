import React, { useState, useEffect, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { Heart, Menu, X, ShoppingBag, ArrowRight, Sparkles, AtSign, Mail, MapPin, ChevronDown, Send, Star, Leaf, Users, GraduationCap, HandHeart, BriefcaseBusiness, House, CheckCircle2 } from 'lucide-react';
import './style.css';
import { supabase } from './services/supabase';
const AuthContext = createContext(null);

const nav = [['Início', '/'], ['Quem somos', '/quem-somos'], ['Nossas iniciativas', '/iniciativas'], ['Apoio aos jovens', '/apoio-aos-jovens'], ['Parceiros', '/parceiros'], ['Loja Alma Livre', '/loja'], ['Contato', '/contato']];
const img = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const photos = {
    hero: img('photo-1488521787991-ed7bbaae773c'), group: img('photo-1529390079861-591de354faf5'),
    art: img('photo-1516627145497-ae6968895b74'), event: img('photo-1503454537195-1dcabb73ffb9'),
    kids: img('photo-1472162072942-cd5147eb3902'), team: img('photo-1529156069898-49953e39b3ac'),
    founders: ['/ana-laura.png', '/eloize.png', '/isabelly.png', '/maria-eduarda.png'],
    shirt: img('photo-1521572163474-6864f9cf17ab'), cap: img('photo-1588850561407-ed78c282e89b'), bag: img('photo-1544816155-12df9643f363')
};
const products = [
    { name: 'Boné Alma Livre', price: '49,90', tag: '8 cores disponíveis', desc: 'Logo pequena bordada na parte frontal. Opções: branco, preto, verde, amarelo, rosa, cinza, azul e tons da identidade Youth Soul.', photo: '/fotos/imagem 2.jpg', category: 'Acessórios' },
    { name: 'Camiseta feminina', price: '64,90', tag: 'Logo pequena no peito', desc: 'Modelagem feminina, com a logo colorida aplicada discretamente no lado esquerdo do peito.', photo: '/fotos/imagem 1.jpg', category: 'Vestuário' },
    { name: 'Camiseta masculina', price: '64,90', tag: 'Logo pequena no peito', desc: 'Modelagem masculina confortável, com a logo colorida aplicada discretamente no lado esquerdo do peito.', photo: '/camiseta-masculina.jpg', category: 'Vestuário' },
    { name: 'Ecobag Alma Livre', price: '34,90', tag: 'Branca e preta', desc: 'Ecobag reutilizável com a logo Youth Soul em destaque. Disponível em branco e preto.', photo: '/fotos/imagem 3.jpg', category: 'Acessórios' },
    { name: 'Garrafa térmica', price: '49,90', tag: 'Cores da identidade', desc: 'Garrafa térmica com logo pequena. Opções em verde, amarelo, rosa, azul, branco e preto.', photo: '/garrafas-termicas.jpg', category: 'Acessórios' },
    { name: 'Camiseta com frase', price: '70,90', tag: 'Mensagem especial', desc: 'Uma camiseta com frase afetiva para espalhar esperança: “Sonhe, acredite e floresça. Você merece um mundo de possibilidades.”', photo: '/camiseta-masculina.jpg', category: 'Vestuário' }
];
function Header() {
    const [open, setOpen] = useState(false);
    const { user, setAuthOpen, setAuthMode } = useContext(AuthContext); return <><div className="announcement">✨ Frete Solidário Grátis para todo o Brasil • 100% de Amor e Apoio aos Nossos Jovens! 🎒🎁</div><header className="header"><a className="brand" href="/"><img src="/youth-soul-logo.png" alt="Youth Soul" /></a><button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? <X /> : <Menu />}</button><nav className={open ? 'nav open' : 'nav'}>{nav.map(([n, p]) => <a key={p} href={p} onClick={() => setOpen(false)} className={location.pathname === p ? 'active' : ''}>{n}{n === 'Loja Alma Livre' && <em>NOVO</em>}</a>)}{user && (
    <a
        href="/meus-pedidos"
        onClick={() => setOpen(false)}
        className={location.pathname === '/meus-pedidos' ? 'active' : ''}
    >
        Meus Pedidos
    </a>
)}</nav><div className="head-actions">
    {user ? (
    <>
        <span className="btn btn-dark">
            Olá, {
                user.user_metadata?.full_name?.trim().split(/\s+/)[0]
                || user.email?.split('@')[0]
            }!
            <Heart size={14} />
                </span>


        <button
            className="btn btn-primary"
            onClick={async () => {
                const { error } = await supabase.auth.signOut();

                if (error) {
                    alert('Não foi possível desconectar: ' + error.message);
                }
            }}
        >
            Sair
        </button>
    </>
) : (
        <>
            <button
                className="btn btn-dark"
                onClick={() => {
                    setAuthMode('login');
                    setAuthOpen(true);
                }}
            >
                Entrar
            </button>

            <button
                className="btn btn-primary"
                onClick={() => {
                    setAuthMode('signup');
                    setAuthOpen(true);
                }}
            >
                Criar conta
            </button>
        </>
    )}
</div></header></> }
function Footer() { return <footer className="footer"><div className="footer-grid"><div><a className="brand footer-brand" href="/"><img src="/youth-soul-logo.png" alt="Youth Soul" /></a><p>Acolhemos histórias, capacitamos e iluminamos trajetórias para um futuro vibrante.</p><div className="tags"><span>#JuventudeVibrante</span><span>#AlmaLivre</span><span>#ImpactoSocial</span></div></div><div><h4>Páginas Principais</h4>{nav.slice(0, 6).map(([n, p]) => <a key={p} href={p}>• {n}</a>)}</div><div><h4>Comunidade & Contato</h4><p>Instagram: <a href="https://www.instagram.com/youth_soul4k/" target="_blank" rel="noreferrer">@youth_soul4k</a></p><p>E-mail: <a href="mailto:youthsoul4k@gmail.com">youthsoul4k@gmail.com</a></p><p>Sede: Vila Olímpia, São Paulo - SP</p><div className="coffee">🌱 Venha tomar um café acolhedor conosco!</div></div></div><div className="squad-names"><b>Criado com carinho pelo Squad 4K</b><span>Ana Laura Paulino Oliveira</span><span>Eloize Oliveira Müzel</span><span>Isabelly Oliveira do Carmo</span><span>Maria Eduarda da Silva Dias</span></div><div className="copyright">© 2026 Youth Soul. Todos os direitos reservados. Feito para inspirar novas trajetórias.</div></footer> }
function Button({ children, href = '#', light = false }) { return <a className={`btn ${light ? 'btn-light' : 'btn-primary'}`} href={href}>{children}<ArrowRight size={15} /></a> }
function SectionTitle({ eyebrow, title, sub }) { return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{sub && <p>{sub}</p>}</div> }
function Pillars() { let data = [['🧸', 'PILAR 01', 'Acolhimento & Afeto Emocional', 'Encontros calorosos, terapia humanizada, rodas de escuta sem julgamentos e fortalecimento da autoestima.', ['Apoio psicológico semanal', 'Círculos de diálogo e arte', 'Mentoria de vida individual'], 'Conhecer o programa ❤️', 'pink'], ['🚀', 'PILAR 02', 'Futuro, Carreira & Emprego', 'Capacitação prática em tecnologia, postura profissional no mercado de trabalho e pontes com empresas parceiras.', ['Bootcamps práticos de TI', 'Simulação de entrevistas', 'Vagas de primeiro emprego'], 'Ver trilhas de formação 💼', 'blue'], ['🏡', 'PILAR 03', 'Comunidade, Moradia & Rede', 'Auxílio na transição da casa de acolhimento para o primeiro lar e criação de rede de suporte voluntário.', ['Kit básico de moradia independente', 'Educação financeira prática', 'Rede de vizinhança solidária'], 'Apoiar moradia segura 🔑', 'yellow']]; return <div className="cards three">{data.map(d => <article className={`pillar ${d[7]}`} key={d[2]}><div className="pillar-top"><span>{d[0]}</span><small>{d[1]}</small></div><h3>{d[2]}</h3><p>{d[3]}</p><ul>{d[4].map(x => <li key={x}>{x}</li>)}</ul><a href="/apoio-aos-jovens">{d[5]} <ArrowRight size={13} /></a></article>)}</div> }
function Home() {
    return <>
        <section className="hero wrap">
            <div className="hero-copy">
                <span className="eyebrow">
                    ✨ A EMPRESA QUE MUDA VIDAS! 🎈
                </span>

                <h1>
                    Vamos realizar <span>sonhos juntos!</span>
                </h1>

                <h3>Conectando afeto, infância e futuro 🌟</h3>

                <p>
                    Acolhemos histórias, preparamos jovens para a autonomia adulta
                    e unimos corações. Em cada gesto lúdico e cuidadoso, construímos
                    um horizonte repleto de dignidade e afeto genuíno.
                </p>

                <div className="actions">
                    <Button href="/iniciativas">
                        Conheça Nossas Iniciativas
                    </Button>

                    <Button href="/loja" light>
                        Visitar Loja Alma Livre 🛍️
                    </Button>
                </div>

                <small className="micro">
                    💚 100% de dedicação ao desenvolvimento, transição e acolhimento juvenil
                </small>
            </div>

            <div className="hero-photo">
                <img
                    src={photos.hero}
                    alt="Jovens participando de uma atividade da Youth Soul"
                />

                <span className="float float-top">
                    🎓 +500 Jovens Apoiados
                </span>

                <span className="float float-bottom">
                    💗 Amor que acolhe
                </span>
            </div>
        </section>

        <section className="section wrap">
            <SectionTitle
                eyebrow="💗 NOSSO PROPÓSITO"
                title="Juntos, podemos transformar histórias"
                sub="Acreditamos que todo jovem merece oportunidades para florescer e construir seu próprio caminho."
            />
            <Pillars />
        </section>

        <section className="shop-feature wrap">
            <div className="shop-intro">
                <img
                    className="alma-mini-logo"
                    src="/alma-livre-logo.png"
                    alt="Logo Alma Livre"
                />

                <div className="shop-intro-copy">
                    <span className="eyebrow">✨ 100% DA RENDA REVERTIDA</span>
                    <h2>Loja Alma Livre</h2>
                    <p>
                        Moda com Propósito & Asas Abertas. Cada compra
                        veste um jovem com novos horizontes!
                    </p>
                </div>

                <Button href="/loja">Explorar Catálogo Completo</Button>
            </div>

            {products.slice(0, 2).map(p => (
                <ProductMini key={p.name} p={p} />
            ))}
        </section>

        <CTA title="Venha fazer parte dessa transformação! 🌈" />
    </>;
}
function About() { return <><PageHero eyebrow="✨ NOSSA ORIGEM & ESSÊNCIA ✨" title={<>Quem é a <span>Youth Soul?</span> 🎈</>} sub="Nascemos de uma inquietação cheia de amor: como transformar vidas em transição de acolhimento em trajetórias de coragem, liberdade e protagonismo? Existimos para reescrever finais e entrelaçar corações para sempre." /><div className="wrap chips"><span>🛡️ Acolhimento Humanizado</span><span>🚀 Autonomia aos 21 anos</span><span>🤝 Vínculos Afetivos Reais</span></div><section className="section wrap"><SectionTitle eyebrow="✦ EXPERIÊNCIA SENSORIAL ✦" title="A Geometria dos Nossos Sentimentos" sub="Toque nas notas musicais para sentir a vibração das nossas palavras-chave! 🎶" /><div className="cards two"><article className="feature-card aqua"><span className="eyebrow">Y•O•U•T•H</span><h3>Juventude Viva</h3><p>O pulsar destemido de quem tem o mundo inteiro pela frente. Não vemos a maioridade como o encerramento de um ciclo assistencial, mas como a decolagem radiante de um projeto de vida único.</p><b>94%</b><small>Taxa de inserção universitária e profissional dos nossos formandos.</small></article><article className="feature-card rose"><span className="eyebrow">S•O•U•L</span><h3>Alma & Sentimento</h3><p>O invisível que sustenta o visível. Cuidado genuíno, abraço que abriga sem exigir garantias, escuta sem réplicas moralistas e dignidade humana respeitada em cada detalhe diário.</p><b>100%</b><small>Acompanhamento terapêutico e apoio socioemocional individualizado.</small></article></div></section><section className="section wrap"><SectionTitle eyebrow="NOSSA ESTRATÉGIA & AFETO" title="Nossa Tríade de Propósito 🌟" /><div className="cards three">{[['Nossa Missão', 'Garantir que jovens em acolhimento institucional tenham acesso à educação emocional, moradia autônoma e oportunidades reais, rompendo ciclos de vulnerabilidade.', 'aqua'], ['Nossa Visão', 'Ser referência nacional na transição segura aos 21 anos, criando redes comunitárias onde nenhum jovem enfrente o mundo sozinho.', 'rose'], ['Princípios Guias', 'O amor, respeito, ética, escuta ativa, protagonismo juvenil e transparência conduzem cada passo da nossa rede.', 'gold']].map(x => <article className={`pillar ${x[2]}`}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section><section className="story wrap"><img src={photos.team} /><div><span className="eyebrow">✦ NOSSA COMUNIDADE EM AÇÃO ✦</span><h2>Acreditamos que ninguém floresce isolado. 🌱</h2><p>Acolhimento é construção coletiva. Nossa rede reúne pessoas comprometidas com o desenvolvimento integral, o respeito e a autonomia de cada jovem.</p><div className="stats-inline"><b>+350 <small>Jovens já impactados</small></b><b>100% <small>Afeto & responsabilidade</small></b></div></div></section><section className="section wrap"><SectionTitle eyebrow="CONHEÇA QUEM FAZ ACONTECER" title={<>Squad 4K <span>💞</span></>} /><div className="cards four">{[['Ana Laura Paulino Oliveira', 'Estratégia & Parcerias'], ['Eloize Oliveira Müzel', 'Acolhimento & Comunidade'], ['Isabelly Oliveira do Carmo', 'Design & Alma Livre'], ['Maria Eduarda da Silva Dias', 'Operações & Pedagogia']].map((x, i) => <article className="person"><img className="person-photo" src={photos.founders[i]} alt={`Foto de ${x[0]}`} /><h3>{x[0]}</h3><b>{x[1]}</b><p>Construindo oportunidades com empatia, criatividade e compromisso social.</p></article>)}</div></section><CTA title="Venha construir esse futuro de mãos dadas com a gente! 🌈" /></> }

function Initiatives() {
  const [filtro, setFiltro] = useState('Todos os Eventos');

  const eventos = [
    { nome: 'Páscoa Encantada 🐰', categoria: 'Datas Especiais', descricao: 'Uma oficina cheia de cooperação, brincadeiras e carinho.', imagem: photos.art, data: 'Abril Solidário' },
    { nome: 'Arraiá da Esperança 🌽', categoria: 'Datas Especiais', descricao: 'Uma celebração de acolhimento, cultura e alegria.', imagem: photos.event, data: 'Junho Junino' },
    { nome: 'Dia das Crianças com Arte', categoria: 'Datas Especiais', descricao: 'Um festival de criatividade, brinquedos e liberdade.', imagem: photos.kids, data: 'Outubro Especial' },
    { nome: 'Natal dos Sonhos 🎄', categoria: 'Datas Especiais', descricao: 'Um Natal cheio de afeto, presentes e esperança.', imagem: photos.group, data: 'Dezembro Solidário' },
    { nome: 'Conscientização e Acolhimento', categoria: 'Conscientização', descricao: 'Campanhas de respeito, inclusão e valorização de histórias.', imagem: photos.team, data: 'Campanha permanente' }
  ];

  const eventosFiltrados = eventos.filter(evento =>
    filtro === 'Todos os Eventos' || evento.categoria === filtro
  );

  return <>
    <PageHero
      eyebrow="💗 Ações que Conectam Corações"
      title={<>Nossas <span>Iniciativas Sociais</span> 🎪</>}
      sub="Criamos momentos de acolhimento, arte, brincadeira e dignidade para crianças e adolescentes. Cada sorriso é uma ponte para um amanhã brilhante!"
    />

    <section className="section wrap">
      <SectionTitle eyebrow="🌈 NOSSAS AÇÕES" title="Eventos e campanhas" />

      <div className="filters">
        {['Todos os Eventos', 'Datas Especiais', 'Conscientização'].map(opcao =>
          <button
            key={opcao}
            className={filtro === opcao ? 'selected' : ''}
            onClick={() => setFiltro(opcao)}
          >
            {opcao}
          </button>
        )}
      </div>

      <div className="cards two event-grid">
        {eventosFiltrados.map(evento =>
          <article className="event-card" key={evento.nome}>
            <img src={evento.imagem} alt={evento.nome} />
            <div className="event-content">
              <span className="eyebrow">{evento.data}</span>
              <h3>{evento.nome}</h3>
              <p>{evento.descricao}</p>
              <a href="/contato">Quero participar →</a>
            </div>
          </article>
        )}
      </div>
    </section>

    
    <section className="adoption-portrait wrap">
      <div className="portrait-data">
        <span className="eyebrow">📊 DADOS SOBRE A ADOÇÃO</span>
        <h2>O Retrato no Brasil</h2>
        <div className="portrait-highlight">
          <span>📊</span>
          <strong>68%</strong>
          <p>
            Das crianças e adolescentes acolhidos no Sistema Nacional
            têm mais de 8 anos ou fazem parte de grupos inseparáveis
            de irmãos.
          </p>
        </div>

        <div className="portrait-stat">
          <div>
            <strong>Adolescentes &amp; Grupos de Irmãos</strong>
            <b>68,4%</b>
          </div>
          <div className="portrait-bar">
            <span style={{ width: '68.4%' }} />
          </div>
        </div>

        <div className="portrait-stat">
          <div>
            <strong>Crianças abaixo de 3 anos</strong>
            <b>12,1%</b>
          </div>
          <div className="portrait-bar pink">
            <span style={{ width: '12.1%' }} />
          </div>
        </div>

        <small className="portrait-source">
          *Fonte de referência: Dados gerais dos Serviços de Convivência e SNA.
        </small>
      </div>

      <div className="portrait-myths">
        <span className="eyebrow">💛 DESMISTIFICANDO A ADOÇÃO TARDIA</span>
        <h2>Afeto não tem idade</h2>

        <article className="myth-card">
          <h3>❌ Mito: “Adolescentes não criam laços de afeto profundos com bebês.”</h3>
          <h4>✨ A realidade do afeto:</h4>
          <p>
            O vínculo na adolescência é consciente, dialógico e profundamente
            gratificante. Jovens escolhem amar com inteireza quando recebem
            escuta ativa, estabilidade e respeito à sua história prévia.
          </p>
        </article>

        <article className="myth-card">
          <h3>❌ Mito: “Separar grupos de irmãos facilita a integração.”</h3>
          <h4>✨ A realidade do afeto:</h4>
          <p>
            O vínculo fraterno é uma âncora de segurança emocional mais
            duradoura desses jovens. Manter irmãos unidos preserva memórias
            afetivas vitais e fortalece a sensação mútua de pertencimento e paz.
          </p>
        </article>

        <div className="portrait-action">
          <h3>💛 Como a Youth Soul atua nessa jornada?</h3>
          <p>
            Promovemos oficinas de autonomia, cursos de capacitação profissional
            e eventos socioemocionais para que esses jovens cheguem à maioridade
            seguros, amados e sonhadores.
          </p>
        </div>
      </div>
    </section>




    <section className="section wrap">
      <SectionTitle
        eyebrow="💗 NOSSO COMPROMISSO"
        title="Como a Youth Soul ajuda?"
        sub="Promovemos acolhimento, informação, respeito e oportunidades para crianças, adolescentes e jovens."
      />
      <div className="cards three">
        <article className="pillar">
          <h3>🤝 Acolhimento</h3>
          <p>Fortalecimento de vínculos e apoio emocional.</p>
        </article>
        <article className="pillar">
          <h3>📚 Informação</h3>
          <p>Campanhas de conscientização e combate a preconceitos.</p>
        </article>
        <article className="pillar">
          <h3>🌱 Oportunidades</h3>
          <p>Desenvolvimento e preparação para a autonomia.</p>
        </article>
      </div>
    </section>

    <p className="legal-note wrap">
      A Youth Soul promove a conscientização sobre a adoção, incentiva o acolhimento
  de crianças e adolescentes e apoia a construção de uma sociedade sem
  preconceitos. Os processos legais de adoção seguem as orientações e os
  procedimentos das autoridades competentes.
    </p>

    <CTA title="Quer ser um voluntário em nossas iniciativas?" />
  </>;
}


function Support() {
  const [filtro, setFiltro] = useState('Todos');
  const [enviado, setEnviado] = useState(false);

  const oportunidades = [
  {
    titulo: 'Comunicação e Postura Profissional',
    tipo: 'Cursos Gratuitos',
    descricao: 'Curso gratuito para desenvolver comunicação e postura no ambiente profissional.'
  },
  {
    titulo: 'Jovem Aprendiz - Atendimento',
    tipo: 'Jovem Aprendiz',
    descricao: 'Exemplo de oportunidade para desenvolver experiência com atendimento ao público.'
  },
  {
    titulo: 'Introdução à Tecnologia',
    tipo: 'Cursos Gratuitos',
    descricao: 'Aprenda conceitos básicos de programação e tecnologia.'
  },
  {
    titulo: 'Preparação para o Primeiro Emprego',
    tipo: 'Primeiro Emprego',
    descricao: 'Orientação para elaborar currículo, preparar-se para entrevistas e buscar a primeira experiência profissional.'
  },
  {
    titulo: 'Mentoria de Autonomia Financeira',
    tipo: 'Mentorias',
    descricao: 'Orientação sobre organização financeira e planejamento de vida.'
  }
];

  const oportunidadesFiltradas = oportunidades.filter(item =>
    filtro === 'Todos' || item.tipo === filtro
  );

  function enviarInscricao(event) {
    event.preventDefault();
    setEnviado(true);
    event.target.reset();
  }

  return <>
    <section className="support-hero wrap">
      <div>
        <span className="eyebrow">🌱 Espaço de Autonomia & Dignidade • 14 a 21 Anos</span>
        <h1>Apoio aos Jovens: <span>Seu futuro começa com acolhimento e asas</span> 🕊️</h1>
        <p>
          Apoiamos jovens que estão construindo sua independência.
          Oferecemos mentoria, capacitação profissional, acolhimento
          e oportunidades para o primeiro emprego.
        </p>

        <div className="actions">
          <a className="btn btn-primary" href="#inscricao">Dar o Primeiro Passo</a>
          <a className="btn btn-light" href="#oportunidades">Ver Oportunidades</a>
        </div>

        <div className="trust-points">
          <span>💚 100% Gratuito</span>
          <span>🤝 Acolhimento Afetuoso</span>
          <span>🎓 Certificados & Bolsa</span>
        </div>
      </div>

      <img src={photos.group} alt="Jovens participando de atividade" />
    </section>

    <section className="impact-banner wrap">
      <h2>Mais de 420 jovens já conquistaram novas oportunidades!</h2>
      <p>Nosso compromisso é acompanhar cada trajetória rumo à autonomia.</p>
    </section>

    <section className="section wrap" id="oportunidades">
      <SectionTitle
        eyebrow="🚀 SEU PRÓXIMO PASSO"
        title="Mural de Oportunidades: Vagas, Cursos & Caminhos"
        sub="Encontre caminhos para aprender, trabalhar e desenvolver suas habilidades."
      />
      <p className="opportunity-notice">
  ℹ️ As oportunidades apresentadas são exemplos ilustrativos. Consulte os canais oficiais das instituições para verificar vagas, inscrições e prazos disponíveis.
</p>
      <div className="filters opportunity-filters">
        {['Todos', 'Cursos Gratuitos', 'Primeiro Emprego', 'Jovem Aprendiz', 'Mentorias'].map(opcao =>
          <button
            key={opcao}
            className={filtro === opcao ? 'selected' : ''}
            onClick={() => setFiltro(opcao)}
          >
            {opcao}
          </button>
        )}
      </div>

      <div className="cards two">
        {oportunidadesFiltradas.map(item =>
          <article className="pillar opportunity-card" key={item.titulo}>
            <span className="eyebrow">{item.tipo}</span>
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <a href="#inscricao">Tenho interesse →</a>
          </article>
        )}
      </div>
    </section>

    
<section className="section wrap mentorship-section">
  <div className="mentorship-panel">
    <SectionTitle
      eyebrow="💗 GUIA DA ALMA"
      title="Programa de Mentoria Individual"
      sub="Acompanhamento para que cada jovem possa construir seu próprio caminho."
    />

    <div className="cards three mentorship-cards">
      <article className="pillar mentorship-card">
        <span className="big-emoji">📄</span>
        <h3>Currículo Campeão</h3>
        <p>Orientação para elaborar um currículo claro e apresentar suas habilidades.</p>
        <a href="#inscricao">Quero um Mentor →</a>
      </article>

      <article className="pillar mentorship-card">
        <span className="big-emoji">💬</span>
        <h3>Entrevistas Gentis</h3>
        <p>Preparação para entrevistas com acolhimento e confiança.</p>
        <a href="#inscricao">Quero um Mentor →</a>
      </article>

      <article className="pillar mentorship-card">
        <span className="big-emoji">🎯</span>
        <h3>Plano de Carreira</h3>
        <p>Planejamento de metas de estudo, trabalho e desenvolvimento.</p>
        <a href="#inscricao">Quero um Mentor →</a>
      </article>
    </div>
  </div>
</section>

<section className="section wrap care-section">
  <SectionTitle
    eyebrow="🌱 CUIDADO INTEGRAL"
    title="Além do Crachá"
    sub="Apoio que vai além da vida profissional e ajuda a construir autonomia."
  />

  <div className="cards two care-cards">
    <article className="pillar care-card care-pink">
      <span className="big-emoji">🧠</span>
      <h3>Acolhimento emocional</h3>
      <p>Escuta, orientação e encaminhamento para apoio especializado.</p>
    </article>

    <article className="pillar care-card care-aqua">
      <span className="big-emoji">🏡</span>
      <h3>Moradia e cidadania</h3>
      <p>Orientações sobre autonomia, direitos e organização da vida independente.</p>
    </article>
  </div>
</section>

    <section className="support-form wrap" id="inscricao">
      <div>
        <span className="eyebrow">💌 DÊ O PRIMEIRO PASSO</span>
        <h2>Inscreva-se no Espaço Acolhedor ✨</h2>
        <p>Conte um pouquinho sobre você e sobre o apoio que procura.</p>
        <img src={photos.group} alt="Jovens reunidos" />
      </div>

      <form onSubmit={enviarInscricao}>
        <label>Seu nome
          <input required name="nome" placeholder="Digite seu nome" />
        </label>

        <label>Sua idade
          <input required name="idade" type="number" min="14" max="21" placeholder="Sua idade" />
        </label>

        <label>WhatsApp
          <input required name="whatsapp" type="tel" placeholder="(11) 99999-9999" />
        </label>

        <label>Sua cidade
          <input required name="cidade" placeholder="Digite sua cidade" />
        </label>

        <label className="full">Como podemos ajudar?
          <select required name="necessidade">
            <option value="">Selecione uma opção</option>
            <option>Curso gratuito</option>
            <option>Primeiro emprego</option>
            <option>Jovem aprendiz</option>
            <option>Mentoria</option>
            <option>Acolhimento e orientação</option>
          </select>
        </label>

        <label className="check full">
          <input required type="checkbox" />
          Autorizo o contato da equipe sobre minha inscrição.
        </label>

        <button className="btn btn-primary full" type="submit">
          Enviar inscrição <Send size={15} />
        </button>

        {enviado && <p className="success-message">Inscrição demonstrativa recebida! Para salvar os dados de verdade, será necessário conectar o formulário ao Supabase.</p>}
      </form>
    </section>

    
<section className="section wrap stories-section">
  <SectionTitle
    eyebrow="🕊️ HISTÓRIAS DE TRANSFORMAÇÃO"
    title="Histórias de quem já abriu as asas"
    sub="Cada conquista representa um novo começo."
  />

  <div className="cards three stories-cards">
    <article className="story-card">
      <div className="story-avatar">🌸</div>
      <span className="story-stars">★★★★★</span>
      <h3>Amanda S., 19 anos</h3>
      <b>Assistente de Sucesso do Cliente</b>
      <p>“Com orientação e apoio, consegui me preparar para minha primeira oportunidade profissional.”</p>
      <small>Relato ilustrativo</small>
    </article>

    <article className="story-card">
      <div className="story-avatar">🌻</div>
      <span className="story-stars">★★★★★</span>
      <h3>Kauan M., 17 anos</h3>
      <b>Jovem Aprendiz Administrativo</b>
      <p>“Aprendi a organizar meus objetivos e a acreditar nas minhas capacidades.”</p>
      <small>Relato ilustrativo</small>
    </article>

    <article className="story-card">
      <div className="story-avatar">🌷</div>
      <span className="story-stars">★★★★★</span>
      <h3>Larissa B., 20 anos</h3>
      <b>Desenvolvedora Web Júnior</b>
      <p>“A capacitação abriu caminhos para que eu pudesse iniciar minha carreira.”</p>
      <small>Relato ilustrativo</small>
    </article>
  </div>
</section>

    <CTA title="Seu futuro tem espaço para florescer. Conte com a Youth Soul!" />
  </>;
}



function Partners() {
  const indicadores = [
    ['💗', '120+', 'Empresas Aliadas'],
    ['🌱', '2.4k', 'Jovens Formados'],
    ['🎁', '15k+', 'Kits e Doações'],
    ['💙', '450+', 'Horas de Mentoria']
  ];

  const marcas = [
    {
      emoji: '🍼',
      nome: 'Pampers',
      categoria: 'Primeira infância',
      cor: 'pink',
      descricao: 'Apoio à primeira infância com ações de cuidado, proteção e doação de itens essenciais para crianças e famílias.',
      acao: 'Apoio à infância'
    },
    {
      emoji: '👟',
      nome: 'Bibi Calçados',
      categoria: 'Cuidado e bem-estar',
      cor: 'pink',
      descricao: 'Possíveis iniciativas de incentivo ao desenvolvimento infantil e juvenil por meio de conforto, cuidado e autoestima.',
      acao: 'Bem-estar e inclusão'
    },
    {
      emoji: '🌱',
      nome: 'Itaú Social',
      categoria: 'Educação e impacto',
      cor: 'yellow',
      descricao: 'Iniciativas de educação, formação e desenvolvimento social para ampliar oportunidades e autonomia.',
      acao: 'Educação e oportunidades'
    },
    {
      emoji: '⭐',
      nome: 'Estrela',
      categoria: 'Infância e criatividade',
      cor: 'pink',
      descricao: 'Valorização do brincar, da criatividade e do desenvolvimento por meio de atividades lúdicas e inclusivas.',
      acao: 'Criatividade e inclusão'
    },
    {
      emoji: '🧱',
      nome: 'LEGO Foundation',
      categoria: 'Educação criativa',
      cor: 'green',
      descricao: 'Possibilidades de aprendizagem criativa, raciocínio lógico e desenvolvimento de habilidades para o futuro.',
      acao: 'Aprendizagem criativa'
    },
    {
      emoji: '🌿',
      nome: 'Natura',
      categoria: 'Autocuidado e autoestima',
      cor: 'yellow',
      descricao: 'Ações de autocuidado, autoestima e valorização pessoal, incentivando o bem-estar e a confiança.',
      acao: 'Cuidado e autoestima'
    }
  ];

  const rede = [
    {
      emoji: '🧠',
      titulo: 'Assistentes Sociais & Psicólogos',
      descricao: 'Rede de profissionais voluntários que oferece acolhimento, escuta especializada e orientação para fortalecer a autonomia e o bem-estar dos jovens.'
    },
    {
      emoji: '🤝',
      titulo: 'ONGs de Adoção & Frentes de Defesa',
      descricao: 'Cooperação com organizações que defendem os direitos da infância, promovem o acolhimento e fortalecem redes de proteção.'
    },
    {
      emoji: '📢',
      titulo: 'Influenciadores do Bem',
      descricao: 'Criadores de conteúdo que ajudam a conscientizar, compartilhar campanhas e mobilizar pessoas em torno da proteção e do desenvolvimento juvenil.'
    }
  ];

  const participacoes = [
    {
      emoji: '💼',
      titulo: 'Vagas Afirmativas (Jovem Aprendiz)',
      cor: 'green',
      descricao: 'Abra portas para o primeiro emprego e contribua para a construção de trajetórias profissionais.',
      itens: [
        'Abertura de vagas de aprendizagem',
        'Acompanhamento e suporte pedagógico',
        'Incentivo à inclusão e à participação'
      ],
      botao: 'Cadastrar Vagas Afirmativas'
    },
    {
      emoji: '🎁',
      titulo: 'Doação de Produtos & Insumos',
      cor: 'pink',
      descricao: 'Contribua com recursos que fazem diferença no cotidiano e na formação dos jovens.',
      itens: [
        'Materiais escolares e tecnológicos',
        'Roupas, calçados e itens essenciais',
        'Apoio a oficinas e atividades'
      ],
      botao: 'Quero Doar'
    },
    {
      emoji: '🤝',
      titulo: 'Voluntariado Corporativo & Mentoria',
      cor: 'yellow',
      descricao: 'Compartilhe conhecimentos, experiências e tempo para apoiar novos caminhos.',
      itens: [
        'Mentorias profissionais e pessoais',
        'Workshops de desenvolvimento',
        'Troca de experiências e orientação'
      ],
      botao: 'Engajar Minha Equipe'
    }
  ];

  return <>
    <PageHero
      eyebrow="🌸 Rede de Transformação & Amor"
      title={<>Nossos <span>Parceiros & Apoiadores</span> 🤝</>}
      sub="Conectamos grandes corporações, instituições e corações que acreditam em um futuro com mais dignidade, autonomia e oportunidades."
    />

    <section className="partners-stats-section wrap">
      <div className="partners-stats">
        {indicadores.map(item =>
          <article className="partners-stat" key={item[2]}>
            <span>{item[0]}</span>
            <div>
              <strong>{item[1]}</strong>
              <small>{item[2]}</small>
            </div>
          </article>
        )}
      </div>
      <p className="partners-note">
        * Indicadores ilustrativos do projeto, sujeitos à atualização com dados reais.
      </p>
    </section>

    <section className="section wrap partners-brand-section">
      <div className="partners-heading">
        <span className="eyebrow">✨ MARCAS QUE INSPIRAM</span>
        <h2>Marcas que Compartilham Nossos Sonhos 🧸🎨</h2>
        <p>
          Empresas e instituições que representam possibilidades de colaboração
          para construir um futuro com mais oportunidades.
        </p>
      </div>

      <div className="partners-brand-grid">
        {marcas.map(marca =>
          <article className={`partners-brand-card ${marca.cor}`} key={marca.nome}>
            <div className="partners-brand-top">
              <span className="partners-brand-category">{marca.categoria}</span>
              <span className="partners-brand-emoji">{marca.emoji}</span>
            </div>
            <h3>{marca.nome}</h3>
            <p>{marca.descricao}</p>
            <div className="partners-brand-footer">
              <span>✓</span>
              {marca.acao}
            </div>
          </article>
        )}
      </div>

      <p className="partners-note">
        Marcas apresentadas como referências de possíveis parcerias.
        A exibição não representa vínculos institucionais confirmados.
      </p>
    </section>

    <section className="partners-testimonial-section">
      <div className="partners-testimonial wrap">
        <div className="partners-testimonial-photo">
          <img src={photos.team} alt="Grupo de jovens reunidos em uma atividade coletiva" />
          <span>💗 Histórias que aproximam pessoas</span>
        </div>

        <div className="partners-testimonial-content">
          <span className="eyebrow">💬 HISTÓRIA DE PARCERIA</span>
          <h2>Parcerias que transformam realidades</h2>
          <blockquote>
            “Receber jovens da Youth Soul não é apenas responsabilidade social:
            é uma revolução humana que reeducou toda a nossa liderança com empatia,
            brilho nos olhos e inovação genuína.”
          </blockquote>
          <strong>Mensagem ilustrativa — Equipe parceira Youth Soul</strong>
          <small>Uma mensagem que representa o propósito das parcerias</small>
        </div>
      </div>
    </section>

    <section className="partners-network-section">
      <div className="wrap">
        <div className="partners-heading">
          <span className="eyebrow">🌈 CONEXÃO MULTIDISCIPLINAR</span>
          <h2>Nossa Rede Comunitária 🌈</h2>
          <p>
            A união que aproxima pessoas e organizações para construir
            uma rede de apoio, proteção e oportunidades.
          </p>
        </div>

        <div className="partners-network-grid">
          {rede.map(item =>
            <article className="partners-network-card" key={item.titulo}>
              <span>{item.emoji}</span>
              <h3>{item.titulo}</h3>
              <p>{item.descricao}</p>
            </article>
          )}
        </div>
      </div>
    </section>

    <section className="section wrap partners-join-section">
      <div className="partners-heading">
        <span className="eyebrow">🌱 FORMAS DE COLABORAR</span>
        <h2>Como Sua Empresa Pode Participar</h2>
        <p>
          Escolha a modalidade de parceria que mais combina com sua organização
          e venha semear dignidade, autonomia e oportunidades.
        </p>
      </div>

      <div className="partners-join-grid">
        {participacoes.map(item =>
          <article className={`partners-join-card ${item.cor}`} key={item.titulo}>
            <span className="partners-join-emoji">{item.emoji}</span>
            <h3>{item.titulo}</h3>
            <p>{item.descricao}</p>
            <ul>
              {item.itens.map(texto =>
                <li key={texto}>✓ {texto}</li>
              )}
            </ul>
            <a href="/contato">{item.botao} →</a>
          </article>
        )}
      </div>
    </section>

    <section className="partners-final-cta">
      <div className="partners-final-inner">
        <span className="partners-final-label">💛 VENHA SER NOSSO ALIADO DE FUTURO</span>
        <h2>Sua marca quer mudar vidas conosco? 💗</h2>
        <p>
          Cada parceria é uma semente de dignidade que germina em forma
          de estudo, acolhimento, serviço e autonomia.
        </p>
        <div className="partners-final-buttons">
          <a href="/contato">Quero ser uma Empresa Parceira →</a>
          <a href="/contato">Falar com o time de Relações →</a>
        </div>
        <small>✓ Compromisso Social　 •　 Rede de Apoio　 •　 Futuro de Impacto</small>
      </div>
    </section>
  </>;
}


function Shop() {
    const [cart, setCart] = useState([]);
    const [filter, setFilter] = useState('Todos');
    const [checkout, setCheckout] = useState(false);
    const [orderSent, setOrderSent] = useState(false);

  const {
    user,
    setAuthOpen,
    setAuthMode,
    setAuthMessage,
    pendingProduct,
    setPendingProduct,
    handleAuth
} = useContext(AuthContext);

const [cartLoading, setCartLoading] = useState(false);

        const loadCart = async (currentUser) => {
        if (!currentUser) {
            setCart([]);
            return;
        }

        setCartLoading(true);

        const { data, error } = await supabase
            .from('cart_items')
            .select('*')
            .eq('user_id', currentUser.id);

        if (error) {
            console.error('Erro ao carregar sacola:', error.message);
            setCartLoading(false);
            return;
        }

        setCart(data.map(item => ({
            name: item.product_name,
            price: item.price,
            photo: item.photo,
            category: item.category,
            quantity: item.quantity
        })));

        setCartLoading(false);
    };

    useEffect(() => {
    if (user) {
        loadCart(user);
    } else {
        setCart([]);
    }
}, [user]);
        const add = async (product, currentUser = user) => {
        if (!currentUser) {
            setPendingProduct(product);
            setAuthMode('login');
            setAuthMessage('Entre na sua conta para adicionar produtos à sacola.');
            setAuthOpen(true);
            return;
        }

        setCartLoading(true);

        const { data: existing, error: searchError } = await supabase
            .from('cart_items')
            .select('id, quantity')
            .eq('user_id', currentUser.id)
            .eq('product_name', product.name)
            .maybeSingle();

        if (searchError) {
            console.error('Erro ao consultar produto:', searchError.message);
            alert('Não foi possível adicionar o produto. Tente novamente.');
            setCartLoading(false);
            return;
        }

        let result;

        if (existing) {
            result = await supabase
                .from('cart_items')
                .update({ quantity: existing.quantity + 1 })
                .eq('id', existing.id)
                .eq('user_id', currentUser.id);
        } else {
            result = await supabase
                .from('cart_items')
                .insert({
                    user_id: currentUser.id,
                    product_name: product.name,
                    price: product.price,
                    photo: product.photo,
                    category: product.category || product.tag || null,
                    quantity: 1
                });
        }

        if (result.error) {
            console.error('Erro ao salvar produto:', result.error.message);
            alert('Não foi possível salvar o produto na sacola.');
            setCartLoading(false);
            return;
        }

        await loadCart(currentUser);
        setCheckout(false);
        setOrderSent(false);
    };
        useEffect(() => {
        if (user && pendingProduct) {
            const product = pendingProduct;
            setPendingProduct(null);
            add(product, user);
        }
    }, [user, pendingProduct]);

        const changeQuantity = async (name, amount) => {
        if (!user) return;

        const item = cart.find(product => product.name === name);
        if (!item) return;

        const newQuantity = item.quantity + amount;

        setCartLoading(true);

        let result;

        if (newQuantity <= 0) {
            result = await supabase
                .from('cart_items')
                .delete()
                .eq('user_id', user.id)
                .eq('product_name', name);
        } else {
            result = await supabase
                .from('cart_items')
                .update({ quantity: newQuantity })
                .eq('user_id', user.id)
                .eq('product_name', name);
        }

        if (result.error) {
            console.error('Erro ao atualizar quantidade:', result.error.message);
            alert('Não foi possível atualizar a quantidade.');
        } else {
            await loadCart(user);
        }

        setCartLoading(false);
    };

    const remove = async (name) => {
        if (!user) return;

        setCartLoading(true);

        const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id)
            .eq('product_name', name);

        if (error) {
            console.error('Erro ao remover produto:', error.message);
            alert('Não foi possível remover o produto.');
        } else {
            await loadCart(user);
        }

        setCartLoading(false);
    };

        
    const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
);

const totalPrice = cart.reduce(
    (total, item) => {
        const price = Number(String(item.price).replace(',', '.'));
        return total + (price * item.quantity);
    },
    0
);

const formatPrice = (value) =>
    value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

       
const confirmOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0 || !user) return;

    const formData = new FormData(e.currentTarget);

    const orderItems = cart.map(item => {
        const price = Number(
            String(item.price).replace(',', '.')
        );

        return {
            name: item.name,
            price: price,
            quantity: item.quantity,
            subtotal: Number((price * item.quantity).toFixed(2))
        };
    });

    setCartLoading(true);

    try {
        const { error: orderError } = await supabase
            .from('orders')
            .insert({
                user_id: user.id,
                customer_name: formData.get('customer_name'),
                customer_email: formData.get('customer_email'),
                customer_phone: formData.get('customer_phone'),
                payment_method: formData.get('payment_method'),
                delivery_address: formData.get('delivery_address'),
                items: orderItems,
                total: Number(totalPrice.toFixed(2))
            });

        if (orderError) throw orderError;

        const { error: cartError } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id);

        if (cartError) {
            console.error('Erro ao limpar sacola:', cartError.message);
            alert('Pedido salvo, mas não foi possível limpar a sacola.');
        }

        setOrderSent(true);
        setCheckout(false);
        setCart([]);

    } catch (error) {
        console.error('Erro ao registrar pedido:', error.message);
        alert('Não foi possível registrar o pedido: ' + error.message);
    } finally {
        setCartLoading(false);
    }
};


    return <>
        <div className="shop-banner wrap">
            <span className="eyebrow">✨ 100% Solidária</span>
            <div className="logo-alma">
                <img src="/alma-livre-logo.png" alt="Alma Livre — Youth Soul" />
            </div>
            <div className="chips">
                <span>💗 100% Social & Ético</span>
                <span>🌿 Moda Consciente & Estilo Fofo</span>
                <span>✨ Transformação Juvenil</span>
            </div>
        </div>

        <section className="shop-hero wrap">
            <span className="eyebrow">🌱 Lojinha Oficial do Futuro</span>
            <h1>Vista a liberdade de <span>sonhar bem alto!</span> ✨</h1>
            <p>
                Cada camiseta, boné e ecobag carrega uma pitada gigante de carinho!
                100% do lucro líquido vira moradia segura, afeto e aulas incríveis
                para jovens que completam 18 anos e ganham asas para o mundo.
            </p>

            <div className="chips">
                <span>🌱 100% Algodão Puro</span>
                <span>🧵 Costura Ética Local</span>
                <span>♻️ 100% Revertido</span>
            </div>

            <div className="actions center">
                <Button href="#catalogo">Explorar Vitrine Solidária</Button>

                <button
                    type="button"
                    className="btn btn-pink"
                    onClick={() => document.getElementById('sacola').scrollIntoView({ behavior: 'smooth' })}
                >
                    Abrir Minha Sacola 🛍️ ({totalItems})
                </button>
            </div>
        </section>

        <section className="section wrap" id="catalogo">
            <div className="catalog-head">
                <div>
                    <span className="eyebrow">✨ ESCOLHA SEU FAVORITO</span>
                    <h2>Produtos Oficiais com Asas 🌈</h2>
                    <p>Escolha seus presentes favoritos e contribua com uma transformação real.</p>
                </div>

                <div className="filters">
                    {['Todos', 'Vestuário', 'Acessórios'].map(x => (
                        <button
                            key={x}
                            className={filter === x ? 'selected' : ''}
                            onClick={() => setFilter(x)}
                        >
                            {x}
                        </button>
                    ))}
                </div>
            </div>

            <div className="product-grid">
                {products
                    .filter(p => filter === 'Todos' || p.category === filter)
                    .map(p => (
                        <article className="product" key={p.name}>
                            <div className="product-image">
                                <img src={p.photo} alt={p.name} />
                            </div>

                            <span className="product-tag">{p.tag}</span>

                            <div className="product-body">
                                <h3>{p.name}</h3>
                                <b className="price">{p.price}</b>
                                <p>{p.desc}</p>
                                <small>🌿 Produto demonstrativo • Modelo sujeito à aprovação do Squad 4K</small>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => add(p)}
                                >
                                    <ShoppingBag size={14} />
                                    Adicionar à Sacola
                                </button>
                            </div>
                        </article>
                    ))}
            </div>
        </section>

        <section className="section wrap" id="sacola">
            <div className="section-title">
                <span className="eyebrow">🛍️ SUA ESCOLHA SOLIDÁRIA</span>
                <h2>Minha Sacola</h2>
                <p>Confira os produtos que você escolheu.</p>
            </div>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <span>🛍️</span>
                    <h3>Sua sacola está vazia!</h3>
                    <p>Que tal escolher um produto da Loja Alma Livre?</p>
                    <a href="#catalogo" className="btn btn-primary">
                        Explorar produtos
                    </a>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map(item => (
                            <article className="cart-item" key={item.name}>
                                <img src={item.photo} alt={item.name} />

                                <div className="cart-item-info">
    <h3>{item.name}</h3>

    <span>
        Preço unitário: {formatPrice(Number(String(item.price).replace(',', '.')))}
    </span>

    <p>
        Subtotal: <b>
            {formatPrice(Number(String(item.price).replace(',', '.')) * item.quantity)}
        </b>
    </p>

                                    <div className="cart-quantity">
                                        <button
                                            type="button"
                                            onClick={() => changeQuantity(item.name, -1)}
                                            aria-label="Diminuir quantidade"
                                        >
                                            −
                                        </button>

                                        <b>{item.quantity}</b>

                                        <button
                                            type="button"
                                            onClick={() => changeQuantity(item.name, 1)}
                                            aria-label="Aumentar quantidade"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="remove-item"
                                    onClick={() => remove(item.name)}
                                >
                                    Remover
                                </button>
                            </article>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Resumo da sacola</h3>
                        <p>Total de itens: <b>{totalItems}</b></p>
                      <p>Valor total: <b>{formatPrice(totalPrice)}</b></p>

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => setCheckout(true)}
                        >
                            Continuar para finalização <ArrowRight size={15} />
                        </button>
                    </div>
                </>
            )}
        </section>

        {checkout && (
            <section className="section wrap checkout-section">
                <div className="section-title">
                    <span className="eyebrow">💌 QUASE LÁ!</span>
                    <h2>Finalizar pedido</h2>
                    <p>Preencha seus dados para registrar seu pedido demonstrativo.</p>
                </div>

<div className="cart-summary checkout-summary">
    <h3>Resumo do seu pedido 🛍️</h3>

    {cart.map(item => {
        const price = Number(String(item.price).replace(',', '.'));

        return (
            <p key={item.name}>
                {item.name} × {item.quantity}
                <b>{formatPrice(price * item.quantity)}</b>
            </p>
        );
    })}

    <hr />

    <h3>
        Total: {formatPrice(totalPrice)}
    </h3>
</div>

<form
    className="contact-form"
    onSubmit={confirmOrder}
>
                    <div className="form-grid">
                        <label>
                            Nome completo *
                            <input
    name="customer_name"
    required
    placeholder="Seu nome"
/>
                        </label>

                        <label>
    E-mail *
    <input
        required
        type="email"
        name="customer_email"
        value={user?.email || ''}
        readOnly
    />
</label>

                        <label>
                            Telefone / WhatsApp *
                            <input
    name="customer_phone"
    required
    type="tel"
    placeholder="(11) 99999-9999"
/>
                        </label>

                        <label>
                            Forma de pagamento desejada
                            <select name="payment_method" defaultValue="A combinar">
                                <option>A combinar</option>
                                <option>Pix (não processado)</option>
                                <option>Cartão (não processado)</option>
                            </select>
                        </label>

                        <label className="full">
                            Endereço de entrega
                            <textarea
    name="delivery_address"
    rows="3"
    placeholder="Endereço, número, bairro, cidade e CEP"
/>
                        </label>
                    </div>

                    <p className="checkout-notice">
                        ℹ️ Esta é uma finalização demonstrativa. Nenhum pagamento será
                        realizado e seus dados não serão enviados a uma plataforma de cobrança.
                        A equipe deverá confirmar os valores e a disponibilidade dos produtos.
                    </p>

                    <button type="submit" className="btn btn-primary full">
                        Confirmar pedido <Heart size={15} />
                    </button>

                    <button
                        type="button"
                        className="btn btn-light full"
                        onClick={() => setCheckout(false)}
                    >
                        Voltar para a sacola
                    </button>
                </form>
            </section>
        )}

        {orderSent && (
            <section className="section wrap order-success">
                <span>💗</span>
                <h2>Pedido registrado com sucesso!</h2>
                <p>
                    Obrigado por apoiar a Youth Soul! Seu pedido demonstrativo foi
                    registrado nesta sessão. A confirmação de valores e pagamento
                    ainda precisa ser feita pela equipe.
                </p>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setOrderSent(false)}
                >
                    Voltar à loja
                </button>
            </section>
        )}

        <div className="impact-panel wrap">
            <div>
                <span className="eyebrow">🌈 Transparência Radical & Afeto Real</span>
                <h2>Para onde vai o valor da sua compra?</h2>
                <p>
                    Cada centavo arrecadado pela Loja Alma Livre é cuidado e
                    revertido para autonomia, segurança e acolhimento humano.
                </p>
            </div>

            <div className="impact-bars">
                <p>
                    <b>60% • Moradia de Transição Acolhedora</b>
                    <span>Custos diretos de aluguel social, água, luz, internet e supermercado.</span>
                    <i style={{ width: '60%' }} />
                </p>
                <p>
                    <b>30% • Capacitação, Cursos & Mentoria</b>
                    <span>Trilhas de estudo, oficinas de progresso e acompanhamento.</span>
                    <i style={{ width: '30%' }} />
                </p>
                <p>
                    <b>10% • Produção Sustentável & Matéria-Prima Justa</b>
                    <span>Remuneração ética de costureiras parceiras.</span>
                    <i style={{ width: '10%' }} />
                </p>
            </div>
        </div>
        
    </>;
}

function MyOrders() {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadOrders() {
            if (!user) {
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) {
                setError('Não foi possível carregar seus pedidos.');
                console.error(error.message);
            } else {
                setOrders(data || []);
            }

            setLoading(false);
        }

        loadOrders();
    }, [user]);

    const formatPrice = value =>
        Number(value).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

    return (
        <>
            <PageHero
                eyebrow="💗 SUA JORNADA NA ALMA LIVRE"
                title={<>Meus <span>Pedidos!</span> 🛍️</>}
                sub="Acompanhe suas compras e veja como seu apoio transforma vidas."
            />

            <section className="section wrap">
                {loading ? (
                    <p>Carregando seus pedidos...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : orders.length === 0 ? (
                    <div className="empty-cart">
                        <span>🛍️</span>
                        <h3>Você ainda não fez pedidos!</h3>
                        <p>Explore a Loja Alma Livre e conheça nossos produtos.</p>
                        <a href="/loja" className="btn btn-primary">
                            Visitar loja
                        </a>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <article className="cart-summary" key={order.id}>
                                <h3>
                                    Pedido de {new Date(order.created_at).toLocaleDateString('pt-BR')}
                                </h3>

                                <p>
                                    Status: <b>{order.status}</b>
                                </p>

                                {order.items.map((item, index) => (
                                    <p key={index}>
                                        {item.name} × {item.quantity}
                                        {' — '}
                                        {formatPrice(item.subtotal)}
                                    </p>
                                ))}

                                <hr />

                                <h3>Total: {formatPrice(order.total)}</h3>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}

function Contact() { let [faq, setFaq] = useState(-1); let questions = ['A Youth Soul realiza adoções diretamente?', 'Como meu negócio pode oferecer vagas de emprego ou estágio?', 'Para onde vai o valor das compras na Loja Alma Livre?', 'Preciso morar em São Paulo para ser voluntário(a)?']; let answers = ['Não. A Youth Soul atua no acolhimento, apoio e fortalecimento de vínculos, respeitando os processos legais e as instituições responsáveis.', 'Sua empresa pode entrar em contato conosco para cadastrar oportunidades afirmativas e conhecer nosso programa de preparação profissional.', '100% do lucro líquido é revertido para ações de moradia, capacitação e autonomia juvenil.', 'Não necessariamente! Entre em contato para conhecer as possibilidades de colaboração presencial e online.']; return <><PageHero eyebrow="💛 Estamos Prontos para Ouvir Você" title={<>Entre em Contato <span>Conosco!</span> 💌</>} sub="Seja para tirar dúvidas, propor uma parceria dos sonhos, voluntariar-se ou apenas mandar um abraço caloroso — sua palavra suaque nossos corações." /><section className="contact-grid wrap"><form className="contact-form" onSubmit={e => { e.preventDefault(); alert('Mensagem enviada! Obrigado pelo carinho 💗') }}><h2>💌 Deixe seu recado carinhoso</h2><p>Prometemos ler cada linha com um sorriso no rosto.</p><div className="form-grid"><label>Como prefere ser chamado? *<input required placeholder="Ex: Clara Silva ou Tia Clara 💗" /></label><label>Seu melhor e-mail *<input required type="email" placeholder="nome@exemplo.com.br" /></label><label>Telefone / WhatsApp<input placeholder="(11) 99999-9999" /></label><label>Motivo do contato *<select required><option value="">Selecione uma opção...</option><option>Dúvidas</option><option>Parcerias</option><option>Voluntariado</option><option>Imprensa</option></select></label><label className="full">Sua mensagem carinhosa *<textarea required rows="4" placeholder="Escreva aqui com todo o seu coração..." /></label></div><label className="check"><input type="checkbox" /> Aceito receber novidades e histórias de superação.</label><button className="btn btn-pink full">Enviar Mensagem com Amor 💌</button></form><aside className="contact-aside"><h2>Fale Conosco Diretamente</h2><p>Estamos a uma mensagem de distância!</p><a className="contact-line" href="mailto:youthsoul4k@gmail.com"><Mail /> E-mail Oficial <b>youthsoul4k@gmail.com</b></a><a className="contact-line" href="https://www.instagram.com/youth_soul4k/" target="_blank" rel="noreferrer"><AtSign /> Instagram <b>@youth_soul4k</b></a><a className="contact-line" href="https://wa.me/5515992552496" target="_blank" rel="noreferrer"><Send /> WhatsApp <b>(15) 99255-2496</b></a><div className="contact-line"><MapPin /> Nossa Sede <b>Vila Olímpia, São Paulo - SP</b></div><div className="map-frame"><iframe title="Mapa da sede da Youth Soul na Vila Olímpia, São Paulo" src="https://www.google.com/maps?q=Vila%20Ol%C3%ADmpia%2C%20S%C3%A3o%20Paulo%20-%20SP&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href="https://www.google.com/maps/search/?api=1&query=Vila+Olimpia+Sao+Paulo+SP" target="_blank" rel="noreferrer">Abrir mapa no Google Maps ↗</a></div></aside></section><section className="section wrap"><SectionTitle eyebrow="Tire Suas Dúvidas" title="Perguntas Frequentes 💡" sub="Respostas simples e transparentes para as curiosidades mais comuns sobre nosso propósito." /><div className="faq">{questions.map((q, i) => <div className="faq-item"><button onClick={() => setFaq(faq === i ? -1 : i)}><span>{String(i + 1).padStart(2, '0')}</span>{q}<ChevronDown /></button>{faq === i && <p>{answers[i]}</p>}</div>)}</div></section><section className="cta wrap"><span className="eyebrow">💬 ESTAMOS AQUI PARA CONVERSAR</span><h2>Ainda ficou com alguma dúvida?</h2><p>Fale diretamente com a nossa equipe pelo WhatsApp ou acompanhe a Youth Soul no Instagram.</p><div className="actions center"><a className="btn btn-primary" href="https://wa.me/5515992552496" target="_blank" rel="noreferrer">Conversar pelo WhatsApp <Send size={15} /></a><a className="btn btn-light" href="https://www.instagram.com/youth_soul4k/" target="_blank" rel="noreferrer">Instagram da Youth Soul <AtSign size={15} /></a></div></section></> }
function PageHero({ eyebrow, title, sub }) { return <section className="page-hero wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{sub}</p></section> }
function CTA({ title }) { return <section className="cta wrap"><span className="eyebrow">🌟 VENHA SER NOSSO ALIADO DE FUTURO</span><h2>{title}</h2><p>Cada parceria é uma semente de dignidade que germina em forma de estudo, acolhimento, sorriso e autonomia.</p><div className="actions center"><Button href="/contato">Quero fazer parte 💗</Button><Button href="/parceiros" light>Conhecer parcerias</Button></div></section> }
function ProductMini({ p }) { return <article className="mini-product"><img src={p.photo} /><div><span className="eyebrow">{p.tag}</span><h3>{p.name}</h3><p>{p.desc}</p><b className="price">{p.price}</b><a href="/loja">Quero Apoiar →</a></div></article> }

function App() {
    const [user, setUser] = useState(null);
    const [authOpen, setAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState('login');
    const [authEmail, setAuthEmail] = useState('');
    const [authName, setAuthName] = useState('');
    const [authPassword, setAuthPassword] = useState('');
    const [authMessage, setAuthMessage] = useState('');
    const [authLoading, setAuthLoading] = useState(false);
    const [pendingProduct, setPendingProduct] = useState(null);

    useEffect(() => {
        let active = true;

        const initializeAuth = async () => {
            const { data, error } = await supabase.auth.getSession();

            if (error) {
                console.error('Erro ao recuperar sessão:', error.message);
                return;
            }

            if (active) {
                setUser(data.session?.user ?? null);
            }
        };

        initializeAuth();

        const { data: authListener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                if (active) {
                    setUser(session?.user ?? null);
                }
            }
        );

        return () => {
            active = false;
            authListener.subscription.unsubscribe();
        };
    }, []);
    
const handleAuth = async (e) => {
    e.preventDefault();

    setAuthLoading(true);
    setAuthMessage('');

    try {
        if (authMode === 'login') {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: authEmail,
                password: authPassword
            });

            if (error) throw error;

            setUser(data.user);
            setAuthOpen(false);
            setAuthPassword('');
        } else {
           const { data, error } = await supabase.auth.signUp({
    email: authEmail,
    password: authPassword,
    options: {
        data: {
            full_name: authName.trim()
        }
    }
});
            if (error) throw error;

            if (data.session && data.user) {
                setUser(data.user);
                setAuthOpen(false);
                setAuthPassword('');
            } else {
                setAuthMessage(
                    'Cadastro realizado! Confira seu e-mail para confirmar a conta. Depois, entre para adicionar o produto.'
                );
                setAuthMode('login');
                setAuthPassword('');
            }
        }
    } catch (error) {
        setAuthMessage(error.message);
    } finally {
        setAuthLoading(false);
    }
};

    let path = location.pathname;

    let Page =
        path === '/quem-somos' ? About :
        path === '/iniciativas' ? Initiatives :
        path === '/apoio-aos-jovens' ? Support :
        path === '/parceiros' ? Partners :
        path === '/loja' ? Shop :
        path === '/meus-pedidos' ? MyOrders :
        path === '/contato' ? Contact :
        Home;

    return (
        <AuthContext.Provider value={{
            user,
            setUser,
            authOpen,
            setAuthOpen,
            authMode,
            setAuthMode,
            authEmail,
            setAuthEmail,
            authName,
            setAuthName,
            authPassword,
            setAuthPassword,
            authMessage,
            setAuthMessage,
            authLoading,
            setAuthLoading,
            pendingProduct,
            setPendingProduct,
            handleAuth
        }}>
            <Header />
            <main><Page /></main>
            <Footer />
            <a className="floating-heart" href="/contato">💗</a>
            {authOpen && (
    <div className="auth-overlay">
        <section className="auth-modal">
            <button
                type="button"
                className="auth-close"
                onClick={() => {
                    setAuthOpen(false);
                    setAuthMessage('');
                }}
                aria-label="Fechar"
            >
                <X size={22} />
            </button>

            <span className="eyebrow">💗 LOJA ALMA LIVRE</span>

            <h2>
                {authMode === 'login'
                    ? 'Entre na sua conta'
                    : 'Crie sua conta'}
            </h2>

            <p>
                Entre ou cadastre-se para salvar sua sacola e continuar
                apoiando a Youth Soul.
            </p>

            <form onSubmit={handleAuth}>
              {authMode === 'signup' && (
    <label>
        Nome completo
        <input
            type="text"
            value={authName}
            onChange={e => setAuthName(e.target.value)}
            placeholder="Digite seu nome"
            required
        />
    </label>
)}
                <label>
                    E-mail
                    <input
                        type="email"
                        value={authEmail}
                        onChange={e => setAuthEmail(e.target.value)}
                        placeholder="seuemail@exemplo.com"
                        required
                    />
                </label>

                <label>
                    Senha
                    <input
                        type="password"
                        value={authPassword}
                        onChange={e => setAuthPassword(e.target.value)}
                        placeholder="Digite sua senha"
                        minLength={6}
                        required
                    />
                </label>

                {authMessage && (
                    <p className="auth-message">{authMessage}</p>
                )}

                <button
                    type="submit"
                    className="btn btn-primary full"
                    disabled={authLoading}
                >
                    {authLoading
                        ? 'Aguarde...'
                        : authMode === 'login'
                            ? 'Entrar na minha conta'
                            : 'Criar minha conta'}
                </button>
            </form>

            <div className="auth-switch">
                {authMode === 'login'
                    ? 'Ainda não tem uma conta?'
                    : 'Já possui uma conta?'}

                <button
                    type="button"
                    onClick={() => {
                        setAuthMode(
                            authMode === 'login' ? 'signup' : 'login'
                        );
                        setAuthMessage('');
                    }}
                >
                    {authMode === 'login'
                        ? 'Cadastre-se'
                        : 'Fazer login'}
                </button>
            </div>
        </section>
    </div>
)}
        </AuthContext.Provider>
    );
}

createRoot(document.getElementById('root')).render(<App />);
