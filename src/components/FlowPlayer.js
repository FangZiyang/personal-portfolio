import React, { createContext, useEffect, useRef, useState } from 'react';

// Each step identifies the connector to follow and the drawing at its destination.
// The same sequence drives the desktop and compact diagrams.
const register = ['register', 'Register', 'registry', 'The provider registers its address with etcd or ZooKeeper.'];
const discover = ['discover', 'Discover', 'registry', 'The client looks up providers and uses a load balancer to pick one.'];
const request = ['request', 'Request', 'servers', 'The client encodes the call with a codec such as Protobuf and sends it over TCP.'];
const response = ['response', 'Return', 'laptop', 'The provider runs the method and sends the result back to the Java client.'];
const buy = ['buy', 'Buy', 'servers', 'A shopper selects an offer. Spring Boot receives the checkout request.'];
const session = ['session', 'Session', 'redis', 'Spring Boot checks the Redis session and confirms the sale is live.'];

const examples = {
  rbc: [
    { steps: [
      ['save', 'Save', 'registry', 'LangGraph saves progress in Redis so an interruption won’t erase completed work.'],
      ['resume', 'Resume', 'agent', 'After an interruption, the agent resumes from the last saved step.'],
      ['validate', 'Validate', 'checks', 'The workflow checks Elasticsearch results and corrects malformed output.'],
      ['track', 'Monitor', 'dashboard', 'Grafana shows task volume, success rates and failures across runs.'],
    ] },
  ],
  toronto: [
    { steps: [
      ['route', 'Route', 'routes', 'Apache Camel brings records from separate municipal systems into a common pipeline.'],
      ['index', 'Index', 'mysql', 'The pipeline creates embeddings so records can be found by meaning.'],
      ['retrieve', 'Retrieve', 'search', 'Lucene finds relevant records for applications that answer city service questions.'],
    ] },
  ],
  qrpc: [
    { name: 'Normal call', steps: [register, discover, request, response] },
    { name: 'Retry on timeout', steps: [
      register, discover,
      ['request', 'Timeout', 'servers', 'In this example the provider misses the deadline. The client’s retry policy allows another attempt.'],
      ['request', 'Retry', 'servers', 'The client sends the request again. If retries run out, the configured fallback policy takes over.'],
      ['response', 'Return', 'laptop', 'The retry succeeds. The client decodes the response and returns the result.'],
    ] },
  ],
  'flash-sale': [
    { name: 'In stock', steps: [
      buy, session,
      ['stock', 'Stock', 'box', 'The sale is open and inventory is available. The order can go ahead.'],
      ['order', 'Order', 'mysql', 'The checkout service saves the accepted order in MySQL.'],
    ] },
    { name: 'Sold out', soldOut: true, steps: [
      buy, session,
      ['stock', 'No stock', 'box', 'No units remain. Checkout stops at the inventory check, before an order reaches MySQL.'],
    ] },
  ],
  'smart-parking': [
    { name: 'Visitor', muted: ['permit'], steps: [
      ['scan', 'Scan', 'gate', 'The gate scans the visitor’s QR code and updates lot occupancy on entry.'],
      ['exit', 'Exit', 'payment', 'At exit, the payment service calculates the parking fee for the visit.'],
      ['tickets', 'Tickets', 'ticket', 'The payment service checks for unpaid tickets before the visitor leaves.'],
      ['balance', 'Balance', 'payment', 'The payment service includes any unpaid tickets and applies the visitor’s voucher.'],
    ] },
    { name: 'Permit holder', muted: ['phone', 'scan', 'exit', 'tickets', 'balance', 'ticket', 'payment'], steps: [
      ['permit', 'Validate permit', 'permit', 'The gate checks the campus parking permit for a student or staff member.'],
      ['permit', 'Enter lot', 'gate', 'A valid permit grants entry. The gate updates occupancy without a visitor checkout.'],
    ] },
  ],
};

export const ActiveStep = createContext({});

const Transport = ({ status, onClick, title }) => {
  const action = { playing: 'Pause', paused: 'Play', ended: 'Replay' }[status];
  return (
    <button className="transport" type="button" onClick={onClick} aria-label={action + ' ' + title}>
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        {status === 'ended' ? (
          <path d="M3 3v5h5M3 8a7.1 7.1 0 1 1 .2 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        ) : <path d={status === 'playing' ? 'M5 3h3.5v14H5zM11.5 3H15v14h-3.5z' : 'M5 2l12 8-12 8z'} />}
      </svg>
      {action}
    </button>
  );
};

export function FlowPlayer({ id, title, children }) {
  const figure = useRef(null);
  const variants = examples[id];
  const [variant, setVariant] = useState(0);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState('playing');
  const [inView, setInView] = useState(false);
  const steps = variants[variant].steps;
  const [edge, name, target] = steps[index];

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= .35);
    }, { threshold: .35 });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  const switchVariant = i => {
    setVariant(i);
    setIndex(0);
    setStatus('playing');
  };
  const toggle = () => {
    if (status === 'ended') setIndex(0);
    setStatus(status === 'playing' ? 'paused' : 'playing');
  };
  const advance = () => {
    if (index + 1 === steps.length) setStatus('ended');
    else setIndex(index + 1);
  };

  return (
    <figure className="architecture" ref={figure} data-running={inView && status === 'playing'}
      data-status={status}>
      <figcaption>
        <span>{title}</span>
        <Transport title={title} status={status} onClick={toggle} />
      </figcaption>
      {variants.length > 1 && (
        <div className="scenarios" role="group" aria-label={title + ' examples'}>
          {variants.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={i === variant} onClick={() => switchVariant(i)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <ActiveStep.Provider value={{ edge, name, target, scenario: variants[variant], frame: variant + '-' + index }}>
        {children}
      </ActiveStep.Provider>
      <div className="trace" role="group" aria-label={title + ' steps'}>
        {steps.map(([key, name], i) => (
          <button key={key + name} type="button" aria-pressed={index === i}
            onClick={() => { setIndex(i); setStatus('paused'); }}>
            <span className="track" aria-hidden="true">
              {i === index && <span key={variant} className="elapsed" onAnimationEnd={advance} />}
            </span>
            {name}
          </button>
        ))}
      </div>
      <div className="step-notes">
        {steps.map(([, name, , text], i) => (
          <p key={name} aria-hidden={i !== index}>{text}</p>
        ))}
      </div>
    </figure>
  );
}
