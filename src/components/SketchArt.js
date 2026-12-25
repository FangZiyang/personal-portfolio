import React from 'react';

// Small original ink drawings. Most use 120 × 84 units, centred on (60, 42).
const Permit = () => (
  <g transform="rotate(-7 60 45)">
    <path fill="#86bffa" d="M47 8L59 25 74 6l9 3-18 22H53L36 9z"/>
    <path fill="#b7dcff" d="M14 25Q13 19 22 19L99 18Q105 18 105 25L106 72Q105 77 100 77L19 78Q13 78 14 71Z"/>
    <path fill="white" d="M13 24Q13 19 19 19L97 18Q102 18 102 24L103 69Q102 73 97 73L17 74Q11 74 12 69Z"/>
    <path fill="#86bffa" d="M13 32V23Q13 19 20 19L98 18Q102 18 102 23V31Z"/>
    <rect x="49" y="22" width="17" height="5" rx="2.5" fill="#fff"/>
    <circle cx="35" cy="46" r="7" fill="#ffdcaa"/>
    <path d="M22 64Q23 54 35 54T48 64Z" fill="#619ff2"/>
    <path d="M58 43l31-1M58 50l23 .4M58 61l9-.2m4 0h3"/>
    <circle cx="95" cy="64" r="14" fill="#99e6ba"/>
    <path d="M88 64l5 5 9-11" strokeWidth="3"/>
    <path d="M7 17l-5-5m13 1-1-8m94 14 7-5" stroke="#3175c6"/>
  </g>
);

const Phone = () => (
  <g transform="rotate(8 60 42)">
    <path fill="#a694f0" d="M33 12Q33 6 40 6L78 4Q88 4 88 12L89 71Q89 80 81 80L44 81Q35 81 35 74Z"/>
    <path fill="#e5deff" d="M32 12Q32 4 40 4L76 3Q84 3 84 12L85 69Q85 77 76 77L42 78Q33 78 33 70Z"/>
    <path d="M53 10l10-.2M54 71l12-.4"/>
    <path fill="#fff" d="M38 17l41-1 .5 47-41 .6Z" strokeWidth="1.6"/>
    <path d="M44 24h10v10H44zM63 24h10v10H63zM44 44h10v10H44z" strokeWidth="3"/>
    <path d="M49 29h.4M68 29h.4M49 49h.4M60 39h6v6h7m-13 0v9h5m7-1v1M44 39h7" strokeWidth="3.1"/>
    <path d="M94 19l7-8m-5 17 12-2M26 60l-9 5m8-14-12-1" stroke="#8661cc"/>
  </g>
);

const Gate = () => (
  <g>
    <path d="M10 85Q98 78 225 84L251 90Q137 97 14 91Z" fill="#d6e7eb" stroke="none"/>
    <path d="M7 88l138-1m8 0 78 1m7 1h12M39 96l58-1m67-1 35 1" strokeWidth="1.8"/>
    <path d="M23 73l-1-52" strokeWidth="4"/>
    <path fill="#4b93e2" d="M8 9Q8 6 13 6L34 5Q39 5 39 10L40 31Q40 35 35 36L12 37Q7 37 7 32Z"/>
    <path d="M20 29V14q11-1 10 5 0 5-10 4" stroke="white" strokeWidth="3.6"/>
    <g>
      <path d="M32 68l13-22q3-5 11-6l45-2q10 0 14 7l11 13 19 5q7 2 8 12l-2 5-125 2Q20 80 23 70Z" fill="#85cafa"/>
      <path fill="#edfcff" d="M46 60l7-13q4-3 12-3l10-.4.5 16zm37-16.8 17-.5q6 0 9 5l9 11-35 .3Z"/>
      <path d="M25 73q57-4 125-1l-1 7-123 2Z" fill="#559ce9" stroke="none"/>
      <path d="M44 65l75-2M81 62l-.2 14M63 66h7m28-.8h7M25 76q34-2 56-2" strokeWidth="1.5"/>
      <path d="M141 65q10 1 10 8l-10-1Z" fill="#ffdb70"/>
      <path d="M24 66l8-1-1 6-9 1Z" fill="#ff8b79"/>
      {[49, 122].map(x => (
        <g key={x} transform={`translate(${x} 78)`}>
          <circle r="11" fill="#263752"/><circle r="6.5" fill="#f4f8fc"/><circle r="1.5" fill="#263752"/>
        </g>
      ))}
    </g>
    <path d="M167 87l2-50 24-1 2 50Z" fill="#76deb3"/>
    <path d="M189 38l7 2 2 46h-7Z" fill="#43b89b"/>
    <path fill="#fff" d="M172 50l13-.3v10l-13 .5Z"/>
    <path d="M174 72h10m-10 5h10" strokeWidth="1.6"/>
    <g transform="rotate(18 181 35)">
      <path d="M87 30l114-1 .6 11L87 41Z" fill="#fffaf0"/>
      <path d="M94 40l8-9h11l-8 9zm24-.2 8-9h11l-8 9zm24-.3 8-9h11l-8 9zm24-.2 8-9h11l-8 9Z" fill="#ff7866" stroke="none"/>
    </g>
    <circle cx="181" cy="35" r="6.5" fill="white"/>
    <path d="M211 83q-11-12 0-20 2-15 14-8 10-6 14 7 14 5 7 20Z" fill="#a5e7b5"/>
    <path d="M221 80l2-9m.2 5 6-6m-11 5 3 4M183 20l2-8m5 12 8-9m-3 16 11-2" stroke="#278576"/>
  </g>
);

