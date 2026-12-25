import React, { useContext, useLayoutEffect, useRef, useState } from 'react';
import { Drawing } from './SketchArt';
import { ActiveStep, FlowPlayer } from './FlowPlayer';
import './Architecture.css';

const ink = {
  blue: ['#235f9f', '#b9dfff'],
  purple: ['#6742ae', '#e0d4ff'],
  green: ['#127253', '#a6edcb'],
  red: ['#a54131', '#ffc9be'],
  amber: ['#915711', '#ffdf95'],
};

// Each arrow follows a quadratic curve. Rotate its head to match the end tangent.
const Arrow = ({ edge, from, via, to, color = 'blue', dashed, label, at }) => {
  const active = useContext(ActiveStep);
  const { scenario } = active;
  if (scenario.soldOut && edge === 'order') return null;
  const path = `M${from} Q${via} ${to}`;
  const [x, y] = to;
  const angle = Math.atan2(y - via[1], x - via[0]) * 180 / Math.PI;
  const call = edge === active.edge && edge === 'request';
  const stroke = ink[call && active.name === 'Timeout' ? 'red' : color][0];
  return (
    <g opacity={scenario.muted?.includes(edge) ? .3 : 1}
      fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} strokeDasharray={dashed ? '6 7' : undefined} />
      {edge === active.edge && (
        <g key={active.frame} aria-hidden="true">
          <path className="trace-line" d={path} strokeWidth="10" opacity=".17" />
          <path className="packet" d={path} pathLength="100" strokeDasharray=".1 101" strokeWidth="13" stroke="#fff" />
          <path className="packet" d={path} pathLength="100" strokeDasharray=".1 101" strokeWidth="9" />
        </g>
      )}
      <path d="M-11 -5Q-6 -2 0 0L-10 6" transform={`translate(${x} ${y}) rotate(${angle})`} />
      {label && <text className="edge-label" x={at[0]} y={at[1]} fill={stroke}>{call ? active.name : label}</text>}
    </g>
  );
};

const Item = ({ art, x, y, color, title, sub, scale = 1, gap = 63, mark }) => {
  const { target, scenario } = useContext(ActiveStep);
  const empty = scenario.soldOut && art === 'box';
  const skipped = scenario.soldOut && art === 'mysql';
  const accent = ink[empty ? 'red' : color][1];
  return (
    <g transform={`translate(${x} ${y})`}>
      {art === target && (
        <ellipse cx="0" cy="0" rx={59 * scale} ry={47 * scale} fill={accent} opacity=".46" />
      )}
      <g opacity={skipped || scenario.muted?.includes(art) ? .36 : 1}>
        <Drawing name={empty ? 'emptyBox' : art} x={0} y={0} scale={scale} />
      </g>
      <g transform={`translate(0 ${gap})`}>
        <path d={`M${-mark / 2} -6 Q-4 -4 ${mark / 2} -8 l-3 10 Q-4 1 ${-mark / 2 - 3} 4Z`}
          fill={accent} />
        <text className="item-label">{title}</text>
        <text className="item-detail" y="22">{empty ? 'Sold out' : skipped ? 'No order saved' : sub}</text>
      </g>
    </g>
  );
};

