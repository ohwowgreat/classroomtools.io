import { getTools } from '@/data/tools'
import ToolIndex from '@/components/ToolIndex'
import FeedbackForm from '@/components/FeedbackForm'
import styles from '@/components/ToolIndex.module.css'

export default function HomePage() {
  return (
    <div className={styles.home}>
      <ToolIndex tools={getTools()}>
        <h1>Built in a real classroom. <span>Shared with yours.</span></h1>
        <p>Free classroom tools. Every one began as a real classroom problem.</p>
      </ToolIndex>
      <section className={styles.suggest} id="suggest" aria-labelledby="suggest-title">
        <div className={`index-wrap ${styles.suggestInner}`}>
          <div>
            <h2 id="suggest-title">Suggest a tool</h2>
            <p>Describe something that feels broken, repetitive, or missing. Not every idea becomes a tool, but every idea is read.</p>
          </div>
          <FeedbackForm githubRepo="ohwowgreat/classroomtools.io" suggestOnly />
        </div>
      </section>
    </div>
  )
}
