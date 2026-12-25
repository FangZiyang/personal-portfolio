import React, { useRef, useState } from 'react';
import { ArrowRight } from '../icons';

// A native dialog keeps focus inside the topmost layer and restores it on close.
export const CloseButton = () => (
  <form method="dialog">
    <button className="close" aria-label="Close"><span aria-hidden>×</span></button>
  </form>
);

export const Gallery = ({ images }) => {
  const viewer = useRef(null);
  const [index, setIndex] = useState(null);
  const [zoom, setZoom] = useState(false);
  const [status, setStatus] = useState('loading');
  const image = images[index];

  const select = next => {
    if (next !== index) setStatus('loading');
    setZoom(false);
    setIndex(next);
  };
  const move = offset => select((index + offset + images.length) % images.length);

  return (
    <div className="gallery">
      {images.map((item, i) => (
        <button key={item.src} className="diagram-link" aria-label={'View ' + item.caption}
          aria-haspopup="dialog" onClick={() => {
            select(i);
            viewer.current.showModal();
          }}>
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="8" cy="9" r="1.5" />
            <path d="m4 18 5-5 3 3 4-5 5 5" />
          </svg>
          {item.caption}
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M10.5 7v7M7 10.5h7M15.5 15.5 21 21" />
          </svg>
        </button>
      ))}
      <dialog className="viewer" ref={viewer} aria-label="Diagram viewer"
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === viewer.current) viewer.current.close(); }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        <CloseButton />
        {image && (
          <>
            <div className="viewport" key={image.src}>
              {status !== 'ready' && <p role="status">
                {status === 'loading' ? 'Loading diagram…' : 'The diagram could not be loaded.'}
              </p>}
              <button className={zoom ? 'zoomed' : ''} onClick={() => setZoom(!zoom)}
                hidden={status !== 'ready'} aria-label={zoom ? 'Zoom out' : 'Zoom in'}>
                <img src={image.src} alt={image.caption}
                  onLoad={() => setStatus('ready')} onError={() => setStatus('error')} />
              </button>
            </div>
            <div className="caption">
              {images.length > 1 && (
                <button aria-label="Previous" onClick={() => move(-1)}><ArrowRight aria-hidden /></button>
              )}
              <p aria-live="polite">{image.caption} {images.length > 1 && <span>{index + 1} / {images.length}</span>}</p>
              {images.length > 1 && (
                <button aria-label="Next" onClick={() => move(1)}><ArrowRight aria-hidden /></button>
              )}
            </div>
          </>
        )}
      </dialog>
    </div>
  );
};
