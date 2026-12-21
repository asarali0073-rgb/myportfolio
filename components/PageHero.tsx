import { PageScene } from './Scenes';
import type { PageVariant } from './PageCanvas';

type Props = {
  title: string;
  text: string;
  variant?: PageVariant;
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

export default function PageHero({ title, text, variant, aside, children }: Props) {
  return (
    <header className="page-hero">
      {variant && <PageScene variant={variant} />}
      <div className="wrap">
        <div className="page-title">
          <h1>{title}<span>.</span></h1>
          <p className="lead">{text}</p>
          {children}
        </div>
        {aside && <div className="page-aside">{aside}</div>}
      </div>
    </header>
  );
}
