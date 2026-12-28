import styles from './CadenceFeatures.module.css'

const features = [
  { title: 'Teach', text: 'Plan courses, units and lessons, reuse your best material, and see what still needs your attention.' },
  { title: 'Timetable', text: 'Build the school timetable in the same system that holds your courses.' },
  { title: 'Add tools', text: 'Get more classroom tools from Cadence’s own app store as your school needs them.' },
  { title: 'Connect AI', text: 'Work with Cadence from AI assistants that support MCP, the open standard for connecting them.' },
]

export default function CadenceFeatures({ className = '' }: { className?: string }) {
  return <dl className={`${styles.features} ${className}`}>
    {features.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
  </dl>
}
