import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { Link, useLocation } from 'react-router';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { type Project } from '@/data/projects';
import { imageURL } from '@/data/images';
import { padded } from '@/utils/appearance';
import { Modal } from './Modal';
import { Photo } from './Elements';
import { Wordmark } from './Wordmark';

const chapterLength = 6;
const clock = (time: number) => `${padded(Math.floor(time / 60))}:${padded(Math.floor(time % 60))}`;

export function ShowreelButton({ projects, preview = false }: { projects: Project[]; preview?: boolean }) {
  const [open, setOpen] = useState(false);
  const label = (
    <>
      <span className="play-symbol">
        <Play fill="currentColor" />
      </span>
      <span>Play showreel</span>
      <small>({clock(chapterLength * projects.length)})</small>
    </>
  );
  if (!projects.length) return null;
  if (preview) return <span className="reel-launch">{label}</span>;
  return (
    <>
      <button type="button" className="reel-launch" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {label}
      </button>
      {open && <Showreel projects={projects} close={() => setOpen(false)} />}
    </>
  );
}

// Each chapter is composed from the actual project photographs, not a fixed movie.
function Chapter({ project, index }: { project: Project; index: number }) {
  const [cover, detail = cover, first = cover, second = detail] = project.images;
  return (
    <div
      key={project.slug}
      className="reel-chapter"
      data-side={index % 2 ? 'right' : 'left'}
      data-project={project.slug}
      aria-hidden="true"
    >
      <div className="reel-shot reel-opening">
        <Photo image={detail} eager />
        <div className="reel-type">
          <span>{project.title}</span>
          <small>
            {project.category} &nbsp; / &nbsp; {project.year}
          </small>
        </div>
      </div>
      <div className="reel-shot reel-cover">
        <div className="portrait-cut">
          <Photo image={detail} eager />
        </div>
        <div className="cover-cut">
          <Photo image={cover} eager />
        </div>
        <div className="portrait-cut">
          <Photo image={detail} eager />
        </div>
      </div>
      <div className="reel-shot reel-details">
        <div>
          <Photo image={first} eager />
        </div>
        <div>
          <Photo image={second} eager />
        </div>
      </div>
    </div>
  );
}

