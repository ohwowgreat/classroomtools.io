'use client'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { MouseEvent, ReactNode } from 'react'
import Link from 'next/link'
import { toolEvent } from '@/lib/toolAnalytics'
import { mailto } from '@/lib/contact'
import { featuredSlug, groupTools } from '@/lib/toolGroups'
import CadenceFeatures from './CadenceFeatures'
import type { Tool, ToolStatus } from '@/data/tools'
import styles from './ToolIndex.module.css'

type Preview = { tool: Tool; pointer: boolean; trigger: HTMLButtonElement }
type OnPreview = (tool: Tool, event: MouseEvent<HTMLButtonElement>) => void
// Live is the normal case, so only the exceptions are labelled.
const statusLabel: Record<ToolStatus, string> = { live: '', testing: 'Testing', 'coming-soon': 'In development' }

function Arrow() {
  return <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
function Status({ tool }: { tool: Tool }) {
  if (!statusLabel[tool.status]) return null
  return <span className={`${styles.status} ${styles[`status-${tool.status}`]}`}><i aria-hidden="true" />{statusLabel[tool.status]}</span>
}
function OpenTool({ tool }: { tool: Tool }) {
  const url = tool.externalUrl || tool.githubUrl
  if (!url) return null
  return <a className={styles.openLink} href={url} {...toolEvent('tool_open', tool, 'list')}
    target="_blank" rel="noopener noreferrer" aria-label={`${tool.externalUrl ? 'Open' : 'Source for'} ${tool.name} in a new tab`}>
    {tool.externalUrl ? 'Open' : 'Source'} <Arrow />
  </a>
}
function ToolImage({ tool, eager = false, alt = '' }: { tool: Tool; eager?: boolean; alt?: string }) {
  return <picture>
    {tool.slug === 'lms' ? <source media="(prefers-color-scheme: dark)" srcSet="/shots/lms-lg-dark.jpg" /> : null}
    <img src={tool.screenshotLg || tool.screenshot} alt={alt} width="960" height="600" loading={eager ? 'eager' : 'lazy'} />
  </picture>
}

function PreviewDialog({ preview, onClose }: { preview: Preview | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!preview || !dialog) return
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.documentElement.style.overflow = previousOverflow
      if (preview.trigger.isConnected) preview.trigger.focus({ preventScroll: true })
    }
  }, [preview])
  function dismissBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close()
  }
  const tool = preview?.tool
  return <dialog ref={dialogRef} className={styles.dialog} data-pointer={preview?.pointer}
    aria-labelledby="preview-title" aria-describedby="preview-description" onClose={onClose} onClick={dismissBackdrop}>
    {tool ? <div className={styles.dialogInner}>
      <div className={styles.dialogHeader}>
        <h2 id="preview-title">{tool.name}</h2>
        <Status tool={tool} />
        <button type="button" className={styles.iconButton} aria-label="Close preview" autoFocus onClick={() => dialogRef.current?.close()}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
      </div>
      <p className={styles.dialogTagline}>{tool.tagline}</p>
      <div className={styles.dialogActions}>
        {tool.externalUrl ? <a {...toolEvent('tool_open', tool, 'preview')} className={`${styles.button} ${styles.primary}`} href={tool.externalUrl} target="_blank" rel="noopener noreferrer">Open {tool.name} <Arrow /></a> : null}
        {tool.githubUrl ? <a className={styles.textLink} href={tool.githubUrl} target="_blank" rel="noopener noreferrer">Source on GitHub <Arrow /></a> : null}
        <Link className={styles.textLink} href={`/${tool.slug}`}>About this tool <span aria-hidden="true">→</span></Link>
      </div>
      {tool.screenshot ? <div className={styles.dialogImage}><ToolImage tool={tool} eager alt={`${tool.name} interface`} /></div> : null}
      <p id="preview-description" className={styles.dialogDescription}>{tool.description}</p>
    </div> : null}
  </dialog>
}

function Feature({ tool, onPreview }: { tool: Tool; onPreview: OnPreview }) {
  return <section className={styles.feature} id="cadence" aria-labelledby="feature-title">
    <div className="index-wrap">
      <div className={styles.featureTop}>
        <div className={styles.featureCopy}>
          <h2 id="feature-title">Then bring it all together in Cadence.</h2>
          <p>{tool.name} is one system for the whole school: everything you expect from an LMS, with timetabling, an app store and AI connections built in. It is free for whole schools, so you can start with a single tool from this page and move the rest when you are ready.</p>
          <div className={styles.featureActions}>
            <a {...toolEvent('tool_open', tool, 'featured')} className={styles.button} href={tool.externalUrl} target="_blank" rel="noopener noreferrer">Open Cadence <Arrow /></a>
            <a className={styles.textLink} href={mailto('Cadence for our school')}>Ask about your school</a>
          </div>
          {statusLabel[tool.status] ? <p className={styles.featureStatus}>Currently in {statusLabel[tool.status].toLowerCase()}.</p> : null}
        </div>
        <button {...toolEvent('tool_preview', tool, 'featured')} className={`${styles.picture} ${styles.featureImage}`} type="button" aria-label={`Preview ${tool.name}`} onClick={event => onPreview(tool, event)}>
          <ToolImage tool={tool} />
        </button>
      </div>
      <CadenceFeatures className={styles.featureList} />
    </div>
  </section>
}

