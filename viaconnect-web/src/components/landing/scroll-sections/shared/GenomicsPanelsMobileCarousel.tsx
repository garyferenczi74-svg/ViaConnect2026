'use client'

/**
 * Mobile-only GeneX360 science-panel carousel.
 *
 * Loop: the track renders [clone of last] + the six real cards + [clone of first].
 * Auto-advance always moves forward (scrollLeft increases), so the next card
 * enters from the right. After the last real card, we smooth-scroll onto the
 * leading clone, then instantly jump back to the real first card with snap
 * disabled, so the loop has no visible rewind.
 *
 * Auto-advance every GENOMICS_CAROUSEL_DWELL_MS, paused on pointer/touch and
 * while the user is swiping, resumed GENOMICS_CAROUSEL_RESUME_MS after the
 * last interaction. Paused when the section is off-screen, the tab is hidden,
 * a card is expanded, or the user prefers reduced motion (no autoplay).
 */

import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent,
    type MouseEvent as ReactMouseEvent,
    type PointerEvent as ReactPointerEvent,
} from 'react'
import { GenomicsPanelCard } from './GenomicsPanelCard'
import { GENOMICS_PANELS, type GenomicsPanel } from './genomicsPanels'

export const GENOMICS_CAROUSEL_DWELL_MS = 4000
export const GENOMICS_CAROUSEL_RESUME_MS = 5000

const PANEL_COUNT = GENOMICS_PANELS.length

type SlideKind = 'clone-start' | 'real' | 'clone-end'

type CarouselSlide = {
    panel: GenomicsPanel
    kind: SlideKind
    realIndex: number
}

function panelAt(index: number): GenomicsPanel {
    const panel = GENOMICS_PANELS[((index % PANEL_COUNT) + PANEL_COUNT) % PANEL_COUNT]
    if (!panel) {
        throw new Error('Missing GeneX360 panel')
    }
    return panel
}

function buildSlides(): CarouselSlide[] {
    return [
        { panel: panelAt(PANEL_COUNT - 1), kind: 'clone-start', realIndex: PANEL_COUNT - 1 },
        ...GENOMICS_PANELS.map((panel, realIndex) => ({
            panel,
            kind: 'real' as const,
            realIndex,
        })),
        { panel: panelAt(0), kind: 'clone-end', realIndex: 0 },
    ]
}

const SLIDES = buildSlides()

function realIndexFromDom(domIndex: number): number {
    if (domIndex <= 0) return PANEL_COUNT - 1
    if (domIndex >= PANEL_COUNT + 1) return 0
    return domIndex - 1
}

function usePrefersReducedMotion(): boolean {
    const [reduced, setReduced] = useState(false)
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
        const apply = () => setReduced(mq.matches)
        apply()
        mq.addEventListener('change', apply)
        return () => mq.removeEventListener('change', apply)
    }, [])
    return reduced
}