const Parking = ({ small }) => (
  <>
    {small ? (
      <>
        <Arrow edge="permit" from={[94,143]} via={[97,173]} to={[124,193]} />
        <Arrow edge="scan" from={[275,143]} via={[275,168]} to={[235,184]} color="purple" />
        <Arrow edge="exit" from={[281,212]} via={[320,263]} to={[283,328]} color="green" label="Exit" at={[295,272]} />
        <Arrow edge="tickets" from={[229,366]} via={[177,359]} to={[120,367]} color="red" label="Check fines" at={[175,353]} />
        <Arrow edge="balance" from={[122,383]} via={[174,390]} to={[228,383]} color="amber" dashed label="Balance" at={[175,412]} />
      </>
    ) : (
      <>
        <Arrow edge="permit" from={[183,61]} via={[247,58]} to={[270,125]} label="Validate" at={[244,51]} />
        <Arrow edge="scan" from={[468,59]} via={[395,57]} to={[378,120]} color="purple" label="Scan QR" at={[399,49]} />
        <Arrow edge="exit" from={[451,183]} via={[533,177]} to={[530,267]} color="green" label="Visitor exit" at={[561,189]} />
        <Arrow edge="tickets" from={[463,322]} via={[326,312]} to={[182,323]} color="red" label="Check for tickets" at={[320,308]} />
        <Arrow edge="balance" from={[181,347]} via={[323,362]} to={[461,346]} color="amber" dashed label="Outstanding balance" at={[320,384]} />
      </>
    )}
    <Item art="permit" x={small ? 82 : 104} y={small ? 48 : 61} color="blue" scale={small ? .85 : 1.07}
      gap={small ? 57 : 68} title="Parking permit" sub="Students & staff" mark={140} />
    <Item art="phone" x={small ? 268 : 531} y={small ? 48 : 61} color="purple" scale={small ? .91 : 1.1}
      gap={small ? 57 : 68} title="Visitor pass" sub="QR code" mark={109} />
    <Item art="gate" x={small ? 175 : 320} y={small ? 216 : 175} color="green" scale={small ? .8 : 1.05}
      gap={small ? 64 : 77} title="Gate access" sub="Check entry and count cars" mark={114} />
    <Item art="ticket" x={small ? 73 : 111} y={small ? 373 : 331} color="red" scale={small ? .82 : 1.08}
      gap={small ? 56 : 68} title="Enforcement" sub="Unpaid tickets" mark={118} />
    <Item art="payment" x={small ? 277 : 531} y={small ? 373 : 331} color="amber" scale={small ? .82 : 1.08}
      gap={small ? 56 : 68} title="Payment" sub="Bill and vouchers" mark={84} />
  </>
);

const Rpc = ({ small }) => (
  <>
    {small ? (
      <>
        <Arrow edge="discover" from={[51,181]} via={[30,76]} to={[113,51]} label="Discover" at={[53,115]} />
        <Arrow edge="register" from={[299,181]} via={[319,78]} to={[237,51]} color="green" label="Register" at={[298,115]} />
        <Arrow edge="request" from={[122,209]} via={[175,201]} to={[228,210]} label="Request" at={[175,194]} />
        <Arrow edge="response" from={[229,234]} via={[174,245]} to={[122,233]} color="green" dashed label="Response" at={[175,261]} />
      </>
    ) : (
      <>
        <Arrow edge="discover" from={[100,156]} via={[99,31]} to={[251,49]} label="Discover" at={[151,34]} />
        <Arrow edge="register" from={[538,152]} via={[537,30]} to={[389,49]} color="green" label="Register" at={[487,34]} />
        <Arrow edge="request" from={[195,194]} via={[318,172]} to={[447,194]} label="Request" at={[320,173]} />
        <Arrow edge="response" from={[443,232]} via={[320,256]} to={[195,234]} color="green" dashed label="Response" at={[319,274]} />
      </>
    )}
    <Item art="registry" x={small ? 175 : 320} y={51} color="purple" scale={small ? .92 : 1.04}
      gap={small ? 58 : 65} title="Service registry" sub="etcd or ZooKeeper" mark={151} />
    <Item art="laptop" x={small ? 65 : 109} y={small ? 222 : 214} color="blue" scale={small ? .83 : 1.19}
      gap={small ? 59 : 73} title="Java client" sub={small ? 'Client proxy' : 'Proxy and load balancer'} mark={105} />
    <Item art="servers" x={small ? 285 : 530} y={small ? 222 : 214} color="green" scale={small ? .87 : 1.18}
      gap={small ? 59 : 73} title="Provider" sub={small ? 'Run method' : 'Decode and run the method'} mark={84} />
    <g transform={`translate(${small ? 175 : 320} ${small ? 349 : 365})`}>
      <path d="M-127 -28Q-114 -32 121 -29L126 7Q7 11-124 9Z" stroke="#ad771b" fill="#fff0bd" strokeWidth="1.7" />
      <text className="edge-label" fill="#76430d" stroke="none" y="-3">Vert.x transport over TCP</text>
    </g>
  </>
);

