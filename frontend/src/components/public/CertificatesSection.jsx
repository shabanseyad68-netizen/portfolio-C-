import { useState } from 'react';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import Reveal from '../common/Reveal';
import Modal from '../ui/Modal';
import { getAssetUrl } from '../../utils/assetUrl';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

export default function CertificatesGrid({ certificates }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-heading text-xl font-bold uppercase tracking-tight text-white">
          Certificates &amp; Credentials
        </h3>
        {certificates.length > 0 && (
          <span className="font-mono text-xs uppercase tracking-widest text-[#38B6FF]">
            {certificates.length} Verified
          </span>
        )}
      </div>

      {certificates.length ? (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => {
            const image = getAssetUrl(cert.imageUrl);
            return (
              <Reveal
                key={cert.id}
                delay={(index % 3) * 0.06}
                className="flex h-full flex-col border border-white/10 bg-white/[0.025] transition-colors hover:border-[#38B6FF]/50"
              >
                {image ? (
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    aria-label={`Preview ${cert.title}`}
                    className="block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0D1117]"
                  >
                    <img
                      src={image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </button>
                ) : null}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-3.5">
                    {!image && (
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#38B6FF]/30 bg-[#38B6FF]/10 text-[#38B6FF]">
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-heading text-base font-bold leading-snug text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#B8C0CC]">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4 font-mono text-xs text-[#B8C0CC]">
                    <span>{formatDate(cert.issueDate)}</span>
                    {cert.credentialUrl?.trim() && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 uppercase tracking-widest text-[#38B6FF] hover:underline"
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 text-sm text-[#B8C0CC]">
          Certificates will appear here once added from the dashboard.
        </p>
      )}

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        description={selected?.issuer}
        size="xl"
      >
        {selected?.imageUrl && (
          <img
            src={getAssetUrl(selected.imageUrl)}
            alt={selected.title}
            className="mx-auto max-h-[70vh] w-auto"
          />
        )}
      </Modal>
    </div>
  );
}
