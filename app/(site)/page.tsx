import { getTools } from '@/data/tools'
import ToolIndex from '@/components/ToolIndex'
import FeedbackForm from '@/components/FeedbackForm'
import styles from '@/components/ToolIndex.module.css'

export default function HomePage() {
  return (
    <div className={styles.home}>
      <ToolIndex tools={getTools()}>
        <h1>Tools for your next lesson. <span>An LMS for your whole school.</span></h1>
        <p>Built in a real classroom, to solve real classroom problems.</p>
      </ToolIndex>
      <section className={styles.suggest} id="suggest" aria-labelledby="suggest-title">
        <div className={`index-wrap ${styles.suggestInner}`}>
          <div>
            <h2 id="suggest-title">Suggest a tool</h2>
            <p>What slows your lessons down? Every tool here started with a question like that. Not every idea becomes a tool, but every idea is read.</p>
          </div>
          <FeedbackForm githubRepo="ohwowgreat/classroomtools.io" suggestOnly />
        </div>
      </section>
    </div>
  )
}
