import { CEREMONIES, WEDDING_DETAILS } from '../data/weddingData';

export async function downloadOriginalInvitation(
  imageUrl: string,
  filename = 'Jibin-Anju-Wedding-Invitation.jpeg'
): Promise<void> {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch invitation image');
    }
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(objectUrl);
  } catch {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export function downloadKeepsakeSchedulePng(): void {
  const width = 1200;
  const height = 1400;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Ivory background
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, width, height);

  // Emerald outer border & antique gold inner frame
  ctx.strokeStyle = '#133C2E';
  ctx.lineWidth = 18;
  ctx.strokeRect(32, 32, width - 64, height - 64);

  ctx.strokeStyle = '#B68D40';
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.textAlign = 'center';

  // Scripture header
  ctx.fillStyle = '#B68D40';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText(`"${WEDDING_DETAILS.scriptures.wedding.quote}"`, width / 2, 150);
  ctx.font = '600 18px sans-serif';
  ctx.fillStyle = '#54605B';
  ctx.fillText(WEDDING_DETAILS.scriptures.wedding.reference.toUpperCase(), width / 2, 188);

  // Divider
  ctx.strokeStyle = '#DFD6C7';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(320, 224);
  ctx.lineTo(width - 320, 224);
  ctx.stroke();

  // Intro
  ctx.fillStyle = '#54605B';
  ctx.font = '500 20px sans-serif';
  ctx.fillText('TOGETHER WITH THEIR FAMILIES', width / 2, 278);

  // Names
  ctx.fillStyle = '#133C2E';
  ctx.font = '600 72px Georgia, serif';
  ctx.fillText(WEDDING_DETAILS.groom.name, width / 2, 368);

  ctx.fillStyle = '#54605B';
  ctx.font = '22px sans-serif';
  ctx.fillText(`${WEDDING_DETAILS.groom.parentage}, ${WEDDING_DETAILS.groom.houseAndPlace}`, width / 2, 408);

  ctx.fillStyle = '#B68D40';
  ctx.font = 'italic 46px Georgia, serif';
  ctx.fillText('&', width / 2, 472);

  ctx.fillStyle = '#133C2E';
  ctx.font = '600 72px Georgia, serif';
  ctx.fillText(WEDDING_DETAILS.bride.name, width / 2, 548);

  ctx.fillStyle = '#54605B';
  ctx.font = '22px sans-serif';
  ctx.fillText(`${WEDDING_DETAILS.bride.parentage}`, width / 2, 588);
  ctx.fillText(WEDDING_DETAILS.bride.houseAndPlace, width / 2, 620);

  // Emerald banner
  ctx.fillStyle = '#133C2E';
  ctx.fillRect(100, 672, width - 200, 74);
  ctx.fillStyle = '#FAF7F2';
  ctx.font = '500 22px sans-serif';
  ctx.fillText('SOLICIT YOUR PRAYERS & ESTEEMED PRESENCE', width / 2, 717);

  // Ceremony blocks (Betrothal & Wedding)
  let y = 800;
  for (const ceremony of CEREMONIES) {
    ctx.fillStyle = '#F2ECE1';
    ctx.fillRect(100, y, width - 200, 200);
    ctx.strokeStyle = '#DFD6C7';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(100, y, width - 200, 200);

    ctx.fillStyle = '#B68D40';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(`${ceremony.dayOfWeek.toUpperCase()} · ${ceremony.displayDate.toUpperCase()} · ${ceremony.displayTime.toUpperCase()}`, width / 2, y + 48);

    ctx.fillStyle = '#133C2E';
    ctx.font = '600 38px Georgia, serif';
    ctx.fillText(ceremony.title, width / 2, y + 98);

    ctx.fillStyle = '#1A2420';
    ctx.font = '500 23px sans-serif';
    ctx.fillText(`${ceremony.venueName}, ${ceremony.venueLocality}`, width / 2, y + 140);

    ctx.fillStyle = '#54605B';
    ctx.font = '19px sans-serif';
    ctx.fillText(ceremony.receptionNote, width / 2, y + 174);

    y += 230;
  }

  // Footer blessing
  ctx.fillStyle = '#54605B';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText(`"${WEDDING_DETAILS.scriptures.betrothal.quote}" (${WEDDING_DETAILS.scriptures.betrothal.reference})`, width / 2, 1300);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'Jibin-Anju-Celebration-Summary.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
