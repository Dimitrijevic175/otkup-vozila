import { useTranslation } from 'react-i18next'

import { TowScene } from '@/components/TowScene/TowScene'
import { towStory } from '@/components/TowScene/towStory'
import { sectionIds } from '@/config/routes'
import { useTowStory } from '@/hooks/TowService/useTowStory'
import { City, House } from './Scenery'

const firstFrame = towStory(0)

/**
 * The section is taller than the screen: its content stays pinned while scrolling plays the story.
 * It is pinned by its bottom edge, so where the text needs more than one screen it scrolls first and
 * the drawing still stays in view. The negative scroll margin cancels the page's scroll padding, so a
 * link lands exactly where the story starts. With reduced motion the last picture stands still.
 */
export function TowService() {
  const { t } = useTranslation()
  const ref = useTowStory()

  return (
    <section
      ref={ref}
      id={sectionIds.towing}
      aria-labelledby="towing-title"
      data-phase={firstFrame.phase}
      className="group flex h-[calc(var(--svh)*300)] -scroll-mt-20 flex-col justify-end motion-reduce:h-auto lg:h-[calc(var(--svh)*340)] lg:motion-reduce:h-auto"
    >
      <div className="sticky bottom-0 flex min-h-[calc(var(--svh)*100)] flex-col overflow-x-clip pt-24 pb-6 after:flex-1 motion-reduce:min-h-0 lg:pt-32 lg:pb-12">
        <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[101.2rem] flex-[2_0_auto] content-start gap-x-16 gap-y-4 pb-8 lg:w-[92%] lg:grid-cols-[5fr_6fr]">
          <h2
            id="towing-title"
            className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {t('towing.title')}
          </h2>
          <p className="max-w-[32em] text-lg text-pretty text-muted-foreground lg:text-2xl lg:leading-normal">
            {t('towing.text')}
          </p>
        </div>
        {/* 49vw: the loaded truck exactly fits a phone's width. Spare height goes two parts above the drawing, one below. */}
        <div className="h-[min(49vw,max(24rem,calc(var(--svh)*44)),calc(var(--svh)*70))] shrink-0">
          <TowScene label={t('towing.scene')} frame={firstFrame}>
            <City frame={firstFrame} />
            <House />
          </TowScene>
        </div>
      </div>
    </section>
  )
}