const Checkout = ({ small }) => (
  <>
    {small ? (
      <>
        <Arrow edge="buy" from={[70,143]} via={[67,204]} to={[122,211]} color="red" label="Buy" at={[78,182]} />
        <Arrow edge="session" from={[230,205]} via={[288,195]} to={[281,143]} color="purple" label="Session" at={[276,181]} />
        <Arrow edge="stock" from={[230,230]} via={[317,231]} to={[282,328]} color="green" label="Live" at={[290,270]} />
        <Arrow edge="order" from={[230,373]} via={[177,383]} to={[124,373]} color="amber" label="In stock" at={[176,363]} />
      </>
    ) : (
      <>
        <Arrow edge="buy" from={[119,153]} via={[122,227]} to={[241,201]} color="red" label="Buy" at={[171,187]} />
        <Arrow edge="session" from={[393,186]} via={[520,201]} to={[528,153]} color="purple" label="Read session" at={[488,219]} />
        <Arrow edge="stock" from={[388,215]} via={[458,248]} to={[501,285]} color="green" label="Sale live" at={[505,251]} />
        <Arrow edge="order" from={[454,331]} via={[321,357]} to={[179,332]} color="amber" label="In stock" at={[320,332]} />
      </>
    )}
    <Item art="store" x={small ? 83 : 111} y={small ? 48 : 55} scale={small ? .86 : 1.1} color="red"
      gap={small ? 57 : 64} title="Storefront" sub="Sale countdown" mark={99} />
    <Item art="redis" x={small ? 270 : 529} y={small ? 48 : 55} scale={small ? .9 : 1.09} color="purple"
      gap={small ? 57 : 64} title="Redis" sub="User session" mark={55} />
    <Item art="servers" x={small ? 175 : 320} y={small ? 213 : 183} scale={small ? .87 : 1.12} color="green"
      gap={small ? 61 : 69} title="Spring Boot" sub="Check sale window" mark={111} />
    <Item art="box" x={small ? 281 : 529} y={small ? 373 : 334} scale={small ? .85 : 1.08} color="amber"
      gap={small ? 56 : 65} title="Inventory" sub="Check stock" mark={95} />
    <Item art="mysql" x={small ? 71 : 111} y={small ? 373 : 334} scale={small ? .88 : 1.08} color="blue"
      gap={small ? 56 : 65} title="MySQL" sub="Save the order" mark={71} />
  </>
);

const AgentFlow = ({ small }) => {
  const left = small ? 77 : 103;
  const right = small ? 273 : 357;
  const size = small ? .81 : .85;
  return (
    <>
      <Arrow edge="save" from={[left + 54,36]} via={[right / 2 + left / 2,25]} to={[right - 52,36]}
        label="Save" at={[small ? 175 : 230,22]} />
      <Arrow edge="resume" from={[right - 52,58]} via={[(left + right) / 2,67]} to={[left + 54,58]}
        label="Resume" at={[small ? 175 : 230,86]} color="purple" dashed />
      <Arrow edge="validate" from={[left,134]} via={[left - 5,154]} to={[left,171]} color="green" />
      <Arrow edge="track" from={[left + 49,216]} via={[(left + right) / 2,230]} to={[right - 56,216]}
        color="amber" label={small ? 'Track' : 'Track runs'} at={[(left + right) / 2,207]} dashed />
      <Item art="agent" title="LangGraph" sub="Run the task" color="blue" x={left} y={46} gap={54} mark={103} scale={size}/>
      <Item art="registry" title="Redis" sub="Saved progress" color="purple" x={right} y={46} gap={54} mark={55} scale={size}/>
      <Item art="checks" title="Elasticsearch" sub="Validate output" color="green" x={left} y={217} gap={54} mark={118} scale={size}/>
      <Item art="dashboard" title="Grafana" sub="Monitor runs" color="amber" x={right} y={217} gap={54} mark={82} scale={size}/>
    </>
  );
};