const Ticket = () => (
  <g transform="rotate(-8 60 42)">
    <path d="M25 70L89 68l11-42-57-9Z" fill="#ffad94"/>
    <path d="M29 5l61 2-3 69-8-5-8 6-8-5-8 5-8-5-8 5-9-5-6 4Z" fill="#fff3e8"/>
    <path d="M40 19l33 .5m-34 8h21m-22 13 28 1m-28 7h33m-34 8 18 1"/>
    <path d="M38 34l40 1" strokeWidth="1.4" strokeDasharray="3 4"/>
    <circle cx="88" cy="47" r="17" fill="#ff8f7e"/>
    <path d="M88 37v12m0 7v.2" strokeWidth="4"/>
    <path d="M18 25l-8-6m9 14H7m91-16 7-8m-2 17 10-3" stroke="#e2684c"/>
  </g>
);

const Payment = () => (
  <g transform="rotate(6 60 42)">
    <path d="M48 17Q49 10 55 10L96 8Q101 8 102 14L109 67Q109 74 102 74L62 77Q56 77 55 71Z" fill="#ffc255"/>
    <path d="M46 14Q46 9 52 8L94 6Q98 6 99 11L105 64Q106 69 100 70L59 72Q53 72 53 67Z" fill="#ffe6a3"/>
    <path d="M54 16l36-2 2 20-36 2Z" fill="#f7fffa"/>
    <path d="M67 25l6 5 10-11" stroke="#138560" strokeWidth="3"/>
    <path d="M64 45l4-.4m9-.3 4-.4m9-.3 4-.5M65 54l4-.4m9-.3 4-.4m9-.3 4-.5M66 63l4-.4m9-.3 4-.4m9-.3 4-.5" strokeWidth="3.7"/>
    <g transform="rotate(-21 36 56)">
      <rect x="9" y="38" width="53" height="34" rx="5" fill="#a7d3ff"/>
      <path d="M10 47h51" strokeWidth="5"/><path d="M17 63h13m4 0h6"/>
      <rect x="47" y="55" width="9" height="8" rx="2" fill="#ffed9c" strokeWidth="1.5"/>
    </g>
    <path d="M24 18q9-4 15 6m-13 0q6-1 8 4m-13-16q15-6 23 8" stroke="#c17710"/>
  </g>
);

const Laptop = () => (
  <g transform="rotate(-2 60 42)">
    <path d="M17 62V14Q18 8 24 8L95 7Q102 7 102 13L103 62Z" fill="#9dcfff"/>
    <path d="M23 15l73-.8 .6 41-74 1Z" fill="#eff9ff"/>
    <path d="M42 29l-11 7 10 7m34-16 12 8-11 8M65 23L54 48" stroke="#2463aa" strokeWidth="3.7"/>
    <path d="M17 62l86-1 12 10q-1 6-7 6L12 78q-6 0-7-6Z" fill="#c8def6"/>
    <path d="M5 72l110-1M50 65l20-.2.7 2-22 .4Z" strokeWidth="1.5"/>
    <path d="M10 25l-8-3m10-5L7 11m100 8 8-6" stroke="#3175c6"/>
  </g>
);

