import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './index.module.css';

const repo = 'https://github.com/a72736/Marina-Manager';
const docsRoutes = {
  manual: '/docs/Manual/manual/',
  estrutura: '/docs/Documentação/estrutura/',
  homeDoc: '/docs/Home/Home/',
};

const features = [
  ['ship', 'Embarcações', 'Registe, consulte, pesquise e atualize embarcações, dimensões e dados dos proprietários.'],
  ['dock', 'Pontões e vagas', 'Consulte a disponibilidade, características e estado de manutenção de cada posto de amarração.'],
  ['arrows', 'Controlo de estadias', 'Faça o check-in com atribuição de uma vaga compatível e calcule o valor no check-out.'],
  ['chart', 'Ocupação e alertas', 'Acompanhe a percentagem de vagas ocupadas, livres e em manutenção, e os alertas de estadias prolongadas.'],
  ['euro', 'Resumo financeiro', 'Consulte as estadias ativas e concluídas e o total faturado em euros.'],
  ['backup', 'Cópias de segurança', 'Salvaguarde os registos através das opções de armazenamento e backup previstas na aplicação.'],
];

const symbols = {
  ship: 'M12 3v12M5 8h14l2 7-9 5-9-5zM2 21c3-2 4 2 7 0s4-2 7 0 4 0 6 0',
  dock: 'M4 3v18M20 3v18M4 8h16M4 16h16M9 8v8M15 8v8',
  arrows: 'M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5',
  chart: 'M3 3v18h18M7 16v-5m5 5V7m5 9V4',
  euro: 'M19 5a8 8 0 1 0 0 14M3 10h13M3 14h10',
  backup: 'M5 3h12l4 4v14H3V3zM7 3v7h10V3M7 21v-7h10v7',
};
function Icon({type}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={symbols[type]}/></svg>;
}

function Berth({id, status, occupied = false}) {
  return <div className={styles.berth}><div className={styles.berthLabel}>{id}</div><div className={styles.slot + ' ' + styles[status]}>{occupied && <div className={styles.boat}/>}</div></div>;
}
function MarinaView() {
  return <figure className={styles.map}>
    <div className={styles.mapHeader}><strong>Postos de amarração</strong><span>Ilustração</span></div>
    <div className={styles.water} aria-hidden="true">
      <div className={styles.quay}/>
      <div className={styles.pier}><span>Pontão A</span><Berth id="A-01" status="occupied" occupied/><Berth id="A-02" status="free"/></div>
      <div className={styles.pier}><span>Pontão B</span><Berth id="B-01" status="free"/><Berth id="B-02" status="maintenance"/></div>
    </div>
    <figcaption className={styles.legend}><span><i className={styles.green}/>Ocupada</span><span><i className={styles.empty}/>Livre</span><span><i className={styles.orange}/>Manutenção</span></figcaption>
  </figure>;
}

export default function Home() {
  const brokenLinks = useBrokenLinks();
  ['funcionalidades', 'demonstracao', 'comecar'].forEach(id => brokenLinks.collectAnchor(id));
  return <Layout title="A sua marina, sob controlo" description="Aplicação de consola para gestão de embarcações, pontões, estadias e relatórios de uma marina.">
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.wrap + ' ' + styles.heroGrid}>
          <div>
            <p className={styles.kicker}>GESTÃO NÁUTICA · PYTHON CLI</p>
            <h1>A sua marina,<br/><em>sob controlo.</em></h1>
            <p className={styles.lead}>Da chegada à partida, organize embarcações, postos de amarração e estadias numa aplicação de consola para operadores de cais e capitanias.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} to={docsRoutes.manual}>Consultar manual <span aria-hidden="true">→</span></Link>
              <Link className={styles.secondary} to={repo}>Ver código no GitHub ↗</Link>
            </div>
          </div>
          <MarinaView/>
        </div>
      </section>
      <section className={styles.section} id="funcionalidades">
        <div className={styles.wrap}>
          <h2>As operações do cais, num só lugar.</h2>
          <p className={styles.intro}>Seis áreas de gestão para acompanhar o dia a dia da marina.</p>
          <div className={styles.cards}>{features.map(([icon, title, description]) => <article key={title} className={styles.card}><div className={styles.icon}><Icon type={icon}/></div><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>
      <section className={styles.demo} id="demonstracao">
        <div className={styles.wrap + ' ' + styles.split}>
          <div>
            <p className={styles.kicker}>DEMONSTRAÇÃO</p>
            <h2>Direto ao essencial.</h2>
            <p className={styles.intro}>Escolha uma opção no menu principal e siga as instruções do terminal. Uma interface de linha de comandos para cada etapa da operação.</p>
            <Link className={styles.textLink} to={docsRoutes.manual}>Conhecer o menu completo →</Link>
          </div>
          <figure className={styles.terminal}><div className={styles.terminalHeader}><span aria-hidden="true">● ● ●</span><span>Marina Manager CLI</span></div>
            <pre>{'MARINAMANAGER CLI — GESTÃO DE MARINAS\n─────────────────────────────────\n1. Gestão de embarcações\n2. Gestão de pontões e vagas\n3. Controlo de tráfego e estadias\n4. Relatórios e estatísticas\n5. Guardar dados em disco\n6. Criar backup de segurança\n0. Gravar e sair\n\nOpção: _'}</pre>
            <figcaption>Representação ilustrativa do menu; não executa o programa.</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.section} id="comecar">
        <div className={styles.wrap}>
          <h2>Explore o projeto.</h2>
          <p className={styles.intro}>Consulte o código-fonte, conheça os requisitos e siga o manual de operação.</p>
          <div className={styles.steps}>
            <article><h3>Obter o código</h3><p>Consulte o repositório e os módulos Python.</p><Link className={styles.textLink} to={repo}>GitHub ↗</Link></article>
            <article><h3>Preparar o ambiente</h3><p>Instale o Python 3 e verifique as dependências do projeto.</p></article>
            <article>
              <h3>Consultar o manual</h3>
              <p>Conheça os menus, funções e boas práticas.</p>
              <Link className={styles.textLink} to={docsRoutes.manual}>Documentação →</Link>
              {' · '}
              <Link className={styles.textLink} to={docsRoutes.estrutura}>Estrutura de dados →</Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  </Layout>;
}
