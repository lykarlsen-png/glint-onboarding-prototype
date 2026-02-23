import { useState } from 'react';
import { X, MapPin, Upload, Map, ArrowLeft, ChevronRight } from 'lucide-react';
import styles from './OnboardingPopup.module.css';

const paths = [
  {
    id: 'search',
    icon: MapPin,
    title: 'Search location / parcel',
    description: 'Find a specific location or parcel and explore relevant map layers.',
    color: 'blue',
    steps: [
      { number: 1, label: 'Search for location', detail: 'Type an address, parcel ID, or coordinates into the search bar.' },
      { number: 2, label: 'See relevant layers', detail: 'The map will highlight the parcel and surface layers linked to that area.' },
    ],
  },
  {
    id: 'import',
    icon: Upload,
    title: 'Import project',
    description: 'Upload an existing project file and run analysis or create a new one.',
    color: 'green',
    steps: [
      { number: 1, label: 'Upload project file', detail: 'Drag & drop or browse for a supported project file format.' },
      { number: 2, label: 'Run area insights', detail: 'Trigger automated insights for the imported area.' },
      { number: 2, label: 'Click create analysis', detail: 'Or start fresh by opening the Create Analysis panel.', isAlternative: true },
    ],
  },
  {
    id: 'explore',
    icon: Map,
    title: 'Explore map',
    description: 'Browse the map freely, open existing projects, or dig into the sidebar.',
    color: 'purple',
    steps: [
      { number: 1, label: 'Browse map', detail: 'Pan and zoom to explore any area of interest.' },
      { number: 2, label: 'Open projects', detail: 'Access your saved projects from the projects panel.' },
      { number: 3, label: 'Explore sidebar', detail: 'Discover tools and layer controls in the sidebar.', isAlternative: false },
      { number: 3, label: 'See relevant layers', detail: 'Or let the map surface contextually relevant layers as you navigate.', isAlternative: true },
    ],
  },
];

export default function OnboardingPopup({ onClose }) {
  const [selectedPath, setSelectedPath] = useState(null);

  const handleStart = () => {
    console.log('Onboarding path selected:', selectedPath.id);
    onClose();
  };

  const currentPath = paths.find((p) => p.id === selectedPath?.id) ?? null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Welcome to Glint</h2>
            <p className={styles.subtitle}>
              {currentPath ? 'Here\'s what you\'ll do next' : 'How would you like to get started?'}
            </p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {!currentPath ? (
            /* --- Card selection view --- */
            <div className={styles.cardGrid}>
              {paths.map((path) => {
                const Icon = path.icon;
                return (
                  <button
                    key={path.id}
                    className={`${styles.card} ${styles[`card--${path.color}`]}`}
                    onClick={() => setSelectedPath(path)}
                  >
                    <div className={`${styles.cardIcon} ${styles[`cardIcon--${path.color}`]}`}>
                      <Icon size={22} />
                    </div>
                    <div className={styles.cardText}>
                      <span className={styles.cardTitle}>{path.title}</span>
                      <span className={styles.cardDesc}>{path.description}</span>
                    </div>
                    <ChevronRight size={16} className={styles.cardArrow} />
                  </button>
                );
              })}
            </div>
          ) : (
            /* --- Step detail view --- */
            <div className={styles.detailView}>
              <div className={`${styles.detailHeader} ${styles[`detailHeader--${currentPath.color}`]}`}>
                {(() => { const Icon = currentPath.icon; return <Icon size={20} />; })()}
                <span>{currentPath.title}</span>
              </div>
              <ol className={styles.stepList}>
                {currentPath.steps.map((step, i) => (
                  <li key={i} className={`${styles.step} ${step.isAlternative ? styles.stepAlternative : ''}`}>
                    {step.isAlternative ? (
                      <span className={styles.orBadge}>or</span>
                    ) : (
                      <span className={`${styles.stepNumber} ${styles[`stepNumber--${currentPath.color}`]}`}>
                        {step.number}
                      </span>
                    )}
                    <div className={styles.stepContent}>
                      <span className={styles.stepLabel}>{step.label}</span>
                      <span className={styles.stepDetail}>{step.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          {currentPath ? (
            <>
              <button className={styles.backBtn} onClick={() => setSelectedPath(null)}>
                <ArrowLeft size={14} />
                Back
              </button>
              <button
                className={`${styles.startBtn} ${styles[`startBtn--${currentPath.color}`]}`}
                onClick={handleStart}
              >
                Start now
              </button>
            </>
          ) : (
            <button className={styles.skipBtn} onClick={onClose}>
              Skip for now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