const Database = ({ color, shade }) => (
  <g transform="rotate(3 60 42)">
    {[46, 27, 8].map(y => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path d="M23 7v16c2 11 73 12 74-1V6" fill={color}/>
        <ellipse cx="60" cy="6" rx="37" ry="8" fill={shade}/>
        <path d="M31 15v7m5-5v6" stroke="white" strokeWidth="2.8"/>
        <path d="M80 20l8-2"/>
      </g>
    ))}
    <path d="M102 17l8-7m-5 16 9-1M15 62l-7 6" stroke="#68639a"/>
  </g>
);

const Servers = () => (
  <g transform="rotate(2 60 42)">
    {[50, 29, 8].map(y => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path d="M16 8l12-7 73-1 6 7-12 7Z" fill="#d9f7df"/>
        <path d="M98 8l9-1v14l-10 6Z" fill="#4eb995"/>
        <path d="M16 8l81-1 1 19-82 1Z" fill="#96e0be"/>
        <path d="M26 15v5m6-5v5m6-5v5m6-5v5"/>
        <circle cx="83" cy="16.5" r="3.8" fill="#fff8be"/>
      </g>
    ))}
    <path d="M10 15L3 10m10-2L10 2m100 31 7-3" stroke="#238563"/>
  </g>
);

const Store = () => (
  <g transform="rotate(-3 60 42)">
    <path d="M22 18L96 19l1 54-75 1Z" fill="#ffebbe"/>
    <path d="M51 43h21v30H51zM28 40h16v19H28zm51 0h11v19H79z" fill="#e4f4ff"/>
    <path d="M33 52l6-6m-4 9 4-4m27 7v3M15 74l89-1"/>
    <path d="M25 9l69-1 12 18q0 15-16 5-8 10-16 0-8 10-16 0-8 10-16 0-9 10-16 0-13 7-13-5Z" fill="#ff9582"/>
    <path d="M36 9l12-.3-6 22q-9 10-16 0zm23-.6 12-.2 3 23q-8 10-16 0zm24 0 11-.4 12 18q0 15-16 5Z" fill="#fff8e9" strokeWidth="1.6"/>
    <circle cx="94" cy="57" r="20" fill="#fff"/>
    <circle cx="94" cy="57" r="16" fill="#fff4c1" strokeWidth="1.4"/>
    <path d="M94 46v12l8 5M89 33h9m-5-1v5m16 5 4-5"/>
    <path d="M9 34H2m10-9-8-5M100 8l5-6" stroke="#d46143"/>
  </g>
);

const Box = ({ empty }) => (
  <g transform="rotate(-5 60 42)">
    <path d="M18 23L59 6l44 13-1 43-39 16-45-13Z" fill="#ffdda0"/>
    <path d="M63 38l40-19-1 43-39 16Z" fill="#ffba65"/>
    <path d="M18 23l45 15M38 15l44 14-.5 14 9-4 .5-14L48 11Z" fill="#fff6d1"/>
    <path d="M28 42l21 6v14l-21-6Z" fill="white"/>
    <path d="M34 47v7m4-6v7m5-5v6" strokeWidth="1.5"/>
    <circle cx="96" cy="63" r="16" fill={empty ? '#ff9f90' : '#98e6b7'}/>
    <path d={empty ? 'M90 57l12 12m0-12L90 69' : 'M88 63l6 6 10-13'} strokeWidth="3.4"/>
    <path d="M12 14L6 9m7 16H3m102-11 7-8" stroke="#c47a20"/>
  </g>
);

