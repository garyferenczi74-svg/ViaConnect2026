'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { GenomicsPanel } from './genomicsPanels'

const DESKTOP_SCRIM =
    'linear-gradient(90deg, rgba(13,21,32,0.94) 0%, rgba(13,21,32,0.72) 45%, rgba(13,21,32,0.18) 100%), linear-gradient(0deg, rgba(13,21,32,0.85) 0%, rgba(13,21,32,0) 60%)'

const OPEN_SCRIM = 'rgba(13,21,32,0.86)'

const MOBILE_SCRIM = 'linear-gradient(0deg, rgba(13,21,32,0.9), transparent 55%)'

const IMAGE_SIZES = '(min-width:1200px) 34vw, 33vw'

export function pointerIsFine(): boolean {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

function PanelPhoto({
    panel,
    frameClassName,
    imageClassName,
    scrim,
    mobileScrim,
    loading = 'lazy',
    sizes = IMAGE_SIZES,
}: {
    panel: GenomicsPanel
    frameClassName: string
    imageClassName: string
    scrim: string
    mobileScrim?: string
    loading?: 'eager' | 'lazy'
    sizes?: string
}) {
    return (
        <div aria-hidden="true" className={frameClassName}>
            <Image
                src={panel.image}
                alt=""
                fill
                sizes={sizes}
                loading={loading}
                className={imageClassName}
                style={{ objectPosition: panel.objectPosition }}
            />
            {mobileScrim ? (
                <div className="absolute inset-0 min-[1000px]:hidden" style={{ background: mobileScrim }} />
            ) : null}
            <div
                className={mobileScrim ? 'absolute inset-0 hidden min-[1000px]:block' : 'absolute inset-0'}
                style={{ background: scrim }}
            />
        </div>
    )
}

function BulletList({ panel, className }: { panel: GenomicsPanel; className: string }) {
    return (
        <ul className="flex flex-col gap-1">
            {panel.bullets.map((bullet) => (
                <li key={bullet} className={cn('flex gap-2 text-white/80', className)}>
                    <span
                        aria-hidden="true"
                        className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: panel.accent }}
                    />
                    <span>{bullet}</span>
                </li>
            ))}
        </ul>
    )
}

