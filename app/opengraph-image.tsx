import { ImageResponse } from 'next/og';
import { portfolio } from '@/lib/portfolio';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'NG monogram and Naman Goyal, Software Developer';

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, #0a0916, #231a4a)', width: '100%', height: '100%', color: '#faf9ff', padding: '88px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 104, height: 98, borderRadius: 24, border: '2px solid #ac93ff', color: '#c6adff', fontSize: 48, fontWeight: 800 }}>{portfolio.initials}</div>
      <div style={{ display: 'flex', fontSize: 102, fontWeight: 800, marginTop: 30 }}>{portfolio.name}</div>
      <div style={{ display: 'flex', fontSize: 31, color: '#d4c8ef', marginTop: 8 }}>Software Developer · AI/ML · Open Source</div>
    </div>, size);
}
