/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { useMemo } from 'react';
import { Filter, ChartCustomization } from '@superset-ui/core';
import { useTheme } from '@apache-superset/core/theme';
import { useSelector } from 'react-redux';
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from 'src/dashboard/types';
import { selectChartCustomizationFromRedux } from 'src/dashboard/components/nativeFilters/state';
import {
  getRelatedCharts,
  getRelatedChartsForChartCustomization,
} from './getRelatedCharts';

const unfocusedChartStyles = {
  opacity: 0.3,
  pointerEvents: 'none' as const,
};

const EMPTY = {};
const EMPTY_SET: ReadonlySet<number> = new Set<number>();

const selectNativeFilters = (state: RootState) => state.nativeFilters;
const selectSlices = (state: RootState) => state.sliceEntities.slices;

// Memoized: computes the set of chart IDs related to the currently focused /
// hovered native filter. Shared across every chart on the dashboard so the
// scope expansion runs at most once per relevant state change, rather than
// once per chart per render.
const selectHighlightedFilterRelatedChartIds = createSelector(
  [selectNativeFilters, selectSlices],
  (nativeFilters, slices): ReadonlySet<number> | null => {
    const highlightedFilterId =
      nativeFilters?.focusedFilterId || nativeFilters?.hoveredFilterId;
    if (!highlightedFilterId) {
      return null;
    }
    const filter = nativeFilters?.filters?.[highlightedFilterId as string];
    if (!filter) {
      return EMPTY_SET;
    }
    return new Set(
      getRelatedCharts(
        highlightedFilterId as string,
        filter as Filter,
        slices || {},
      ),
    );
  },
);

// Memoized: same idea for the hovered chart customization highlight.
const selectHighlightedCustomizationRelatedChartIds = createSelector(
  [selectNativeFilters, selectSlices, selectChartCustomizationFromRedux],
  (
    nativeFilters,
    slices,
    chartCustomizationItems,
  ): ReadonlySet<number> | null => {
    const highlightedChartCustomizationId = (
      nativeFilters as { hoveredChartCustomizationId?: string } | undefined
    )?.hoveredChartCustomizationId;
    if (!highlightedChartCustomizationId) {
      return null;
    }
    const customizationItem = chartCustomizationItems.find(
      item => item.id === highlightedChartCustomizationId,
    );
    if (!customizationItem || !('targets' in customizationItem)) {
      return EMPTY_SET;
    }
    return new Set(
      getRelatedChartsForChartCustomization(
        customizationItem as ChartCustomization,
        slices || {},
      ),
    );
  },
);

const useFilterFocusHighlightStyles = (chartId: number) => {
  const theme = useTheme();

  const focusedChartStyles = useMemo(
    () => ({
      borderColor: theme.colorPrimaryBorder,
      opacity: 1,
      boxShadow: `0px 0px ${theme.sizeUnit * 3}px ${theme.colorPrimary}`,
      pointerEvents: 'auto',
    }),
    [theme],
  );

  const filterRelatedChartIds = useSelector(
    selectHighlightedFilterRelatedChartIds,
  );
  const customizationRelatedChartIds = useSelector(
    selectHighlightedCustomizationRelatedChartIds,
  );

  if (!filterRelatedChartIds && !customizationRelatedChartIds) {
    return EMPTY;
  }

  if (filterRelatedChartIds?.has(chartId)) {
    return focusedChartStyles;
  }

  if (customizationRelatedChartIds?.has(chartId)) {
    return focusedChartStyles;
  }

  // inline styles are used here due to a performance issue when adding/changing a class, which causes a reflow
  return unfocusedChartStyles;
};

export default useFilterFocusHighlightStyles;
