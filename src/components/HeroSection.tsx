import { ArrowDown, ArrowDownRight, ArrowUpRight, Globe } from 'lucide-react';
import { Link } from 'react-router';
import { posterLines, type Profile, type Theme } from '@/data/profile';
import { usePortfolio } from '@/context/PortfolioContext';
import { selectedProjects } from '@/data/projects';
import Signature from '@/assets/Signature';
import { descriptions, imageURL } from '@/data/images';
import { palette } from '@/utils/appearance';
import { Asterisk, TextLink } from './Elements';
import { ShowreelButton } from './Showreel';
import { PortraitImage } from './PortraitImage';

function accentedPeriod(line: string) {
  if (!line.endsWith('.')) return line;
  return (
    <>
      {line.slice(0, -1)}
      <span className="accent">.</span>
    </>
  );
}

function HeroTitle({ headline, preview, custom }: { headline: string; preview: boolean; custom: boolean }) {
  const Tag = preview ? 'div' : 'h1';
  return (
    <Tag className={`hero-title ${custom ? 'custom-title' : ''}`} aria-label={preview ? undefined : headline}>
      {custom
        ? accentedPeriod(headline)
        : posterLines.map((line, i) => (
            <span key={line} className="title-line">
              <span>
                {accentedPeriod(line)} {i === 1 && <Asterisk />}
              </span>
            </span>
          ))}
    </Tag>
  );
}

type HeroProps = { profile: Profile; theme: Theme; preview?: boolean; mobilePreview?: boolean };

function Portrait({ profile, theme, preview }: HeroProps) {
  const heroImage = theme === 'dark' ? 'portrait-dark' : 'portrait';
  return (
    <div className={`hero-art ${profile.portrait ? 'personal-art' : ''}`}>
      {profile.portrait ? (
        <span className="personal-frame">
          <PortraitImage
            art={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            monochrome={profile.monochrome}
          />
        </span>
      ) : (
        <img
          src={imageURL(heroImage)}
          alt={descriptions[heroImage]}
          width={1254}
          height={1254}
          fetchPriority="high"
          srcSet={`/images/${heroImage}-small.webp 720w, ${imageURL(heroImage)} 1254w`}
          sizes={preview ? '40vw' : '(max-width: 700px) 76vw, 55vw'}
        />
      )}
      {profile.orbit && <span className="orbit" aria-hidden="true" />}
      {!profile.portrait && <Signature name={profile.name} />}
    </div>
  );
}

export default function HeroSection({ profile, theme, preview = false, mobilePreview = false }: HeroProps) {
  const { featured } = usePortfolio();
  const custom = profile.headline.trim() !== posterLines.join(' ');
  const scrollLabel = (
    <>
      <ArrowDown size={18} />
      <span>
        Scroll<span className="cue-rest"> to explore</span>
      </span>
    </>
  );
  return (
    <div
      className={`hero-plane ${preview ? 'preview-plane' : ''} ${mobilePreview ? 'preview-phone' : ''}`}
      data-theme={theme}
      style={palette(profile.accent, theme)}
    >
      <div className={`hero-inner ${custom ? 'custom-cover' : ''}`}>
        <Portrait profile={profile} theme={theme} preview={preview} />
        <div className="hero-content">
          <div className="hero-byline">
            <strong>{profile.name}</strong>
            {custom ? <Asterisk /> : <i aria-hidden="true" />}
            {profile.title}
          </div>
          <HeroTitle headline={profile.headline} preview={preview} custom={custom} />
          <p className="hero-description">{profile.bio}</p>
          <div className="hero-actions">
            {preview ? (
              <>
                <span className="action">
                  View My Work <ArrowDownRight />
                </span>
                <span className="text-link">
                  Let&apos;s Collaborate <ArrowUpRight />
                </span>
              </>
            ) : (
              <>
                <Link className="action" to="/work">
                  View My Work <ArrowDownRight />
                </Link>
                <TextLink to="/contact">Let&apos;s Collaborate</TextLink>
              </>
            )}
          </div>
        </div>
        <div className="hero-foot">
          {preview ? (
            <span className="scroll-cue">{scrollLabel}</span>
          ) : (
            <a className="scroll-cue" href={`/${location.search}#selected`} aria-label="Scroll to explore">
              {scrollLabel}
            </a>
          )}
          <span className="location">
            <Globe size={17} />
            {profile.location}
          </span>
          <ShowreelButton projects={selectedProjects(featured)} preview={preview} />
        </div>
      </div>
    </div>
  );
}
