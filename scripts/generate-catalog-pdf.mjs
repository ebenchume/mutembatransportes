import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { jsPDF } from 'jspdf';

const ROOT = process.cwd();
const FLEET_DIR = path.join(ROOT, 'public', 'fleet');
const TMP_DIR = '/tmp/mtsl_pdf_imgs';
const OUT_PDF = path.join(ROOT, 'public', 'catalogo-mtsl.pdf');

fs.rmSync(TMP_DIR, { recursive: true, force: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

// Brand colors (RGB)
const C = {
  navy: [15, 45, 89],       // #0F2D59
  navyDark: [10, 30, 61],   // #0A1E3D
  blue: [27, 75, 138],      // #1B4B8A
  teal: [11, 122, 133],     // #0B7A85
  tealLight: [224, 244, 246],
  red: [200, 30, 43],       // #C81E2B
  slate900: [15, 23, 42],
  slate700: [51, 65, 85],
  slate500: [100, 116, 139],
  slate200: [226, 232, 240],
  slate50: [248, 250, 252],
  white: [255, 255, 255],
};

// Crop & optimize an image into an exact aspect-matched JPEG for clean PDF layout (zero stretching!)
function prepPhoto(fileName, targetW, targetH, gravity = 'Center') {
  const src = path.join(FLEET_DIR, fileName);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source photo: ${src}`);
  }
  const safeName = `${path.basename(fileName, '.jpg')}_${targetW}x${targetH}_${gravity}.jpg`;
  const dst = path.join(TMP_DIR, safeName);
  if (!fs.existsSync(dst)) {
    execFileSync('convert', [
      src,
      '-auto-orient',
      '-colorspace', 'sRGB',
      '-resize', `${targetW}x${targetH}^`,
      '-gravity', gravity,
      '-extent', `${targetW}x${targetH}`,
      '-strip',
      '-sampling-factor', '4:2:0',
      '-interlace', 'None',
      '-quality', '78',
      dst,
    ]);
  }
  return `data:image/jpeg;base64,${fs.readFileSync(dst).toString('base64')}`;
}

function getLogoJpegDataUrl(filename) {
  const src = path.join(ROOT, 'public', filename);
  const dst = path.join(TMP_DIR, `${path.basename(filename, '.png')}_white.jpg`);
  execFileSync('convert', [
    src,
    '-background', 'white',
    '-alpha', 'remove',
    '-alpha', 'off',
    '-resize', '900x',
    '-colorspace', 'sRGB',
    '-strip',
    '-sampling-factor', '4:2:0',
    '-interlace', 'None',
    '-quality', '94',
    dst,
  ]);
  return `data:image/jpeg;base64,${fs.readFileSync(dst).toString('base64')}`;
}

const logoLight = getLogoJpegDataUrl('logo-mtsl.png');
const logoInfo = execFileSync('identify', ['-format', '%w %h', path.join(ROOT, 'public', 'logo-mtsl.png')])
  .toString()
  .trim()
  .split(' ')
  .map(Number);
const LOGO_RATIO = logoInfo[0] / logoInfo[1];

const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

// Embed DejaVuSans TTF so Portuguese diacritics & Ghostscript/mobile viewers render flawlessly
const FONT_NAME = 'DejaVuSans';
const fontRegularB64 = fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf').toString('base64');
const fontBoldB64 = fs.readFileSync('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf').toString('base64');
doc.addFileToVFS('DejaVuSans.ttf', fontRegularB64);
doc.addFont('DejaVuSans.ttf', FONT_NAME, 'normal');
doc.addFileToVFS('DejaVuSans-Bold.ttf', fontBoldB64);
doc.addFont('DejaVuSans-Bold.ttf', FONT_NAME, 'bold');
doc.setFont(FONT_NAME, 'normal');

const PW = 210;
const PH = 297;
const M = 14; // page margin
const CW = PW - M * 2;
const TOTAL_PAGES = 10;

// Helpers
function setFill(rgb) { doc.setFillColor(rgb[0], rgb[1], rgb[2]); }
function setDraw(rgb) { doc.setDrawColor(rgb[0], rgb[1], rgb[2]); }
function setText(rgb) { doc.setTextColor(rgb[0], rgb[1], rgb[2]); }

function drawHeader(sectionKicker, title, pageNum) {
  // Subtle top brand bar
  setFill(C.navy);
  doc.rect(0, 0, PW, 3.2, 'F');
  setFill(C.red);
  doc.rect(0, 3.2, 52, 0.9, 'F');
  setFill(C.teal);
  doc.rect(52, 3.2, PW - 52, 0.9, 'F');

  // Small logo on right
  const lh = 10;
  const lw = lh * LOGO_RATIO;
  doc.addImage(logoLight, 'JPEG', PW - M - lw, 9, lw, lh, undefined, 'FAST');

  // Kicker + title
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(8);
  setText(C.teal);
  doc.text(sectionKicker.toUpperCase(), M, 12.5);

  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(17);
  setText(C.navy);
  doc.text(title, M, 19.5);

  setDraw(C.slate200);
  doc.setLineWidth(0.3);
  doc.line(M, 23, PW - M, 23);

  // Footer
  setDraw(C.slate200);
  doc.setLineWidth(0.25);
  doc.line(M, PH - 13, PW - M, PH - 13);

  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(7.5);
  setText(C.slate500);
  doc.text('MTSL – Mutemba Transportes e Serviços, Lda.  |  Maputo, Moçambique  |  +258 84 66 89 525', M, PH - 8.5);
  doc.setFont(FONT_NAME, 'bold');
  setText(C.navy);
  doc.text(`${pageNum} / ${TOTAL_PAGES}`, PW - M, PH - 8.5, { align: 'right' });
}

function drawCardGrid(items, startY, cols, rows, cardGap = 5) {
  const availH = PH - 18 - startY;
  const cardW = (CW - cardGap * (cols - 1)) / cols;
  const cardH = (availH - cardGap * (rows - 1)) / rows;
  const captionH = rows >= 4 ? 13 : 16;
  const imgH = cardH - captionH;

  // Target pixels proportional to mm size (~11 px/mm -> sharp print & compact PDF)
  const pxW = Math.round(cardW * 9.5);
  const pxH = Math.round(imgH * 9.5);

  items.slice(0, cols * rows).forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = M + col * (cardW + cardGap);
    const y = startY + row * (cardH + cardGap);

    // Card frame
    setFill(C.white);
    setDraw(C.slate200);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, cardW, cardH, 2, 2, 'FD');

    // Image
    const imgData = prepPhoto(item.file, pxW, pxH, item.gravity || 'Center');
    doc.addImage(imgData, 'JPEG', x + 0.6, y + 0.6, cardW - 1.2, imgH - 0.6, undefined, 'FAST');

    // Thin accent stripe below image
    setFill(item.accent || C.teal);
    doc.rect(x + 0.6, y + imgH, cardW - 1.2, 0.8, 'F');

    // Caption text
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(rows >= 4 ? 6.8 : 7.5);
    setText(C.teal);
    doc.text(item.tag.toUpperCase(), x + 3, y + imgH + (rows >= 4 ? 4.8 : 5.6));

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(rows >= 4 ? 8.3 : 9.4);
    setText(C.navy);
    doc.text(item.title, x + 3, y + imgH + (rows >= 4 ? 9.2 : 10.6), { maxWidth: cardW - 6 });

    if (rows < 4 && item.sub) {
      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(7.4);
      setText(C.slate500);
      doc.text(item.sub, x + 3, y + imgH + 14.3, { maxWidth: cardW - 6 });
    }
  });
}

// =========================================================================
// PAGE 1 — CAPA CORPORATIVA
// =========================================================================
setFill(C.navyDark);
doc.rect(0, 0, PW, 140, 'F');

// Diagonal-feel accent strip
setFill(C.red);
doc.rect(0, 140, 62, 3, 'F');
setFill(C.teal);
doc.rect(62, 140, PW - 62, 3, 'F');

// White logo container
setFill(C.white);
doc.roundedRect(M, 18, 76, 26, 2.5, 2.5, 'F');
const coverLh = 17.5;
const coverLw = Math.min(66, coverLh * LOGO_RATIO);
doc.addImage(logoLight, 'JPEG', M + (76 - coverLw) / 2, 18 + (26 - coverLh) / 2, coverLw, coverLh, undefined, 'FAST');

// Edition label right
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(8.5);
setText([102, 220, 232]);
doc.text('CATÁLOGO COMERCIAL · 2026', PW - M, 28, { align: 'right' });
doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(8);
setText([203, 213, 225]);
doc.text('Maputo, Moçambique', PW - M, 34, { align: 'right' });

// Main Cover Title
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(30);
setText(C.white);
const coverLines = doc.splitTextToSize('Transporte de pessoas e bens em Moçambique e além-fronteiras', CW);
doc.text(coverLines, M, 68);

doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(12.5);
setText([226, 232, 240]);
doc.text('Aluguer de Viaturas · Frota Pesada · Maquinaria · Limpeza e Manutenção', M, 108);

setFill(C.red);
doc.rect(M, 115, 28, 1.4, 'F');

doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(11);
setText([248, 250, 252]);
doc.text('“A satisfação dos nossos clientes é a nossa prioridade”', M, 125);

// Cover showcase photo (full width crisp Coaster fleet!)
const coverHero = prepPhoto('coaster-frota.jpg', 1200, 680, 'Center');
doc.addImage(coverHero, 'JPEG', M, 152, CW, 103, undefined, 'FAST');
setDraw(C.slate200);
doc.setLineWidth(0.4);
doc.rect(M, 152, CW, 103, 'S');

// Bottom caption strip inside cover
setFill(C.slate50);
doc.rect(M, 255, CW, 12, 'F');
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(8.2);
setText(C.navy);
doc.text('Frota real de transporte de passageiros, viaturas executivas, camiões e maquinaria pesada', M + 4, 262.4);

// Footer navy strip
setFill(C.navy);
doc.rect(0, 275, PW, 22, 'F');
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(8.8);
setText(C.white);
doc.text('MTSL – Mutemba Transportes e Serviços, Lda.', M, 284);
doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(8);
setText([203, 213, 225]);
doc.text('Av. Ho Chi Min, n.º 106, Bairro do Alto-Maé, Maputo  ·  +258 84 66 89 525  ·  +258 86 80 20 273  ·  mtslservicos41@gmail.com', M, 290);

// =========================================================================
// PAGE 2 — SOBRE NÓS, VALORES & COMPROMISSO
// =========================================================================
doc.addPage();
drawHeader('Perfil Institucional', 'Sobre a MTSL, Valores e Compromisso', 2);

const aboutPhoto = prepPhoto('pickup-hilux-legend.jpg', 1050, 620, 'Center');
doc.addImage(aboutPhoto, 'JPEG', M, 30, CW, 78, undefined, 'FAST');
setDraw(C.slate200);
doc.rect(M, 30, CW, 78, 'S');

doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(13.5);
setText(C.navy);
doc.text('Mobilidade, logística e serviços gerais com sede em Maputo', M, 120);

doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(9.8);
setText(C.slate700);
const p1 = doc.splitTextToSize(
  'A MTSL – Mutemba Transportes e Serviços, Lda. dedica-se ao aluguer de diversos tipos de meios de transporte e ao transporte de bens e pessoas, em todo o território nacional e internacional.',
  CW
);
doc.text(p1, M, 128);
const p2 = doc.splitTextToSize(
  'Presta também serviços de limpeza, manutenção de edifícios, fumigação, desratização e desinfecção, assegurando soluções completas para empresas, instituições e particulares a partir da sua sede no Bairro do Alto-Maé, em Maputo.',
  CW
);
doc.text(p2, M, 141);

// 5 Values section
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(8.5);
setText(C.teal);
doc.text('OS NOSSOS VALORES', M, 162);

const values = [
  ['01', 'Dedicação', 'Acompanhamento atento de cada pedido, desde o planeamento do percurso até à conclusão do serviço.'],
  ['02', 'Zelo', 'Cuidado rigoroso com a conservação das viaturas, equipamentos, cargas e instalações confiadas à nossa equipa.'],
  ['03', 'Competência', 'Equipas e meios técnicos preparados para operações urbanas, interprovinciais e transfronteiriças.'],
  ['04', 'Responsabilidade', 'Cumprimento sério de prazos, normas de segurança rodoviária e compromissos assumidos com cada cliente.'],
  ['05', 'Qualidade', 'Padrão elevado na manutenção da frota, no transporte de pessoas e bens e nos serviços de higiene.'],
];

let vy = 167;
values.forEach(([num, vTitle, vDesc]) => {
  setFill(C.slate50);
  setDraw(C.slate200);
  doc.setLineWidth(0.25);
  doc.roundedRect(M, vy, CW, 14.5, 1.5, 1.5, 'FD');

  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(10.5);
  setText(C.red);
  doc.text(num, M + 5, vy + 9);

  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(10.2);
  setText(C.navy);
  doc.text(vTitle, M + 15, vy + 6.4);

  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(8.5);
  setText(C.slate700);
  doc.text(vDesc, M + 15, vy + 11.4, { maxWidth: CW - 20 });

  vy += 16.5;
});

// Commitment navy block
const cy = 252;
setFill(C.navy);
doc.roundedRect(M, cy, CW, 26, 2, 2, 'F');
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(7.8);
setText([93, 211, 223]);
doc.text('O NOSSO COMPROMISSO', M + 6, cy + 7);
doc.setFontSize(12);
setText(C.white);
doc.text('Serviço eficiente, seguro, pontual e responsável', M + 6, cy + 13);

const pillars = ['Eficiente', 'Seguro', 'Pontual', 'Responsável'];
const pW = (CW - 12) / 4;
pillars.forEach((p, i) => {
  setFill([25, 62, 114]);
  doc.roundedRect(M + 6 + i * pW, cy + 16.5, pW - 2.5, 6.8, 1, 1, 'F');
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(8.2);
  setText(C.white);
  doc.text(p, M + 6 + i * pW + (pW - 2.5) / 2, cy + 21, { align: 'center' });
});

// =========================================================================
// PAGE 3 — SERVIÇOS DE TRANSPORTE & LIMPEZA
// =========================================================================
doc.addPage();
drawHeader('Portfólio de Serviços', 'Transporte, Limpeza e Manutenção de Edifícios', 3);

doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(9);
setText(C.navy);
doc.text('1. Serviços de Transporte e Aluguer de Meios', M, 31);

const transportServices = [
  ['50–65 lugares', 'Machimbombos', 'Transporte colectivo de trabalhadores, delegações e grupos em trajectos urbanos, nacionais e internacionais.'],
  ['Média capacidade', 'Viaturas Coaster', 'Solução equilibrada para transporte diário de equipas, deslocações empresariais e excursões.'],
  ['Transporte ágil', 'Minibus', 'Viaturas práticas como Toyota Quantum para traslados de aeroportos, reuniões e circuitos urbanos.'],
  ['Tracção integral', 'Pick-ups 4x4 (dupla e simples)', 'Meios robustos preparados para obras, estradas regionais, apoio operacional e deslocações técnicas.'],
  ['Apoio dedicado', 'Viaturas para eventos', 'Frota executiva e de apoio logístico para conferências, cerimónias, protocolos e convidados.'],
  ['Combustível e água', 'Camiões-tanque', 'Transporte especializado de combustível e água potável para projectos industriais e abastecimento.'],
  ['Construção e minas', 'Basculantes e maquinaria', 'Meios pesados e equipamentos para obras civis, movimentação de terras e mineração.'],
  ['Sob consulta', 'Outras viaturas à medida', 'Soluções de aluguer ajustadas às necessidades operacionais e de rota de cada cliente.'],
];

const sGap = 4;
const sW = (CW - sGap) / 2;
const sH = 21.5;
transportServices.forEach(([meta, sTitle, sDesc], i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = M + col * (sW + sGap);
  const y = 35 + row * (sH + 3.5);
  setFill(C.white);
  setDraw(C.slate200);
  doc.roundedRect(x, y, sW, sH, 1.8, 1.8, 'FD');
  setFill(C.teal);
  doc.rect(x, y, 1.4, sH, 'F');
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(7);
  setText(C.teal);
  doc.text(meta.toUpperCase(), x + 4.5, y + 5.2);
  doc.setFontSize(9.5);
  setText(C.navy);
  doc.text(sTitle, x + 4.5, y + 10);
  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(7.6);
  setText(C.slate700);
  doc.text(doc.splitTextToSize(sDesc, sW - 7.5), x + 4.5, y + 14.3);
});

// Cleaning & Maintenance block
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(9);
setText(C.navy);
doc.text('2. Limpeza, Conservação e Manutenção de Edifícios', M, 146);

const cleanServices = [
  ['Limpeza de interiores e exteriores', 'Higienização regular ou pontual de escritórios, áreas comerciais, residências, fachadas e pátios.'],
  ['Manutenção geral de edifícios', 'Apoio técnico preventivo e correctivo para conservar a funcionalidade e apresentação de imóveis.'],
  ['Fumigação', 'Controlo técnico de pragas em espaços administrativos, armazéns, condomínios e instalações industriais.'],
  ['Desratização', 'Acções orientadas para prevenção e eliminação segura de roedores em áreas internas e perimetrais.'],
  ['Desinfecção', 'Descontaminação de ambientes de trabalho, zonas comuns e viaturas com procedimentos rigorosos.'],
  ['Limpeza pós-obra e conservação', 'Remoção de resíduos de empreitadas e preparação cuidadosa de espaços prontos para ocupação.'],
  ['Outros serviços de higiene', 'Planos combinados de limpeza e conservação adaptados ao regime de cada organização.'],
];

cleanServices.forEach(([cTitle, cDesc], i) => {
  const y = 151 + i * 16.5;
  setFill(i % 2 === 0 ? C.slate50 : C.white);
  setDraw(C.slate200);
  doc.roundedRect(M, y, CW, 14.2, 1.5, 1.5, 'FD');
  setFill(C.blue);
  doc.circle(M + 5.2, y + 7.1, 1.3, 'F');
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(9.2);
  setText(C.navy);
  doc.text(cTitle, M + 9.5, y + 6.1);
  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(7.9);
  setText(C.slate700);
  doc.text(cDesc, M + 9.5, y + 10.9, { maxWidth: CW - 13 });
});

// =========================================================================
// PAGE 4 — FROTA: AUTOCARROS & MINIBUS (2x3)
// =========================================================================
doc.addPage();
drawHeader('Frota Disponível · 1/3', 'Autocarros Executivos e Minibus', 4);
drawCardGrid([
  { file: 'autocarro-interprovincial.jpg', tag: 'Autocarros', title: 'Autocarro Interprovincial 50–55 Lugares', sub: 'Longa distância e transporte colectivo', accent: C.blue },
  { file: 'autocarro-clumber.jpg', tag: 'Autocarros', title: 'Autocarro Executivo 60–65 Lugares', sub: 'Operações de grande volume e eventos', accent: C.blue },
  { file: 'autocarro-marcopolo.jpg', tag: 'Autocarros', title: 'Autocarro Marcopolo (Mercedes-Benz)', sub: 'Conforto rodoviário nacional e internacional', accent: C.blue, gravity: 'Center' },
  { file: 'autocarro-interior.jpg', tag: 'Autocarros', title: 'Interior Executivo (Poltronas Reclináveis)', sub: 'Salão climatizado e amplo espaço a bordo', accent: C.teal },
  { file: 'coaster-frota.jpg', tag: 'Minibus', title: 'Frota Toyota Coaster', sub: 'Aluguer diário e mensal para empresas', accent: C.teal },
  { file: 'quantum-prata.jpg', tag: 'Minibus', title: 'Minibus Toyota Quantum (Prateado)', sub: 'Traslados e mobilidade urbana em Maputo', accent: C.teal },
], 29, 2, 3);

// =========================================================================
// PAGE 5 — FROTA: SUV 4x4 & PICK-UPS (2x3)
// =========================================================================
doc.addPage();
drawHeader('Frota Disponível · 2/3', 'SUV Executivos e Pick-ups 4x4', 5);
drawCardGrid([
  { file: 'suv-land-cruiser-300.jpg', tag: 'SUV', title: 'Toyota Land Cruiser 300 (Executivo)', sub: 'Direcção, protocolo e delegações', accent: C.navy, gravity: 'Center' },
  { file: 'suv-prado-preto.jpg', tag: 'SUV', title: 'Toyota Land Cruiser Prado (Preto)', sub: 'Executivo e terreno misto', accent: C.navy },
  { file: 'suv-land-cruiser-prata.jpg', tag: 'SUV', title: 'Toyota Land Cruiser VX (Prateado)', sub: 'Viagens interprovinciais e campo', accent: C.navy },
  { file: 'suv-land-cruiser-prata-traseira.jpg', tag: 'SUV', title: 'Toyota Land Cruiser VX (Vista Traseira)', sub: 'Espaço de bagagem e engate de reboque', accent: C.navy },
  { file: 'pickup-hilux-legend.jpg', tag: 'Pick-ups 4x4', title: 'Toyota Hilux Legend (Cabine Dupla)', sub: 'Equipa, obras e terreno exigente', accent: C.red },
  { file: 'pickup-mazda-bt50.jpg', tag: 'Pick-ups 4x4', title: 'Mazda BT-50 (Cabine Dupla)', sub: 'Apoio logístico e caixa de carga', accent: C.red },
], 29, 2, 3);

// =========================================================================
// PAGE 6 — FROTA: EXECUTIVOS, EVENTOS & APOIO (2x3)
// =========================================================================
doc.addPage();
drawHeader('Frota Disponível · 3/3', 'Viaturas Executivas, Eventos e Apoio', 6);
drawCardGrid([
  { file: 'mercedes-classe-c.jpg', tag: 'Ligeiros', title: 'Mercedes-Benz Classe C (Branco)', sub: 'Mobilidade executiva urbana e reuniões', accent: C.blue },
  { file: 'mercedes-classe-e.jpg', tag: 'Ligeiros', title: 'Mercedes-Benz Classe E (Cinzento)', sub: 'Conforto empresarial e motorista', accent: C.blue },
  { file: 'limousine-eventos.jpg', tag: 'Eventos VIP', title: 'Limousine Chrysler (Vista Lateral)', sub: 'Casamentos, galas e protocolo VIP', accent: C.red },
  { file: 'limousine-frente.jpg', tag: 'Eventos VIP', title: 'Limousine Chrysler (Vista Frontal)', sub: 'Apresentação especial para cerimónias', accent: C.red, gravity: 'South' },
  { file: 'mercedes-eventos.jpg', tag: 'Eventos', title: 'Mercedes-Benz Classe C (Cerimónias)', sub: 'Ornamentação opcional para eventos', accent: C.red },
  { file: 'quantum-dupla.jpg', tag: 'Minibus', title: 'Minibuses Toyota Hiace / Quantum', sub: 'Múltiplas unidades para eventos e equipas', accent: C.teal },
], 29, 2, 3);

// =========================================================================
// PAGE 7 — MAQUINARIA PESADA 1/3 (2x3)
// =========================================================================
doc.addPage();
drawHeader('Maquinaria Pesada · 1/3', 'Elevação, Terraplenagem e Compactação', 7);
drawCardGrid([
  { file: 'grua-liebherr.jpg', tag: 'Elevação', title: 'Grua Móvel (Liebherr 30 t)', sub: 'Içamento industrial e montagem pesada', accent: C.navy },
  { file: 'escavadoras-xcmg-lado.jpg', tag: 'Escavação', title: 'Escavadoras (XCMG XE215C — Lateral)', sub: 'Terraplenagem, drenagens e fundações', accent: C.red },
  { file: 'escavadoras-xcmg-frente.jpg', tag: 'Escavação', title: 'Escavadoras (XCMG XE215C — Frontal)', sub: 'Duas unidades operacionais em estaleiro', accent: C.red },
  { file: 'cilindro-xcmg-solo.jpg', tag: 'Pavimentação', title: 'Cilindro Compactador (XCMG XS203J)', sub: 'Compactação de solos, sub-bases e estradas', accent: C.teal },
  { file: 'retroescavadora-xcmg.jpg', tag: 'Multiusos', title: 'Retroescavadora (XCMG XC8-S2570)', sub: 'Saneamento, valas e carregamento', accent: C.teal },
  { file: 'motoniveladora-xcmg.jpg', tag: 'Estradas', title: 'Motoniveladora (XCMG)', sub: 'Nivelamento e abertura de acessos', accent: C.blue },
], 29, 2, 3);

// =========================================================================
// PAGE 8 — MAQUINARIA PESADA 2/3 (2x3)
// =========================================================================
doc.addPage();
drawHeader('Maquinaria Pesada · 2/3', 'Carregamento, Tracção e Empilhadores', 8);
drawCardGrid([
  { file: 'pa-carregadora-xcmg.jpg', tag: 'Carregamento', title: 'Pá-Carregadora (XCMG XC958)', sub: 'Agregados, terras e inertes', accent: C.navy, gravity: 'North' },
  { file: 'tractor-yto.jpg', tag: 'Apoio de obra', title: 'Tractor com Pá Frontal (YTO TZ100)', sub: 'Carregamento ligeiro e limpeza de terreno', accent: C.red },
  { file: 'camiao-basculante-shacman.jpg', tag: 'Agregados', title: 'Camião Basculante (Shacman 4 Eixos)', sub: 'Escoamento contínuo em obra e mineração', accent: C.blue, gravity: 'South' },
  { file: 'shacman-m440.jpg', tag: 'Tracção pesada', title: 'Cavalo-Tractor 6x4 (Shacman M 440)', sub: 'Semi-reboques e transporte de máquinas', accent: C.blue },
  { file: 'reboque-lowbed.jpg', tag: 'Lowbed', title: 'Reboque Prancha / Lowbed', sub: 'Rampas duplas para mobilização de maquinaria', accent: C.teal },
  { file: 'empilhadores-doosan.jpg', tag: 'Empilhadores', title: 'Empilhadores (Doosan)', sub: 'Carga e descarga paletizada em armazém', accent: C.red },
], 29, 2, 3);

// =========================================================================
// PAGE 9 — LOGÍSTICA RODOVIÁRIA, PORTOS & HIGIENE (2x4)
// =========================================================================
doc.addPage();
drawHeader('Maquinaria e Carga · 3/3', 'Logística Rodoviária, Portos e Higiene', 9);
drawCardGrid([
  { file: 'empilhador-utilev.jpg', tag: 'Empilhadores', title: 'Empilhador Industrial (UTILEV)', accent: C.teal },
  { file: 'reach-stacker-xcmg.jpg', tag: 'Portos', title: 'Reach Stacker (XCMG)', accent: C.navy },
  { file: 'plataformas-elevatorias.jpg', tag: 'Altura', title: 'Plataformas Elevatórias (Haulotte)', accent: C.blue, gravity: 'North' },
  { file: 'hino-caixa-aberta.jpg', tag: 'Carga geral', title: 'Camião de Carga (Hino 500)', accent: C.blue },
  { file: 'fuso-furgao.jpg', tag: 'Furgão', title: 'Camião Furgão (Fuso Fighter)', accent: C.teal },
  { file: 'fuso-asa-gaivota.jpg', tag: 'Asa-de-gaivota', title: 'Lateral Aberto (Fuso Fighter)', accent: C.teal },
  { file: 'semi-reboque-simba.jpg', tag: 'Semi-reboque', title: 'Semi-Reboque de Carga (3 Eixos)', accent: C.navy },
  { file: 'compactador-residuos.jpg', tag: 'Higiene urbana', title: 'Camião Compactador (XCMG)', accent: C.red },
], 29, 2, 4, 4);

// =========================================================================
// PAGE 10 — PREÇOS EM METICAIS & CONTACTOS
// =========================================================================
doc.addPage();
drawHeader('Tabela Indicativa e Contactos', 'Preços de Referência (MT) e Atendimento', 10);

// Daily Table
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(10.5);
setText(C.navy);
doc.text('Modalidade Diária (Meticais)', M, 33);

const drawTable = (startY, headers, rows, colXs, colAligns) => {
  setFill(C.navy);
  doc.roundedRect(M, startY, CW, 9, 1.2, 1.2, 'F');
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(8.2);
  setText(C.white);
  headers.forEach((h, i) => {
    doc.text(h, colXs[i], startY + 5.9, { align: colAligns[i] });
  });

  let y = startY + 9;
  rows.forEach((r, ri) => {
    setFill(ri % 2 === 0 ? C.white : C.slate50);
    setDraw(C.slate200);
    doc.setLineWidth(0.2);
    doc.rect(M, y, CW, 9.5, 'FD');
    r.forEach((val, ci) => {
      doc.setFont(FONT_NAME, ci === 0 || ci === r.length - 1 ? 'bold' : 'normal');
      doc.setFontSize(8.6);
      setText(ci === r.length - 1 ? C.navy : C.slate700);
      doc.text(val, colXs[ci], y + 6.2, { align: colAligns[ci] });
    });
    y += 9.5;
  });
  return y;
};

const dailyEnd = drawTable(
  37,
  ['Viatura', 'Viatura (MT)', 'Logística (MT)', 'Total diário (MT)'],
  [
    ['Pick-up cabine dupla', '10.000', '1.000', '11.000'],
    ['Coaster', '9.000', '1.000', '10.000'],
  ],
  [M + 4, M + 98, M + 136, PW - M - 4],
  ['left', 'right', 'right', 'right']
);

// Monthly Table
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(10.5);
setText(C.navy);
doc.text('Modalidade Mensal (Meticais)', M, dailyEnd + 11);

const monthlyEnd = drawTable(
  dailyEnd + 15,
  ['Viatura', 'Viatura (MT)', 'Logística (MT)', 'Total mensal (MT)'],
  [
    ['Pick-up cabine dupla', '350.000', '—', '350.000'],
    ['Coaster', '320.000', '—', '320.000'],
    ['Quantum', '255.000', '25.000', '280.000'],
    ['Fortuner / Prado', '350.000', '30.000', '380.000'],
    ['Autocarro 50–55 lugares', '950.000', '40.000', '990.000'],
    ['Autocarro 60–65 lugares', '1.350.000', '50.000', '1.400.000'],
  ],
  [M + 4, M + 98, M + 136, PW - M - 4],
  ['left', 'right', 'right', 'right']
);

// VAT / Confirmation Note
setFill(C.tealLight);
setDraw(C.teal);
doc.setLineWidth(0.35);
doc.roundedRect(M, monthlyEnd + 7, CW, 11, 1.5, 1.5, 'FD');
doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(8.4);
setText(C.navy);
doc.text('Nota: Preços sujeitos a confirmação; condições de IVA na cotação.', M + 5, monthlyEnd + 13.8);

// Contact / Closing Card
const cardY = monthlyEnd + 22;
setFill(C.navyDark);
doc.roundedRect(M, cardY, CW, 92, 3, 3, 'F');

setFill(C.red);
doc.rect(M, cardY, CW, 2.2, 'F');

// White logo pill
setFill(C.white);
doc.roundedRect(M + 10, cardY + 12, 62, 22, 2, 2, 'F');
const fLh = 14.5;
const fLw = Math.min(54, fLh * LOGO_RATIO);
doc.addImage(logoLight, 'JPEG', M + 10 + (62 - fLw) / 2, cardY + 12 + (22 - fLh) / 2, fLw, fLh, undefined, 'FAST');

doc.setFont(FONT_NAME, 'bold');
doc.setFontSize(15);
setText(C.white);
doc.text('Solicite a sua cotação', M + 10, cardY + 46);

doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(9.5);
setText([203, 213, 225]);
doc.text(
  'Atendimento rápido por telefone, WhatsApp ou correio electrónico para projectos em todo o país e além-fronteiras.',
  M + 10,
  cardY + 53,
  { maxWidth: CW - 20 }
);

const details = [
  ['WhatsApp / Telefone', '+258 84 66 89 525'],
  ['Linha Alternativa', '+258 86 80 20 273'],
  ['Correio Electrónico', 'mtslservicos41@gmail.com'],
  ['Endereço da Sede', 'Av. Ho Chi Min, n.º 106, Bairro do Alto-Maé, Maputo'],
];
details.forEach(([lbl, val], idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const dx = M + 10 + col * 86;
  const dy = cardY + 64 + row * 13;
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(7.4);
  setText([102, 220, 232]);
  doc.text(lbl.toUpperCase(), dx, dy);
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(9.2);
  setText(C.white);
  doc.text(val, dx, dy + 4.8, { maxWidth: 82 });
});

// Subtle note below closing card (well-spaced above footer rule)
doc.setFont(FONT_NAME, 'normal');
doc.setFontSize(7.6);
setText(C.slate500);
const extraFleetNote = doc.splitTextToSize(
  'Outros veículos disponíveis sob consulta: Camião Baú Pesado (3 Eixos), Camião Frigorífico (Toyota Dyna), Camiões-tanque e Camião Articulado.',
  CW - 8
);
doc.text(extraFleetNote, PW / 2, cardY + 100, { align: 'center' });
doc.text(
  '© MTSL – Mutemba Transportes e Serviços, Lda.  ·  Desenvolvido por: echpro, ei.',
  PW / 2,
  PH - 17,
  { align: 'center' }
);

// Write PDF
const buf = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(OUT_PDF, buf);
fs.rmSync(TMP_DIR, { recursive: true, force: true });
console.log(`GENERATED ${OUT_PDF} (${(buf.length / 1024 / 1024).toFixed(2)} MB, ${TOTAL_PAGES} pages)`);