const Agent = () => (
  <g transform="rotate(-4 60 42)">
    <path d="M59 25l1-12M16 38q-10 2-8 15 1 9 10 9m84-27q12 1 11 14-1 9-9 9" fill="#8fbcff"/>
    <circle cx="60" cy="10" r="6.8" fill="#ffda67"/>
    <path d="M30 23L88 21Q105 22 105 40V56Q104 73 89 74L32 76Q15 76 15 58V40Q15 23 30 23Z" fill="#97ccff"/>
    <path d="M38 31H83Q95 31 95 42L94 54Q94 64 83 64L38 65Q26 65 26 54L26 42Q27 32 38 31Z" fill="#fcffff"/>
    <path d="M43 43v8m34-8v8" strokeWidth="5"/>
    <path d="M54 54q6 6 12-1M27 15l-7-8m1 16-11-2" strokeWidth="2.6"/>
    <path d="M99 3l3 9 9 2-9 3-3 9-3-9-9-3 9-2Z" fill="#ffe77f" strokeWidth="1.8"/>
  </g>
);

const Checks = () => (
  <g transform="rotate(6 60 42)">
    <path d="M28 10L90 8l2 68-64 2Z" fill="#9ce6c3"/>
    <path d="M34 16l49-2 2 55-51 1Z" fill="white"/>
    <rect x="47" y="4" width="24" height="13" rx="3" fill="#ffdc7b"/>
    <path d="M41 31l4 4 7-9M41 45l4 4 7-9M41 59l4 4 7-9" stroke="#19805c" strokeWidth="3"/>
    <path d="M58 30l17-.4m-17 14 12-.3M59 58l17-.2"/>
    <path d="M99 23l8-5m-7 13 10 .3M19 56l-9 5" stroke="#1a9c76"/>
  </g>
);

const Dashboard = () => (
  <g transform="rotate(-2 60 42)">
    <path d="M15 8L103 7Q110 7 110 14V58Q110 64 104 64L16 65Q10 65 10 58V15Q10 8 15 8Z" fill="#fff"/>
    <path d="M10 20V14Q10 8 15 8L104 7Q110 7 110 15V20Z" fill="#ffdb8c"/>
    <path d="M17 14h.1m6 0h.1m6 0h.1" strokeWidth="3"/>
    <path d="M20 30v25l48-.5m-18 11-2 10h24l-2-11m-32 12 43-.4"/>
    <path d="M24 46l9-8 10 5 8-13 7 6 9-10" strokeWidth="3" stroke="#3b84c9"/>
    <circle cx="88" cy="41" r="11" fill="#9de2bc"/>
    <path d="M88 30v11l9 5q7-14-9-16Z" fill="#ff9d8a"/>
  </g>
);

const Files = () => (
  <g transform="rotate(-5 60 42)">
    <path d="M14 69V19Q14 14 19 14L43 14l10 10 45-.5q5 0 5 6l1 40Z" fill="#ffbf61"/>
    <path d="M29 57l4-50 54 4-2 49Z" fill="white"/>
    <path d="M40 16l33 2m-34 6 24 2"/>
    <path d="M23 64l-2-34 57-3 2 32Z" fill="#cae4ff"/>
    <path d="M22 73l5-30q1-5 5-5l73-1q6 0 5 6l-7 29Z" fill="#ffdd86"/>
    <path d="M52 49h27l-1 11H50Z" fill="white"/>
    <path d="M105 21l7-7m-5 14 10-1M8 36l-6-4" stroke="#c47a20"/>
  </g>
);

const Routes = () => (
  <g transform="rotate(3 60 42)">
    <path d="M27 12l27-.5q7 .5 7 8v45q0 7 8 7h21M27 42h64M27 71h20q15 0 15-14V20q0-9 10-9h17" stroke="#5e58b5" strokeWidth="3"/>
    {[12,42,71].map(y => (
      <g key={y} transform={`translate(0 ${y})`}>
        <rect x="9" y="-8" width="25" height="16" rx="4" fill="#c3b6f9"/>
        <path d="M83-5l7 5-7 5" stroke="#5e58b5"/>
        <circle cx="101" cy="0" r="8" fill="#a2e3c7"/>
      </g>
    ))}
    <path d="M61 22l18 20-18 20-18-20Z" fill="#e4e1ff"/>
  </g>
);