function ToolCard({ tool, onPreview, describe = false }: { tool: Tool; onPreview: OnPreview; describe?: boolean }) {
  const preview = { ...toolEvent('tool_preview', tool, 'list'), type: 'button' as const, onClick: (event: MouseEvent<HTMLButtonElement>) => onPreview(tool, event) }
  return <article className={styles.card} data-tool={tool.slug}>
    {/* The name is the same control, so the picture stays out of the tab order. */}
    {tool.screenshot ? <button {...preview} className={styles.picture} tabIndex={-1} aria-hidden="true"><ToolImage tool={tool} /></button> : null}
    <div className={styles.caption}>
      <div className={styles.captionHeading}>
        <h3><button {...preview} className={styles.titleButton} aria-haspopup="dialog">{tool.name}</button></h3>
        <Status tool={tool} />
      </div>
      <p>{tool.tagline}</p>
      {describe ? <p className={styles.description}>{tool.description}</p> : null}
      <OpenTool tool={tool} />
    </div>
  </article>
}

export default function ToolIndex({ tools, children }: { tools: Tool[]; children: ReactNode }) {
  const [search, setSearch] = useState('')
  const [preview, setPreview] = useState<Preview | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const query = search.trim().toLocaleLowerCase()
  const featured = tools.find(tool => tool.slug === featuredSlug && tool.externalUrl)
  const groups = groupTools(tools.filter(tool => tool !== featured))
  const found = groupTools(tools).flatMap(group => group.tools)
    // Names first, then taglines, so "exam" is not led by a description that says "example".
    .map(tool => ({ tool, rank: [tool.name, tool.tagline, tool.description].findIndex(text => text.toLocaleLowerCase().includes(query)) }))
    .filter(match => match.rank >= 0).sort((a, b) => a.rank - b.rank).map(match => match.tool)
  // A menu link to a section must work mid-search, when the sections are not on the page.
  useEffect(() => {
    const leaveSearch = (event: globalThis.MouseEvent) => {
      if ((event.target as Element).closest?.('a[href*="#"]')) flushSync(() => setSearch(''))
    }
    document.addEventListener('click', leaveSearch, true)
    return () => document.removeEventListener('click', leaveSearch, true)
  }, [])

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      const target = event.target
      const editing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      if (event.key === '/' && !editing && !document.querySelector('dialog[open]') && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        searchInput.current?.focus()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])
  const openPreview: OnPreview = (tool, event) => setPreview({ tool, pointer: event.detail > 0, trigger: event.currentTarget })

  return <>
    <section className={styles.hero} id="tools" data-searching={query ? true : undefined}>
      <div className="index-wrap">
        {children}
        <div className={styles.doors}>
          <div className={styles.lesson}>
            <h2>For your next lesson</h2>
            <p>Free classroom tools. Search, or choose what you are doing.</p>
            <label className={styles.search}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.8" stroke="currentColor" strokeWidth="1.5" /><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              <input ref={searchInput} type="search" placeholder="Search tools" aria-label="Search tools" aria-keyshortcuts="/" value={search} onChange={event => setSearch(event.target.value)}
                onKeyDown={event => { if (event.key === 'Escape') { setSearch(''); event.currentTarget.blur() } }} />
            </label>
            <nav className={styles.jumps} aria-label="Find a tool by what you are doing">
              {groups.map(group => <a key={group.id} href={`#${group.id}`} data-group={group.id}>{group.title}</a>)}
            </nav>
          </div>
          {featured ? <div className={styles.school}>
            <h2>For your whole school</h2>
            <p>Cadence is a full LMS with timetabling and its own app store. Free for schools.</p>
            <a className={styles.button} href="#cadence">See what Cadence does</a>
            <div className={styles.schoolImage} aria-hidden="true"><ToolImage tool={featured} eager /></div>
          </div> : null}
        </div>
        <output className={query ? styles.resultCount : styles.srOnly} aria-live="polite">
          {!query ? '' : `${found.length} ${found.length === 1 ? 'tool' : 'tools'}`}
        </output>
      </div>
    </section>
    {query ? <section className={styles.results} aria-label="Search results">
      <div className="index-wrap">
        {found.length > 0 ? <div className={styles.resultGrid}>{found.map(tool => <ToolCard key={tool.slug} tool={tool} onPreview={openPreview} />)}</div>
          : <div className={styles.empty}>
            <p>No tools match that search. Try a tool name or a classroom activity.</p>
            <button className={styles.button} type="button" onClick={() => { setSearch(''); searchInput.current?.focus() }}>Show all tools</button>
          </div>}
      </div>
    </section> : <>
      {groups.map(group => <section key={group.id} className={styles.band} id={group.id} data-group={group.id} aria-labelledby={`${group.id}-title`}>
        <div className={`index-wrap ${styles.bandInner}`}>
          <div className={styles.bandCopy}>
            <h2 id={`${group.id}-title`}>{group.title}</h2>
            {group.promise ? <p>{group.promise}</p> : null}
          </div>
          <div className={group.tools.length === 1 ? styles.solo : styles.set}>
            {group.tools.map(tool => <ToolCard key={tool.slug} tool={tool} onPreview={openPreview} describe={group.tools.length === 1} />)}
          </div>
        </div>
      </section>)}
      {featured ? <Feature tool={featured} onPreview={openPreview} /> : null}
    </>}
    <PreviewDialog preview={preview} onClose={() => setPreview(null)} />
  </>
}
