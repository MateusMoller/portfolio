import { motion, type Variants } from 'framer-motion';
import type { MockKind } from '../data';
import { easeOut } from './ui';

const list: Variants = {
  hide: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
};
const item: Variants = {
  hide: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

function Grow({ on }: { on: boolean }) {
  return (
    <div className="mk mk-grow">
      <div className="mk-window">
        <div className="mk-side">
          <i className="brand" />
          <i /><i /><i /><i />
        </div>
        <motion.div className="mk-main" variants={list} initial="hide" animate={on ? 'show' : 'hide'}>
          <div className="mk-kpis">
            {['Receitas', 'Processos', 'Clientes'].map((k, i) => (
              <motion.div className="mk-kpi" key={k} variants={item}>
                <span>{k}</span>
                <b>{['R$ 84k', '126', '58'][i]}</b>
              </motion.div>
            ))}
          </div>
          <motion.div className="mk-chart" variants={item}>
            <svg viewBox="0 0 200 70" preserveAspectRatio="none">
              <motion.path
                d="M0 60 L25 50 L50 54 L75 36 L100 40 L125 24 L150 28 L175 12 L200 16"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: on ? 1 : 0 }}
                transition={{ duration: 1.6, ease: easeOut, delay: 0.6 }}
              />
              <motion.path
                className="area"
                d="M0 60 L25 50 L50 54 L75 36 L100 40 L125 24 L150 28 L175 12 L200 16 L200 70 L0 70Z"
                initial={{ opacity: 0 }}
                animate={{ opacity: on ? 1 : 0 }}
                transition={{ duration: 1, delay: 1.4 }}
              />
            </svg>
          </motion.div>
          <motion.div className="mk-rows" variants={item}>
            <i /><i /><i />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function Proc({ on }: { on: boolean }) {
  const areas: [string, number][] = [
    ['Comercial', 1],
    ['Contabilidade', 4],
    ['Dep. Pessoal', 12],
    ['Fiscal', 12],
    ['Gerência', 1],
  ];
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: on ? 1 : 0 },
    transition: { duration: 0.5, ease: easeOut, delay: on ? delay : 0 },
  });
  const pop = (delay: number) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: on ? 1 : 0, scale: on ? 1 : 0.6 },
    transition: { duration: 0.45, ease: easeOut, delay: on ? delay : 0 },
  });

  return (
    <div className="mk mk-proc">
      <div className="mk-proc-win">
        <motion.ul className="mk-proc-areas" variants={list} initial="hide" animate={on ? 'show' : 'hide'}>
          <li className="mk-proc-head">Processos</li>
          {areas.map(([a, n]) => (
            <motion.li key={a} variants={item} className={a === 'Dep. Pessoal' ? 'is-active' : ''}>
              <span>{a}</span>
              <b>{n}</b>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mk-proc-canvas">
          <span className="mk-proc-title">Fluxo de admissão</span>
          <svg viewBox="0 0 240 190">
            <motion.path d="M120 30 V48" {...draw(0.5)} />
            <motion.path d="M120 70 V86" {...draw(0.9)} />
            <motion.path d="M150 104 H192 V138" {...draw(1.3)} />
            <motion.path d="M120 122 V138" {...draw(1.3)} />
            <motion.path d="M120 160 V170" {...draw(1.7)} />

            <motion.g {...pop(0.3)}>
              <rect x="94" y="12" width="52" height="18" rx="9" className="n-start" />
              <text x="120" y="24">Início</text>
            </motion.g>
            <motion.g {...pop(0.7)}>
              <rect x="70" y="48" width="100" height="22" rx="3" />
              <text x="120" y="62">Receber documentos</text>
            </motion.g>
            <motion.g {...pop(1.1)}>
              <path d="M120 86 L150 104 L120 122 L90 104 Z" className="n-dec" />
              <text x="120" y="107">Completo?</text>
            </motion.g>
            <motion.g {...pop(1.5)}>
              <rect x="70" y="138" width="100" height="22" rx="3" />
              <text x="120" y="152">Cadastro + eSocial</text>
            </motion.g>
            <motion.g {...pop(1.5)}>
              <rect x="172" y="138" width="48" height="22" rx="3" className="n-alt" />
              <text x="196" y="152">Pendência</text>
            </motion.g>
            <motion.g {...pop(1.9)}>
              <rect x="98" y="170" width="44" height="16" rx="8" className="n-start" />
              <text x="120" y="181">Fim</text>
            </motion.g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Rua({ on }: { on: boolean }) {
  const msgs = [
    { me: false, t: 'Oi! Mesa 7. O que vai ser hoje?' },
    { me: true, t: '2 smash burgers e um açaí' },
    { me: false, t: 'Pedido em 2 restaurantes. Total R$ 68,00. Pix ou cartão?' },
    { me: true, t: 'Pix ✓' },
    { me: false, t: 'Pagamento confirmado. Já está saindo!' },
  ];
  return (
    <div className="mk mk-rua">
      <div className="mk-phone">
        <div className="mk-phone-head">
          <span className="avatar">RC</span>
          <span>
            Rua Coberta<small>IA · online</small>
          </span>
        </div>
        <motion.div className="mk-chat" variants={{ ...list, show: { transition: { staggerChildren: 0.45, delayChildren: 0.3 } } }} initial="hide" animate={on ? 'show' : 'hide'}>
          {msgs.map((m, i) => (
            <motion.div key={i} className={`bubble ${m.me ? 'me' : ''}`} variants={item}>
              {m.t}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function Caixa({ on }: { on: boolean }) {
  const rows = [
    ['Vendas balcão', '+ 1.250,00', 'in'],
    ['Fornecedor', '− 380,00', 'out'],
    ['Pix recebido', '+ 640,00', 'in'],
    ['Despesas', '− 95,40', 'out'],
  ];
  return (
    <div className="mk mk-caixa">
      <motion.div className="mk-card" variants={list} initial="hide" animate={on ? 'show' : 'hide'}>
        <motion.div className="mk-saldo" variants={item}>
          <span>Saldo do dia</span>
          <b>R$ 4.320,50</b>
        </motion.div>
        {rows.map(([l, v, k]) => (
          <motion.div key={l} className={`mk-row ${k}`} variants={{ hide: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } } }}>
            <span>{l}</span>
            <b>{v}</b>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Galva({ on }: { on: boolean }) {
  const tanks = [
    ['Desengraxe', 72, '#7fc8e8', '#3a8fbf'],
    ['Decapagem', 55, '#f3c46b', '#d48b1f'],
    ['Zinco', 84, '#c9d2da', '#8c99a6'],
    ['Passivação', 46, '#a6e3b8', '#3fa66a'],
  ] as const;
  return (
    <div className="mk mk-galva">
      <div className="mk-tanks">
        {tanks.map(([name, h, a, b], i) => (
          <div className="mk-tank" key={name}>
            <motion.span
              className="liq"
              style={{ background: `linear-gradient(${a}, ${b})` }}
              initial={{ height: '0%' }}
              animate={{ height: on ? [`${h}%`, `${h - 14}%`, `${h}%`] : '0%' }}
              transition={on ? { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 } : { duration: 0.4 }}
            >
              <i /><i /><i />
            </motion.span>
            <em className="mono">{name}</em>
            <b className="mono">{h}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function Busca({ on }: { on: boolean }) {
  const lines = [
    <><span className="dim">$</span> buscador_img.exe</>,
    <>Aguardando atalho: <span className="acc">ctrl+shift+i</span></>,
    <><span className="dim">›</span> seleção: <span className="str">"PEÇA-4471"</span></>,
    <><span className="dim">›</span> buscando em <span className="str">{'imagens\\pecas'}</span></>,
    <><span className="ok">✔</span> abrindo PEÇA-4471.jpg <span className="dim">(0,08s)</span></>,
  ];
  return (
    <div className="mk mk-busca">
      <div className="mk-term">
        <div className="mk-term-bar"><i /><i /><i /></div>
        <motion.div variants={{ hide: {}, show: { transition: { staggerChildren: 0.5, delayChildren: 0.3 } } }} initial="hide" animate={on ? 'show' : 'hide'}>
          {lines.map((l, i) => (
            <motion.code key={i} variants={{ hide: { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, show: { opacity: 1, clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.5, ease: 'linear' } } }}>
              {l}
            </motion.code>
          ))}
        </motion.div>
        <span className="caret" />
      </div>
    </div>
  );
}

export function Mockup({ kind, on }: { kind: MockKind; on: boolean }) {
  switch (kind) {
    case 'grow':
      return <Grow on={on} />;
    case 'proc':
      return <Proc on={on} />;
    case 'rua':
      return <Rua on={on} />;
    case 'caixa':
      return <Caixa on={on} />;
    case 'galva':
      return <Galva on={on} />;
    case 'busca':
      return <Busca on={on} />;
  }
}