const Search = () => (
  <g transform="rotate(-4 60 42)">
    <path d="M22 11l64-1 3 64-69 2Z" fill="#bce4fb"/>
    <path d="M16 6l62-1 3 62-66 3Z" fill="#fff"/>
    <path d="M28 21l36-1m-36 9 24-.4M28 51h13m-13 8h20"/>
    <path d="M27 39l39-1" stroke="#ffda75" strokeWidth="8"/>
    <path d="M28 39l34-1"/>
    <path d="M82 48l26 20q6 6-2 11l-27-24Z" fill="#89c6ff"/>
    <circle cx="69" cy="38" r="22" fill="#ddf7ff" fillOpacity=".68"/>
    <path d="M56 34q2-9 13-10" stroke="#fff" strokeWidth="5"/>
    <path d="M92 17l6-7m1 16 10-2" stroke="#2385d1"/>
  </g>
);

const Filter = () => (
  <g transform="rotate(-4 60 42)">
    <path d="M22 17L98 18 70 49l-1 18-17 10V50Z" fill="#93caff" />
    <path d="M22 17L98 18Q61 34 22 17Z" fill="#e8f3ff" />
    <path d="M38 28l17 18 1 17" stroke="white" strokeWidth="3" />
    <circle cx="42" cy="10" r="6" fill="#ffdc86"/><circle cx="60" cy="13" r="6" fill="#99dfc5"/>
    <circle cx="81" cy="10" r="6" fill="#ff9c83"/>
    <path d="M28 33l-10 6m12 3-5 9m59-7 7 7" stroke="#3175c6"/>
  </g>
);

const Price = () => (
  <g transform="rotate(-10 60 42)">
    <path d="M21 42L62 11l30 2 4 28-42 35Z" fill="#ffda77"/>
    <path d="M35 37l24 24" stroke="#cb7518" strokeDasharray="3 6" />
    <circle cx="81" cy="26" r="5" fill="#fff"/>
    <path d="M81 27q21-24 25-14 7 12-14 13"/>
    <circle cx="55" cy="31" r="3.5"/><circle cx="69" cy="44" r="3.5"/>
    <path d="M66 26L56 49" strokeWidth="3.4"/>
    <path d="M21 27l-8-3m16-5-5-8m62 45 6 6" stroke="#c47a20" />
  </g>
);

const Cards = () => (
  <g transform="rotate(3 60 42)">
    <path fill="#afe9cd" d="M38 11L94 7l5 61-56 4Z"/>
    <path fill="#fff" d="M24 13L80 12l2 64-57 1Z"/>
    <path d="M30 19l44-1 1 29H30Z" fill="#e7f6ec"/>
    <path d="M48 26q-10 0-7 10 5 11 11 6 7 4 11-5 5-13-11-10Z" fill="#ff9682"/>
    <path d="M52 28l-1-6q6-5 10-3-2 5-8 5" fill="#96ddb8"/>
    <path d="M34 56l31-1m-31 10h12" />
    <circle cx="77" cy="64" r="13" fill="#8be0b8"/>
    <path d="M71 64h12m-6-6v12" strokeWidth="3"/>
  </g>
);

const Rank = () => (
  <g transform="rotate(-4 60 42)">
    <path fill="#c5bbff" d="M20 71V40h20v30ZM49 70V28h20v42ZM78 69V16h20v54Z"/>
    <path d="M13 71l94-1M15 29q25-3 47-21l-2 12M62 8l-13 1" strokeWidth="3"/>
    <path d="M25 59l9-7m-9 15 10-7m20-1 8-6m-8 14 8-6m21-3 8-6m-8 14 8-6" stroke="#7061af" />
    <path d="M106 24l9-4m-8 13 9 1" stroke="#8661cc"/>
  </g>
);

const drawings = {
  filter: Filter, price: Price, cards: Cards, rank: Rank,
  permit: Permit, phone: Phone, gate: Gate, ticket: Ticket, payment: Payment,
  laptop: Laptop, servers: Servers, store: Store, box: Box,
  emptyBox: () => <Box empty />,
  registry: () => <Database color="#c1b0ff" shade="#e6dfff" />,
  redis: () => <Database color="#ff9c90" shade="#ffdbce" />,
  mysql: () => <Database color="#83cafa" shade="#d4edff" />,
  agent: Agent, checks: Checks, dashboard: Dashboard,
  files: Files, routes: Routes, search: Search,
};

export const Drawing = ({ name, x, y, scale = 1 }) => {
  const Art = drawings[name];
  const center = name === 'gate' ? '-130 -50' : '-60 -42';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(${center})`}
      fill="none" stroke="#263751" strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round">
      <Art />
    </g>
  );
};
