import { Link } from 'react-router-dom';
import { editionLabels, eventPath, formatEventDate, getProgrammeGraphic } from '../../data/events.js';
import PhotoFrame from '../shared/PhotoFrame.jsx';
import './EventCard.css';

const cardImageSizes = '(min-width: 1376px) 400px, (min-width: 992px) 30vw, (min-width: 672px) 46vw, 90vw';

export default function EventCard({ programme, edition, heading = 'h3', index }) {
  const Heading = heading;
  const photo = edition?.photo ?? programme.photo;
  const title = edition?.title ?? programme.title;
  const context = edition?.venue || edition?.format || programme.format;
  const linkText = edition ? 'View event' : 'Explore programme';
  const graphicMeta = getProgrammeGraphic(programme, index, context);

  return (
    <article className="programme-card">
      {photo?.src ? (
        <div className="programme-card__media">
          <PhotoFrame
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={cardImageSizes}
            alt={photo.alt}
            placeholder={photo.placeholder ?? programme.photo?.placeholder}
            ratio="16 / 10"
          />
        </div>
      ) : (
        <div className="programme-card__graphic" aria-hidden="true">
          <span className="programme-card__kicker">{graphicMeta.kicker}</span>
          <span className="programme-card__tag">{graphicMeta.tag}</span>
        </div>
      )}
      <div className="programme-card__body">
        {edition && (
          <p className="programme-card__meta">
            <time dateTime={edition.startsAt}>{formatEventDate(edition.startsAt)}</time>
            <span>{editionLabels[edition.status]}</span>
          </p>
        )}
        <Heading className="programme-card__title">{title}</Heading>
        {context && <p className="programme-card__meta">{context}</p>}
        <p className="programme-card__description">{edition?.description ?? programme.description}</p>
        <Link className="text-link programme-card__link" to={eventPath(programme, edition)} aria-label={`${linkText}: ${title}`}>
          {linkText} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
