import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Mail, MessageCircle, Share2, X } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function ShareModal({ isOpen, onClose, onNotify }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [shareUrl, setShareUrl] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const currentUrl = window.location.href;
    setShareUrl(currentUrl);

    QRCode.toDataURL(currentUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#133C2E',
        light: '#FAF7F2',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shareText =
    `Together with their families, Jibin Philip & Anju Rosmin Jose joyfully invite you to celebrate their Betrothal (Dec 28, 2026 · Kaloor) and Wedding Ceremony (Jan 14, 2027 · Thrickodithanam).\n\nView schedule, venues & invitation: ${shareUrl}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const emailUrl = `mailto:?subject=${encodeURIComponent(
    'Wedding Invitation — Jibin Philip & Anju Rosmin Jose'
  )}&body=${encodeURIComponent(shareText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onNotify('Website link copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify('Could not copy automatically. Please copy the link from the box.');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Jibin & Anju — Wedding Celebration',
          text: 'Join Jibin Philip and Anju Rosmin Jose for their Betrothal (Dec 28, 2026) and Wedding Ceremony (Jan 14, 2027).',
          url: shareUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      await handleCopy();
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'Jibin-Anju-Website-QR.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify('Website QR code downloaded.');
  };

  const supportsNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0D2A20]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-[#FAF7F2] border border-[#DFD6C7] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DFD6C7] bg-[#F2ECE1]/70">
          <div>
            <h2 id="share-modal-title" className="font-serif text-2xl font-medium text-[#133C2E]">
              Share This Celebration
            </h2>
            <p className="text-xs text-[#54605B]">
              Send the ceremony guide and invitation to family and friends
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share options"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#54605B] hover:text-[#133C2E] hover:bg-[#DFD6C7]/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Primary Share Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[44px] text-sm font-semibold bg-[#133C2E] text-[#FAF7F2] rounded-md hover:bg-[#1D5240] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D4B26A]" aria-hidden="true" />
              <span>Share on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] bg-[#F2ECE1] border border-[#DFD6C7] rounded-md hover:border-[#B68D40] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#133C2E]" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
                  <span>Copy Website Link</span>
                </>
              )}
            </button>

            <a
              href={emailUrl}
              className="inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] bg-[#FAF7F2] border border-[#DFD6C7] rounded-md hover:border-[#B68D40] hover:bg-[#F2ECE1]/60 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
              <span>Send via Email</span>
            </a>

            {supportsNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center justify-center gap-2.5 px-4 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] bg-[#FAF7F2] border border-[#DFD6C7] rounded-md hover:border-[#B68D40] hover:bg-[#F2ECE1]/60 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
                <span>Device Share Menu</span>
              </button>
            )}
          </div>

          {/* Direct URL Bar */}
          <div className="pt-4 border-t border-[#DFD6C7]">
            <label htmlFor="share-url-input" className="block text-xs font-medium text-[#54605B] mb-2">
              Direct Website URL
            </label>
            <div className="flex items-center gap-2">
              <input
                id="share-url-input"
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 px-3 py-2 text-xs text-[#1A2420] bg-[#F2ECE1] border border-[#DFD6C7] rounded-md focus:outline-none focus:border-[#B68D40]"
              />
            </div>
          </div>

          {/* QR Code Section */}
          {qrDataUrl && (
            <div className="pt-4 border-t border-[#DFD6C7] flex flex-col sm:flex-row items-center gap-5">
              <div className="p-2 bg-[#FAF7F2] border border-[#DFD6C7] rounded-lg shrink-0">
                <img
                  src={qrDataUrl}
                  alt="Scannable QR code for Jibin & Anju wedding website"
                  className="w-28 h-28"
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="font-serif text-lg font-medium text-[#133C2E]">
                  Scannable QR Code
                </p>
                <p className="mt-1 text-xs text-[#54605B] leading-relaxed">
                  Guests can scan this code from another phone or printed card to open the website
                  instantly.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#133C2E] hover:text-[#B68D40] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download QR Image</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
