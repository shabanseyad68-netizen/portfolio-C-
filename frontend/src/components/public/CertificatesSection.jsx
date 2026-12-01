import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import Modal from '../ui/Modal';
import { getAssetUrl } from '../../utils/assetUrl';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

export default function CertificatesSection({ certificates }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionHeading eyebrow="Certificates" title="Learning & credentials" />

      {certificates.length ? (
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => {
            const image = getAssetUrl(cert.imageUrl);
            return (
              <Reveal key={cert.id} delay={(index % 3) * 0.06}>
                {image ? (
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    aria-label={`Preview ${cert.title}`}
                    className="block aspect-[4/3] w-full overflow-hidden border border-border bg-surface"
                  >
                    <img src={image} alt={cert.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center border border-border bg-surface">
                    <BadgeCheck className="h-10 w-10 text-border" />
                  </div>
                )}

                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                <div className="mt-3 flex items-center justify-between font-mono text-xs text-muted">
                  <span>{formatDate(cert.issueDate)}</span>
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      Verify
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-muted">Certificates will appear here once added from the dashboard.</p>
      )}

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title} description={selected?.issuer} size="xl">
        {selected?.imageUrl && (
          <img src={getAssetUrl(selected.imageUrl)} alt={selected.title} className="mx-auto max-h-[70vh] w-auto" />
        )}
      </Modal>
    </section>
  );
}
