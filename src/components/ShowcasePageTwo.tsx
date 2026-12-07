import React, { memo } from 'react';
import { ExpressivePullRefreshCard } from './ExpressivePullRefreshCard';
import { ExpressiveBottomSheetCard } from './ExpressiveBottomSheetCard';
import { ExpressiveNotificationCard } from './ExpressiveNotificationCard';
import { ExpressiveTimePickerCard } from './ExpressiveTimePickerCard';
import { ExpressiveSnackbarCard } from './ExpressiveSnackbarCard';
import { ExpressiveQuickTilesCard } from './ExpressiveQuickTilesCard';
import { ExpressiveStepperCard } from './ExpressiveStepperCard';
import { ExpressiveAccordionCard } from './ExpressiveAccordionCard';
import { ExpressiveRatingCard } from './ExpressiveRatingCard';
import { ExpressiveVolumeCard } from './ExpressiveVolumeCard';
import { ExpressiveChecklistCard } from './ExpressiveChecklistCard';
import { ExpressiveTabsCard } from './ExpressiveTabsCard';
import { ExpressiveAvatarStackCard } from './ExpressiveAvatarStackCard';
import { ExpressiveBadgeCard } from './ExpressiveBadgeCard';
import { ExpressiveDialCard } from './ExpressiveDialCard';

/**
 * Lazy-loaded Page 2 Bento showcase grid (cards 16–30) so initial bundle size
 * only includes above-the-fold Page 1 components.
 */
const ShowcasePageTwo = memo(function ShowcasePageTwo() {
  return (
    <main className="flex flex-col gap-3 sm:gap-4 flex-1">
      {/* Page 2 · Group A (16–21): Surfaces, Pickers & Quick Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-12 lg:h-[calc(100dvh-92px)] lg:min-h-[600px] gap-3 sm:gap-4">
        <ExpressivePullRefreshCard className="lg:col-start-1 lg:col-span-4 lg:row-start-1 lg:row-span-6" />
        <ExpressiveBottomSheetCard className="lg:col-start-5 lg:col-span-4 lg:row-start-1 lg:row-span-7" />
        <ExpressiveNotificationCard className="lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-5" />
        <ExpressiveTimePickerCard className="lg:col-start-1 lg:col-span-4 lg:row-start-7 lg:row-span-6" />
        <ExpressiveSnackbarCard className="lg:col-start-5 lg:col-span-4 lg:row-start-8 lg:row-span-5" />
        <ExpressiveQuickTilesCard className="lg:col-start-9 lg:col-span-4 lg:row-start-6 lg:row-span-7" />
      </div>

      {/* Page 2 · Group B (22–27): Steppers, Accordion, Rating, Volume, Checklist & Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-12 lg:h-[710px] xl:h-[740px] gap-3 sm:gap-4">
        <ExpressiveStepperCard className="lg:col-start-1 lg:col-span-4 lg:row-start-1 lg:row-span-5" />
        <ExpressiveAccordionCard className="lg:col-start-5 lg:col-span-4 lg:row-start-1 lg:row-span-7" />
        <ExpressiveRatingCard className="lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-5" />
        <ExpressiveVolumeCard className="lg:col-start-1 lg:col-span-4 lg:row-start-6 lg:row-span-7" />
        <ExpressiveChecklistCard className="lg:col-start-5 lg:col-span-4 lg:row-start-8 lg:row-span-5" />
        <ExpressiveTabsCard className="lg:col-start-9 lg:col-span-4 lg:row-start-6 lg:row-span-7" />
      </div>

      {/* Page 2 · Group C (28–30): Presence, Badges & Rotary Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:h-[340px] xl:h-[360px] gap-3 sm:gap-4">
        <ExpressiveAvatarStackCard className="lg:col-span-4" />
        <ExpressiveBadgeCard className="lg:col-span-4" />
        <ExpressiveDialCard className="md:col-span-2 lg:col-span-4" />
      </div>
    </main>
  );
});

export default ShowcasePageTwo;
