import { useState } from 'react';
import { BadgeCheck, Eye } from 'lucide-react';
import Reveal from '../common/Reveal';
import Modal from '../ui/Modal';
import { getAssetUrl } from '../../utils/assetUrl';

const LOCAL_CERTIFICATE_IMAGES = [
  { match: /solid|repository|dependency injection/i, src: '/certificates/solid.jpg' },
  { match: /linq|orm|ef core/i, src: '/certificates/linq.jpg' },
  { match: /c#|csharp|advanced design/i, src: '/certificates/csharp.jpg' },
];

function resolveCertificateImage(cert) {
  const fromApi = getAssetUrl(cert?.imageUrl);
  if (fromApi) return fromApi;

  const title = cert?.title || '';
  const matched = LOCAL_CERTIFICATE_IMAGES.find((entry) => entry.match.test(title));
  return matched ? matched.src : '';
}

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
            const image = resolveCertificateImage(cert);
            return (
              <Reveal key={cert.id} delay={(index % 3) * 0.06} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelected({ ...cert, resolvedImage: image })}
                  aria-label={`View certificate: ${cert.title}`}
                  className="group flex h-full w-full cursor-pointer flex-col border border-white/10 bg-white/[0.025] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38B6FF]/60 hover:bg-white/[0.045] hover:shadow-[0_12px_30px_-14px_rgba(56,182,255,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38B6FF]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#38B6FF]/30 bg-[#38B6FF]/10 text-[#38B6FF] transition-colors group-hover:border-[#38B6FF]/60 group-hover:bg-[#38B6FF]/20">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-heading text-base font-bold leading-snug text-white transition-colors group-hover:text-[#38B6FF]">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#B8C0CC]">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-5 font-mono text-xs text-[#B8C0CC]">
                    <span>{formatDate(cert.issueDate)}</span>
                    <span className="inline-flex items-center gap-1.5 uppercase tracking-widest text-[#38B6FF] transition-transform duration-200 group-hover:translate-x-0.5">
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </span>
                  </div>
                </button>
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
        {selected?.resolvedImage ? (
          <div className="flex items-center justify-center bg-[#07090D] p-2 sm:p-3">
            <img
              src={selected.resolvedImage}
              alt={selected.title}
              className="mx-auto max-h-[75vh] w-auto max-w-full object-contain shadow-lg"
            />
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-[#B8C0CC]">
            Certificate preview image is not available.
          </p>
        )}
      </Modal>
    </div>
  );
}