export function GenomicsPanelsMobileCarousel() {
    const rootRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)
    const activeRef = useRef(0)
    const [openName, setOpenName] = useState<string | null>(null)
    const reducedMotion = usePrefersReducedMotion()
    const [inView, setInView] = useState(false)
    const [tabVisible, setTabVisible] = useState(true)
    const [userTouching, setUserTouching] = useState(false)
    const [userScrolling, setUserScrolling] = useState(false)
    const [resumeAfterMs, setResumeAfterMs] = useState(0)
    const [timerEpoch, setTimerEpoch] = useState(0)

    const programmaticRef = useRef(false)
    const jumpingRef = useRef(false)
    const pointerStartXRef = useRef(0)
    const pointerMovedRef = useRef(false)
    const scrollEndTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const markInteraction = useCallback(() => {
        setResumeAfterMs(GENOMICS_CAROUSEL_RESUME_MS)
        setTimerEpoch((epoch) => epoch + 1)
    }, [])

    const slideElements = useCallback((): HTMLElement[] => {
        const track = trackRef.current
        if (!track) return []
        return Array.from(track.querySelectorAll<HTMLElement>('[data-carousel-slide]'))
    }, [])

    const centeredLeft = useCallback((track: HTMLElement, slide: HTMLElement): number => {
        return Math.max(0, slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2)
    }, [])

    const nearestDomIndex = useCallback((): number => {
        const track = trackRef.current
        const slides = slideElements()
        if (!track || slides.length === 0) return 1
        const center = track.scrollLeft + track.clientWidth / 2
        let best = 1
        let bestDist = Number.POSITIVE_INFINITY
        slides.forEach((slide, index) => {
            const dist = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center)
            if (dist < bestDist) {
                bestDist = dist
                best = index
            }
        })
        return best
    }, [slideElements])

    const syncActiveFromScroll = useCallback(() => {
        if (jumpingRef.current) return
        const real = realIndexFromDom(nearestDomIndex())
        activeRef.current = real
        setActive((prev) => (prev === real ? prev : real))
    }, [nearestDomIndex])

    const jumpToDomIndex = useCallback(
        (domIndex: number) => {
            const track = trackRef.current
            const slide = slideElements()[domIndex]
            if (!track || !slide) return
            jumpingRef.current = true
            programmaticRef.current = true
            const previousSnap = track.style.scrollSnapType
            track.style.scrollSnapType = 'none'
            track.scrollTo({ left: centeredLeft(track, slide), behavior: 'auto' })
            void track.offsetWidth
            track.style.scrollSnapType = previousSnap
            const real = realIndexFromDom(domIndex)
            activeRef.current = real
            setActive(real)
            window.requestAnimationFrame(() => {
                jumpingRef.current = false
                programmaticRef.current = false
            })
        },
        [centeredLeft, slideElements],
    )

    const settleClones = useCallback(() => {
        const dom = nearestDomIndex()
        if (dom <= 0) {
            jumpToDomIndex(PANEL_COUNT)
            return
        }
        if (dom >= PANEL_COUNT + 1) {
            jumpToDomIndex(1)
        }
    }, [jumpToDomIndex, nearestDomIndex])

    const afterScrollSettles = useCallback((smooth: boolean, done: () => void) => {
        const track = trackRef.current
        let finished = false
        const finish = () => {
            if (finished) return
            finished = true
            if (track) track.removeEventListener('scrollend', finish)
            if (settleTimerRef.current) {
                clearTimeout(settleTimerRef.current)
                settleTimerRef.current = null
            }
            done()
        }
        if (smooth && track) {
            track.addEventListener('scrollend', finish)
            settleTimerRef.current = setTimeout(finish, 800)
            return
        }
        settleTimerRef.current = setTimeout(finish, 40)
    }, [])

    const goNext = useCallback(() => {
        const track = trackRef.current
        const currentDom = nearestDomIndex()
        const nextDom = Math.min(currentDom + 1, PANEL_COUNT + 1)
        const slide = slideElements()[nextDom]
        if (!track || !slide) return
        programmaticRef.current = true
        const smooth = !reducedMotion
        track.scrollTo({
            left: centeredLeft(track, slide),
            behavior: smooth ? 'smooth' : 'auto',
        })
        const real = realIndexFromDom(nextDom)
        activeRef.current = real
        setActive(real)
        afterScrollSettles(smooth, () => {
            programmaticRef.current = false
            settleClones()
            syncActiveFromScroll()
        })
    }, [
        afterScrollSettles,
        centeredLeft,
        nearestDomIndex,
        reducedMotion,
        settleClones,
        slideElements,
        syncActiveFromScroll,
    ])

    const goToReal = useCallback(
        (realIndex: number, opts?: { fromUser?: boolean; smooth?: boolean }) => {
            const track = trackRef.current
            if (!track || PANEL_COUNT === 0) return
            const target = ((realIndex % PANEL_COUNT) + PANEL_COUNT) % PANEL_COUNT
            const currentDom = nearestDomIndex()
            const currentReal = realIndexFromDom(currentDom)
            // Clockwise loop: going from last to first uses the leading clone.
            const useCloneEnd = currentReal === PANEL_COUNT - 1 && target === 0
            const useCloneStart = currentReal === 0 && target === PANEL_COUNT - 1
            const dom = useCloneEnd ? PANEL_COUNT + 1 : useCloneStart ? 0 : target + 1
            const slide = slideElements()[dom]
            if (!slide) return
            if (opts?.fromUser) markInteraction()
            programmaticRef.current = true
            const smooth = opts?.smooth ?? !reducedMotion
            track.scrollTo({
                left: centeredLeft(track, slide),
                behavior: smooth ? 'smooth' : 'auto',
            })
            activeRef.current = target
            setActive(target)
            afterScrollSettles(smooth, () => {
                programmaticRef.current = false
                settleClones()
                syncActiveFromScroll()
            })
        },
        [
            afterScrollSettles,
            centeredLeft,
            markInteraction,
            nearestDomIndex,
            reducedMotion,
            settleClones,
            slideElements,
            syncActiveFromScroll,
        ],
    )

    useLayoutEffect(() => {
        jumpToDomIndex(1)
    }, [jumpToDomIndex])

    useEffect(() => {
        const onResize = () => {
            jumpToDomIndex(activeRef.current + 1)
        }
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [jumpToDomIndex])

    useEffect(() => {
        const track = trackRef.current
        if (!track) return

        const onScroll = () => {
            syncActiveFromScroll()
            if (programmaticRef.current || jumpingRef.current) return
            setUserScrolling(true)
            markInteraction()
            if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current)
            scrollEndTimerRef.current = setTimeout(() => {
                setUserScrolling(false)
                settleClones()
                markInteraction()
            }, 180)
        }

        track.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            track.removeEventListener('scroll', onScroll)
            if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current)
        }
    }, [markInteraction, settleClones, syncActiveFromScroll])

    useEffect(() => {
        const root = rootRef.current
        if (!root || typeof IntersectionObserver === 'undefined') {
            setInView(true)
            return
        }
        const io = new IntersectionObserver(
            (entries) => {
                const hit = entries[0]
                setInView(Boolean(hit?.isIntersecting))
            },
            { threshold: 0.25 },
        )
        io.observe(root)
        return () => io.disconnect()
    }, [])

    useEffect(() => {
        const onVis = () => setTabVisible(document.visibilityState === 'visible')
        onVis()
        document.addEventListener('visibilitychange', onVis)
        return () => document.removeEventListener('visibilitychange', onVis)
    }, [])

    const rotationPaused =
        reducedMotion ||
        !inView ||
        !tabVisible ||
        userTouching ||
        userScrolling ||
        openName !== null ||
        PANEL_COUNT < 2

    useEffect(() => {
        if (rotationPaused) return
        const delay = resumeAfterMs > 0 ? resumeAfterMs : GENOMICS_CAROUSEL_DWELL_MS
        const id = window.setTimeout(() => {
            setResumeAfterMs(0)
            goNext()
        }, delay)
        return () => window.clearTimeout(id)
    }, [rotationPaused, resumeAfterMs, timerEpoch, goNext, active])

    const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        pointerStartXRef.current = event.clientX
        pointerMovedRef.current = false
        setUserTouching(true)
        markInteraction()
    }

    const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!userTouching) return
        if (Math.abs(event.clientX - pointerStartXRef.current) > 8) {
            pointerMovedRef.current = true
        }
    }

    const onPointerUp = () => {
        setUserTouching(false)
        markInteraction()
    }

    const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
        if (!pointerMovedRef.current) return
        event.preventDefault()
        event.stopPropagation()
        pointerMovedRef.current = false
    }

    const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            event.preventDefault()
            goNext()
            markInteraction()
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            event.preventDefault()
            goToReal(activeRef.current - 1, { fromUser: true, smooth: !reducedMotion })
        } else if (event.key === 'Home') {
            event.preventDefault()
            goToReal(0, { fromUser: true, smooth: !reducedMotion })
        } else if (event.key === 'End') {
            event.preventDefault()
            goToReal(PANEL_COUNT - 1, { fromUser: true, smooth: !reducedMotion })
        }
    }

    return (
        <div
            ref={rootRef}
            className="genomics-mobile-carousel -mx-5 mb-8 w-[calc(100%+2.5rem)] max-w-[100vw] sm:hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label="GeneX360 clinical panels"
            tabIndex={0}
            data-testid="genomics-mobile-carousel"
            data-auto-rotate={rotationPaused ? 'paused' : 'on'}
            data-dwell-ms={GENOMICS_CAROUSEL_DWELL_MS}
            data-resume-ms={GENOMICS_CAROUSEL_RESUME_MS}
            onKeyDown={onKeyDown}
        >
            <style>{`
                .genomics-mobile-track {
                    display: flex;
                    align-items: stretch;
                    gap: 12px;
                    width: 100%;
                    overflow-x: auto;
                    overflow-y: hidden;
                    scroll-snap-type: x mandatory;
                    scroll-padding-inline: 7.5vw;
                    -webkit-overflow-scrolling: touch;
                    overscroll-behavior-x: contain;
                    touch-action: pan-x pan-y;
                    scrollbar-width: none;
                    padding-left: 7.5vw;
                    padding-right: 7.5vw;
                }
                .genomics-mobile-track::-webkit-scrollbar {
                    display: none;
                }
                .genomics-mobile-slide {
                    flex: 0 0 85vw;
                    max-width: 85vw;
                    display: flex;
                    min-height: 0;
                    scroll-snap-align: center;
                    scroll-snap-stop: always;
                }
            `}</style>

            <div
                ref={trackRef}
                className="genomics-mobile-track"
                data-testid="genomics-mobile-track"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClickCapture={onClickCapture}
            >
                {SLIDES.map((slide, domIndex) => {
                    const isClone = slide.kind !== 'real'
                    return (
                        <div
                            key={`${slide.kind}-${slide.panel.slug}`}
                            className="genomics-mobile-slide"
                            data-carousel-slide={String(domIndex)}
                            data-slide-kind={slide.kind}
                            data-real-index={String(slide.realIndex)}
                            role={isClone ? undefined : 'group'}
                            aria-roledescription={isClone ? undefined : 'slide'}
                            aria-label={
                                isClone
                                    ? undefined
                                    : `${slide.panel.name}, ${slide.realIndex + 1} of ${PANEL_COUNT}`
                            }
                            aria-hidden={isClone ? true : undefined}
                            ref={(node) => {
                                if (!node) return
                                if (isClone) node.setAttribute('inert', '')
                                else node.removeAttribute('inert')
                            }}
                        >
                            <div className="flex h-full min-h-0 w-full flex-col [&_.genomics-panel]:h-full">
                                <GenomicsPanelCard
                                    panel={slide.panel}
                                    open={!isClone && openName === slide.panel.name}
                                    onOpen={() => {
                                        if (isClone) return
                                        setOpenName(slide.panel.name)
                                        markInteraction()
                                    }}
                                    onClose={() => {
                                        setOpenName((current) =>
                                            current === slide.panel.name ? null : current,
                                        )
                                    }}
                                    imageLoading="eager"
                                    imageSizes="85vw"
                                />
                            </div>
                        </div>
                    )
                })}
            </div>

            <div
                className="mt-4 flex shrink-0 items-center justify-center gap-2"
                role="tablist"
                aria-label="GeneX360 panels"
                data-testid="genomics-mobile-dots"
            >
                {GENOMICS_PANELS.map((panel, index) => {
                    const isActive = index === active
                    return (
                        <button
                            key={panel.slug}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Go to ${panel.name}, ${index + 1} of ${PANEL_COUNT}`}
                            data-testid={`genomics-mobile-dot-${index}`}
                            data-active={isActive ? 'true' : 'false'}
                            onClick={() => goToReal(index, { fromUser: true, smooth: !reducedMotion })}
                            className="flex h-11 min-h-[44px] min-w-[44px] items-center justify-center"
                        >
                            <span
                                className="block h-2 w-2 rounded-full transition-colors motion-reduce:transition-none"
                                style={{
                                    background: isActive ? '#2DA5A0' : 'rgba(255,255,255,0.28)',
                                }}
                            />
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