const SearchFlow = ({ small }) => {
  const left = small ? 77 : 103;
  const right = small ? 273 : 357;
  const size = small ? .79 : .85;
  return (
    <>
      <Arrow edge="route" from={[left + 55,48]} via={[(left + right) / 2,37]} to={[right - 54,48]}
        label="Route" at={[(left + right) / 2,31]} color="purple" />
      <Arrow edge="index" from={[right,134]} via={[right + 5,152]} to={[right,171]} color="green" />
      <Arrow edge="retrieve" from={[right - 53,217]} via={[(left + right) / 2,230]} to={[left + 53,219]}
        color="blue" label="Retrieve" at={[(left + right) / 2,207]} />
      <Item art="files" title="City records" sub="Legacy sources" color="amber" x={left} y={46} gap={54} mark={109} scale={size} />
      <Item art="routes" title="Apache Camel" sub="Reusable routes" color="purple" x={right} y={46} gap={54} mark={130} scale={size} />
      <Item art="mysql" title="Embeddings" sub="Prepare index" color="green" x={right} y={217} gap={54} mark={118} scale={size} />
      <Item art="search" title="Apache Lucene" sub="Relevant records" color="blue" x={left} y={217} gap={54} mark={140} scale={size} />
    </>
  );
};

const diagrams = {
  'smart-parking': {
    Art: Parking, height: 440, compactHeight: 471,
    title: 'Two ways through the gate',
    description: 'The gate checks a campus permit or a visitor QR code and updates occupancy. At exit, payment checks for unpaid tickets and applies any voucher.',
  },
  qrpc: {
    Art: Rpc, height: 393, compactHeight: 370,
    title: 'How a remote call works',
    description: 'The provider registers with etcd or ZooKeeper. The Java client discovers the provider and exchanges requests and responses over TCP using Vert.x.',
  },
  'flash-sale': {
    Art: Checkout, height: 440, compactHeight: 471,
    title: 'From countdown to order',
    description: 'Spring Boot checks the Redis session and sale window. Once the sale is live, the system checks stock before saving the order in MySQL.',
  },
  rbc: {
    Art: AgentFlow, height: 310, compactHeight: 310,
    title: 'GAIA agent workflow',
    description: 'LangGraph coordinates a task and can resume it from Redis. Elasticsearch validates the output. Grafana tracks outcomes across runs.',
  },
  toronto: {
    Art: SearchFlow, height: 310, compactHeight: 310,
    title: 'From city records to search results',
    description: 'Apache Camel connects municipal sources. Embedding pipelines prepare the index and Apache Lucene retrieves relevant records.',
  },
};

export const Architecture = ({ id }) => {
  const { Art, title, description, height, compactHeight } = diagrams[id];
  const work = id === 'rbc' || id === 'toronto';
  const host = useRef(null);
  const [small, setSmall] = useState(false);

  // A diagram can take a full row on a tablet or half a row on a laptop.
  useLayoutEffect(() => {
    const element = host.current;
    const measure = () => setSmall(element.clientWidth < (work ? 380 : 465));
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [work]);

  const width = work ? 460 : 640;
  return (
    <FlowPlayer id={id} title={title}>
      <div className="sketch-frame" ref={host}>
        <svg className={small ? 'sketch compact' : 'sketch'} role="img" aria-label={description}
          viewBox={small ? `0 0 350 ${compactHeight}` : `0 0 ${width} ${height}`}>
          <Art small={small} />
        </svg>
      </div>
    </FlowPlayer>
  );
};
