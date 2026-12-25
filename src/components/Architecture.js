import React from 'react';
import { CategoryIcon } from '../icons';
import './Architecture.css';

const Node = ({ icon, name, children }) => (
  <div className="map-node">
    <CategoryIcon name={icon} aria-hidden />
    <strong>{name}</strong>
    <span>{children}</span>
  </div>
);

// Lines are decorative. The labels also describe the direction in reading order.
const Connection = ({ label, reverse = false }) => (
  <span className={'connection' + (reverse ? ' reverse' : '')}>
    {label}<i aria-hidden />
  </span>
);

const Rpc = () => (
  <figure className="architecture rpc-map">
    <figcaption>How a remote call works</figcaption>
    <div className="registry">
      <Node icon="database" name="Service registry">etcd or ZooKeeper</Node>
    </div>
    <div className="fork">
      <Connection label="Discover" reverse />
      <Connection label="Register" reverse />
    </div>
    <div className="map-row">
      <Node icon="code" name="Java client">Proxy and load balancer</Node>
      <div className="duplex">
        <Connection label="Request" />
        <Connection label="Response" reverse />
      </div>
      <Node icon="cpu" name="Provider">Decode and run the method</Node>
    </div>
    <div className="transport">Vert.x transport over TCP</div>
    <ol className="map-notes">
      <li>The provider registers its address. The client looks up the available instances and selects one.</li>
      <li>The client serializes the call with a codec such as Protobuf. The provider sends the result back over TCP.</li>
      <li>If the request fails, the configured retry and fallback policies decide what happens next.</li>
    </ol>
  </figure>
);

const Checkout = () => (
  <figure className="architecture checkout-map">
    <figcaption>From countdown to order</figcaption>
    <div className="map-row">
      <Node icon="layers" name="Storefront">Product and sale timer</Node>
      <Connection label="Buy" />
      <Node icon="code" name="Spring Boot">Check sale window</Node>
    </div>
    <div className="decision">
      <Connection label="Sale live" />
    </div>
    <div className="map-row">
      <Node icon="database" name="MySQL">Save the order</Node>
      <Connection label="In stock" reverse />
      <Node icon="activity" name="Inventory">Check stock</Node>
    </div>
    <div className="transport">Redis supports sessions across requests</div>
    <p className="map-note">A customer can browse before the sale starts. An order requires both an active sale and an available item.</p>
  </figure>
);

const Parking = () => (
  <figure className="architecture parking-map">
    <figcaption>Two ways through the gate</figcaption>
    <div className="parking-paths">
      <Node icon="layers" name="Campus member">Student or staff permit</Node>
      <Node icon="code" name="Visitor">QR code for the visit</Node>
    </div>
    <div className="fork inward">
      <Connection label="Validate permit" />
      <Connection label="Check visit" />
    </div>
    <div className="gate">
      <Node icon="activity" name="Gate access">Admit or deny entry · Track occupancy</Node>
    </div>
    <div className="decision">
      <Connection label="Visitor exit" />
    </div>
    <div className="map-row">
      <Node icon="tool" name="Enforcement">Outstanding tickets</Node>
      <Connection label="Check" reverse />
      <Node icon="database" name="Payment">Bill and vouchers</Node>
    </div>
    <p className="map-note">Visitors can redeem a voucher at checkout. The payment service checks for unpaid tickets before exit.</p>
  </figure>
);

const diagrams = { qrpc: Rpc, 'flash-sale': Checkout, 'smart-parking': Parking };

export const Architecture = ({ id }) => {
  const Diagram = diagrams[id];
  return <Diagram />;
};