function LegacyGenomicsPanelCard({
    icon: Icon,
    name,
    accent,
    description,
}: {
    icon: LucideIcon
    name: string
    accent: string
    description: string
}) {
    const [open, setOpen] = useState(false)

    return (
        <button
            type="button"
            data-testid={`genomics-panel-${name}`}
            aria-expanded={open}
            onMouseEnter={() => {
                if (pointerIsFine()) setOpen(true)
            }}
            onMouseLeave={() => {
                if (pointerIsFine()) setOpen(false)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onClick={() => {
                if (!pointerIsFine()) setOpen((current) => !current)
            }}
            className="genomics-panel flex h-full w-full flex-col items-start rounded-2xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DA5A0]"
            style={{ borderTopColor: accent, borderTopWidth: '2px' }}
        >
            <Icon strokeWidth={1.5} className="genomics-panel-icon mb-6 h-8 w-8 shrink-0" style={{ color: accent }} />
            <h3 className="genomics-panel-name mb-3 text-2xl font-medium text-white">{name}</h3>
            <div
                data-open={open ? 'true' : 'false'}
                className={cn(
                    'grid min-h-0 w-full flex-1 overflow-hidden transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
            >
                <p className="genomics-panel-body min-h-0 overflow-auto text-sm leading-relaxed text-white/60">{description}</p>
            </div>
        </button>
    )
}

function RichGenomicsPanelCard({
    panel,
    open,
    onOpen,
    onClose,
    imageLoading,
    imageSizes,
}: {
    panel: GenomicsPanel
    open: boolean
    onOpen: () => void
    onClose: () => void
    imageLoading?: 'eager' | 'lazy'
    imageSizes?: string
}) {
    const blockFocusOpen = useRef(false)
    const titleId = `genomics-panel-title-${panel.slug}`
    const detailId = `genomics-panel-detail-${panel.slug}`
    const Icon = panel.icon

    return (
        <>
            <button
                type="button"
                data-testid={`genomics-panel-${panel.name}`}
                aria-expanded={open}
                aria-controls={detailId}
                onFocus={(event) => {
                    if (blockFocusOpen.current) {
                        blockFocusOpen.current = false
                        return
                    }
                    if (event.currentTarget.matches(':focus-visible')) onOpen()
                }}
                onBlur={(event) => {
                    if (!pointerIsFine()) return
                    const slot = event.currentTarget.closest('.genomics-panel-slot')
                    const next = event.relatedTarget
                    if (slot && next instanceof Node && slot.contains(next)) return
                    if (slot?.matches(':hover')) return
                    onClose()
                }}
                onClick={() => {
                    if (pointerIsFine()) return
                    if (open) onClose()
                    else onOpen()
                }}
                onKeyDown={(event) => {
                    if (event.key !== 'Escape' || !open) return
                    event.preventDefault()
                    blockFocusOpen.current = true
                    onClose()
                    event.currentTarget.focus()
                    window.setTimeout(() => {
                        blockFocusOpen.current = false
                    }, 0)
                }}
                className="genomics-panel group relative flex min-h-0 w-full min-w-0 flex-auto flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DA5A0]"
                style={{ borderTopColor: panel.accent, borderTopWidth: '2px' }}
            >
                <PanelPhoto
                    panel={panel}
                    frameClassName="genomics-panel-photo relative aspect-video w-full min-[1000px]:absolute min-[1000px]:inset-0 min-[1000px]:aspect-auto min-[1000px]:h-auto"
                    imageClassName="genomics-panel-image object-cover"
                    scrim={DESKTOP_SCRIM}
                    mobileScrim={MOBILE_SCRIM}
                    loading={imageLoading}
                    sizes={imageSizes}
                />
                <div
                    aria-hidden="true"
                    className={cn(
                        'genomics-panel-open-scrim pointer-events-none absolute inset-0 hidden transition-opacity duration-300 motion-reduce:transition-none min-[1000px]:block',
                        open ? 'opacity-100' : 'opacity-0',
                    )}
                    style={{ background: OPEN_SCRIM }}
                />
                <div className="genomics-panel-copy relative z-10 flex w-full min-w-0 flex-col p-8 min-[1000px]:min-h-0 min-[1000px]:flex-1 min-[1000px]:justify-center min-[1000px]:p-0">
                    <div className="genomics-panel-face flex w-full min-w-0 flex-col items-start">
                        <div className="flex w-full min-w-0 items-center gap-3 min-[1000px]:flex-col min-[1000px]:items-start min-[1000px]:gap-0">
                            <Icon
                                strokeWidth={1.5}
                                className="genomics-panel-icon h-8 w-8 shrink-0"
                                style={{ color: panel.accent }}
                            />
                            <h3 id={titleId} className="genomics-panel-name min-w-0 text-2xl font-medium text-white">
                                {panel.name}
                            </h3>
                        </div>
                        <p className="genomics-panel-hook mt-3 w-full min-w-0 text-[15px] leading-snug text-white/75 min-[1000px]:mt-0">
                            {panel.hook}
                        </p>
                        <p className="genomics-panel-chip mt-4 inline-flex w-fit max-w-full items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[13px] leading-none text-white/70">
                            {panel.metaChip}
                        </p>
                    </div>
                    <div
                        id={detailId}
                        data-open={open ? 'true' : 'false'}
                        aria-hidden={!open ? true : undefined}
                        className={cn(
                            'genomics-panel-drawer grid w-full min-w-0 transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
                            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                    >
                        <div className="min-h-0 overflow-hidden">
                            <p className="genomics-panel-drawer-body mt-3 text-[15px] leading-[1.45] text-white/85 min-[1000px]:text-[12.5px] min-[1000px]:leading-[1.4] min-[1200px]:text-[14px]">
                                {panel.body}
                            </p>
                            <p className="genomics-panel-detail-label mt-3 text-[11px] uppercase tracking-[0.18em] text-white/55 min-[1000px]:mt-2 min-[1000px]:text-[10px]">
                                What you get
                            </p>
                            <div className="mt-2 min-[1000px]:mt-1">
                                <BulletList
                                    panel={panel}
                                    className="text-[14px] leading-[1.45] min-[1000px]:text-[12px] min-[1000px]:leading-[1.35] min-[1200px]:text-[13px]"
                                />
                            </div>
                            <p className="genomics-panel-detail-best mt-3 text-[14px] font-normal not-italic leading-[1.45] text-white/65 min-[1000px]:mt-2 min-[1000px]:text-[12px] min-[1000px]:leading-[1.35] min-[1200px]:text-[13px]">
                                Best for: {panel.bestFor}
                            </p>
                        </div>
                    </div>
                </div>
            </button>
        </>
    )
}

type LegacyProps = {
    icon: LucideIcon
    name: string
    accent: string
    description: string
}

type RichProps = {
    panel: GenomicsPanel
    open: boolean
    onOpen: () => void
    onClose: () => void
    imageLoading?: 'eager' | 'lazy'
    imageSizes?: string
}

export function GenomicsPanelCard(props: LegacyProps | RichProps) {
    if ('panel' in props) return <RichGenomicsPanelCard {...props} />
    return <LegacyGenomicsPanelCard {...props} />
}
