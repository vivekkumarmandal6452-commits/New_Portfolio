import {
  siCss, siExpress, siGit, siGithub, siHtml5, siJavascript, siMongodb,
  siNextdotjs, siNodedotjs, siReact, siTailwindcss, siTypescript,
} from 'simple-icons'

const developmentTech = [
  ['React', siReact], ['Next.js', siNextdotjs], ['JavaScript', siJavascript], ['TypeScript', siTypescript],
  ['HTML5', siHtml5], ['CSS3', siCss], ['Tailwind CSS', siTailwindcss], ['Node.js', siNodedotjs],
  ['Express.js', siExpress], ['MongoDB', siMongodb], ['Git', siGit], ['GitHub', siGithub],
] as const

function BrandSvg({ label, icon }: { label: string; icon: (typeof developmentTech)[number][1] }) {
  const fill = icon.hex === '000000' ? '#F5F7FA' : `#${icon.hex}`
  return <div className="tech-icon" title={label}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} fill={fill} /></svg><span>{label}</span></div>
}

export function TechnologyPanels() {
  return <div className="technology-panels" aria-label="Technology expertise">
    <section className="tech-panel development-panel"><p>Development stack</p><div>{developmentTech.map(([label, icon]) => <BrandSvg key={label} label={label} icon={icon} />)}</div></section>
    <section className="tech-panel editing-panel"><p>Editing suite</p><div><figure><img src="/images/technologies/adobe-premiere-pro.svg" alt="Adobe Premiere Pro" /><figcaption>Premiere Pro</figcaption></figure><figure><img src="/images/technologies/adobe-after-effects.svg" alt="Adobe After Effects" /><figcaption>After Effects</figcaption></figure><figure><img src="/images/technologies/adobe-photoshop.svg" alt="Adobe Photoshop" /><figcaption>Photoshop</figcaption></figure></div></section>
  </div>
}
