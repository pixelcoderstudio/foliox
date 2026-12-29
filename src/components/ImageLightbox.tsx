import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, ZoomIn, ZoomOut } from 'lucide-react';
import { descriptions, imageURL, type ImageKey } from '@/data/images';
import { useImageView } from '@/hooks/useImageView';
import { padded } from '@/utils/appearance';
import { Modal } from './Modal';
import { Photo } from './Elements';

type LightboxProps = {
  images: ImageKey[];
  start: number;
  title: string;
  projectUrl?: string;
  workQuery?: string;
  onClose: () => void;
};

export function ImageLightbox({ images, start, title, projectUrl, workQuery, onClose }: LightboxProps) {
  const { index, view, change, zoom, reset, pan } = useImageView(images.length, start);
  const count = images.length;
  const { scale, x, y } = view;

  return (
    <Modal label={`${title} image gallery`} onClose={onClose} className="lightbox">
      <div className="lightbox-head">
        <div className="viewer-name">
          {projectUrl ? (
            <Link to={projectUrl} state={{ workQuery }} aria-label={`Open ${title} case study`}>
              {title} <ArrowUpRight size={19} />
            </Link>
          ) : (
            title
          )}
        </div>
        <div className="zoom-tools">
          <button
            className="zoom-btn"
            type="button"
            onClick={() => zoom(1 / 1.5)}
            disabled={scale === 1}
            aria-label="Zoom out"
            title="Zoom out (-)"
          >
            <ZoomOut size={19} />
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={scale === 1}
            aria-label="Reset zoom"
            title="Reset zoom (0)"
          >
            {Math.round(scale * 100)}%
          </button>
          <button
            className="zoom-btn"
            type="button"
            onClick={() => zoom(1.5)}
            disabled={scale === 4}
            aria-label="Zoom in"
            title="Zoom in (+)"
          >
            <ZoomIn size={19} />
          </button>
        </div>
      </div>
      <button
        type="button"
        className="lightbox-stage"
        aria-label={scale > 1 ? 'Fit image' : 'Magnify image'}
        aria-pressed={scale > 1}
        {...pan}
      >
        <span style={{ transform: `translate(${x}px,${y}px) scale(${scale})` }}>
          <Photo image={images[index]} key={index} eager />
        </span>
      </button>
      <div className="lightbox-bar">
        <p aria-live="polite">
          <span className="kicker">
            {padded(index + 1)} / {padded(count)}
          </span>{' '}
          {descriptions[images[index]]}
        </p>
        <div className="filmstrip">
          <button className="icon-button" aria-label="Previous image" onClick={() => change(-1)}>
            <ArrowLeft />
          </button>
          <div className="contact-sheet" role="group" aria-label="Choose an image">
            {images.map((image, i) => (
              <button
                key={image}
                aria-label={`Show image ${i + 1}: ${descriptions[image]}`}
                aria-pressed={i === index}
                style={{ backgroundImage: `url(${imageURL(image, true)})` }}
                onClick={() => change(i - index)}
              />
            ))}
          </div>
          <button className="icon-button" aria-label="Next image" onClick={() => change(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </Modal>
  );
}