function Showreel({ projects, close }: { projects: Project[]; close: () => void }) {
  const { search, pathname } = useLocation();
  const total = projects.length * chapterLength;
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLInputElement>(null);
  const position = useRef(0);
  const touch = useRef({ x: 0, y: 0 });
  const index = Math.min(Math.floor(elapsed / chapterLength), projects.length - 1);
  const project = projects[index];
  const ended = elapsed >= total;
  useEffect(() => {
    film.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    // Warm only the next cut, not the entire Work library.
    const next = projects[index + 1];
    if (!next) return;
    for (const image of next.images.slice(0, 4)) {
      const preload = new Image();
      preload.src = imageURL(image);
    }
  }, [index, projects]);

  // Drive all three cuts from one clock so dragging, pausing and skipping are frame-accurate.
  function draw(time: number) {
    const element = film.current!;
    const chapterTime = time === total ? chapterLength : time % chapterLength;
    element.style.setProperty('--cut-time', `${-chapterTime}s`);
    element.style.setProperty('--played', `${(time / total) * 100}%`);
    element.dataset.shot = chapterTime < 2 ? 'opening' : chapterTime < 4 ? 'cover' : 'details';
    progress.current!.value = String(time);
    if (Math.floor(position.current) !== Math.floor(time)) setElapsed(Math.floor(time));
    position.current = time;
  }

  function seek(time: number) {
    const to = Math.max(0, Math.min(total, time));
    draw(to);
    const track = audio.current;
    if (track?.readyState && Number.isFinite(track.duration) && track.duration > 0)
      track.currentTime = to % track.duration;
    if (to === total) setPlaying(false);
  }

  function toggle() {
    if (ended) seek(0);
    setPlaying(!playing);
  }

  function chapter(direction: number) {
    seek(((index + projects.length + direction) % projects.length) * chapterLength);
  }

  function swipe(event: TouchEvent) {
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.current.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(point.clientY - touch.current.y)) {
      chapter(dx < 0 ? 1 : -1);
    }
  }

  function keyControls(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const rangeFocused = event.target === progress.current;
    if (event.key === ' ' || event.key.toLowerCase() === 'k') {
      if (event.key === ' ' && (event.target as Element).closest('button,a')) return;
      event.preventDefault();
      toggle();
    } else if (!rangeFocused && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      chapter(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous = performance.now();
    function animate(now: number) {
      const next = Math.min(total, position.current + Math.max(0, now - previous) / 1000);
      previous = now;
      draw(next);
      if (next >= total) setPlaying(false);
      else frame = requestAnimationFrame(animate);
    }
    function onVisibilityChange() {
      if (document.hidden) setPlaying(false);
    }
    frame = requestAnimationFrame(animate);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [playing, total]);

  useEffect(() => {
    const track = audio.current!;
    if (!playing || !sound) return;
    let ignore = false;
    const alignTrack = () => {
      if (Number.isFinite(track.duration) && track.duration > 0)
        track.currentTime = position.current % track.duration;
    };
    if (track.readyState) alignTrack();
    else track.addEventListener('loadedmetadata', alignTrack, { once: true });
    const play = () =>
      track.play().catch(() => {
        if (!ignore) {
          setSound(false);
          setAudioError(true);
        }
      });
    // WebKit can discard manual seeks when the media element has the loop attribute.
    const repeat = () => {
      if (total - position.current < 0.25) return;
      track.currentTime = 0;
      void play();
    };
    track.addEventListener('ended', repeat);
    void play();
    return () => {
      ignore = true;
      track.removeEventListener('loadedmetadata', alignTrack);
      track.removeEventListener('ended', repeat);
      track.pause();
    };
  }, [playing, sound, total]);

  const playLabel = ended ? 'Replay showreel' : playing ? 'Pause showreel' : 'Resume showreel';
  const PlayIcon = ended ? RotateCcw : playing ? Pause : Play;

  return (
    <Modal label="Project showreel" onClose={close} className="reel-modal">
      <div className="reel-film" ref={film} onKeyDown={keyControls} tabIndex={-1}>
        <div className="reel-header">
          <Wordmark />
          <span>Showreel</span>
          <button
            type="button"
            aria-pressed={sound}
            aria-label="Soundtrack"
            title={sound ? 'Mute soundtrack' : 'Enable soundtrack'}
            onClick={() => {
              setAudioError(false);
              setSound(!sound);
            }}
          >
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
            <span>{audioError ? 'Sound unavailable' : sound ? 'Sound on' : 'Sound off'}</span>
          </button>
          <audio src="/studio-track.mp3" ref={audio} preload="none" />
        </div>
        <div
          className="reel-stage"
          onClick={toggle}
          onTouchStart={(event) => {
            touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          }}
          onTouchEnd={swipe}
        >
          <Chapter project={project} index={index} />
          {ended && (
            <div className="reel-outro">
              <RotateCcw size={32} />
              <span>Replay</span>
            </div>
          )}
        </div>
        <div className="reel-controls">
          <div className="transport">
            <button
              type="button"
              onClick={() => chapter(-1)}
              aria-label="Previous chapter"
              title="Previous chapter (Left arrow)"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="reel-play"
              aria-label={playLabel}
              onClick={toggle}
              title={`${playLabel} (K)`}
            >
              <PlayIcon fill={ended ? 'none' : 'currentColor'} />
            </button>
            <button
              type="button"
              onClick={() => chapter(1)}
              aria-label="Next chapter"
              title="Next chapter (Right arrow)"
            >
              <ChevronRight />
            </button>
          </div>
          <span className="reel-clock">
            {clock(elapsed)} <span>/ {clock(total)}</span>
          </span>
          <div className="reel-scrub">
            <div className="reel-ticks">
              {projects.map((p) => (
                <span key={p.slug} />
              ))}
            </div>
            <input
              ref={progress}
              type="range"
              min={0}
              max={total}
              step={0.1}
              defaultValue={0}
              aria-label="Showreel position"
              aria-valuetext={`${clock(elapsed)} of ${clock(total)}`}
              onChange={(e) => seek(e.target.valueAsNumber)}
            />
          </div>
          <div className="reel-destination" aria-live="polite">
            <span>
              {padded(index + 1)} / {padded(projects.length)}
            </span>
            <Link
              to={`/work/${project.slug}`}
              state={{ workQuery: pathname === '/work' ? search : '' }}
              aria-label={`Open ${project.title} case study`}
            >
              {project.title} <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
