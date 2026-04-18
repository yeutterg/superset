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
import {
  DashboardVirtualizationMode,
  isDashboardVirtualizationEnabled,
} from './isDashboardVirtualizationEnabled';

test('returns true for Viewport virtualization mode', () => {
  expect(
    isDashboardVirtualizationEnabled(DashboardVirtualizationMode.Viewport),
  ).toBe(true);
});

test('returns true for Paginated virtualization mode', () => {
  expect(
    isDashboardVirtualizationEnabled(DashboardVirtualizationMode.Paginated),
  ).toBe(true);
});

test('returns false for None virtualization mode', () => {
  expect(
    isDashboardVirtualizationEnabled(DashboardVirtualizationMode.None),
  ).toBe(false);
});

test('returns false for an unrecognized mode value', () => {
  expect(
    isDashboardVirtualizationEnabled(
      'UNKNOWN' as unknown as DashboardVirtualizationMode,
    ),
  ).toBe(false);
});

test('returns false when given a falsy value such as undefined', () => {
  expect(
    isDashboardVirtualizationEnabled(
      undefined as unknown as DashboardVirtualizationMode,
    ),
  ).toBe(false);
});

test('DashboardVirtualizationMode exposes the expected string values', () => {
  expect(DashboardVirtualizationMode.None).toBe('NONE');
  expect(DashboardVirtualizationMode.Viewport).toBe('VIEWPORT');
  expect(DashboardVirtualizationMode.Paginated).toBe('PAGINATED');
});
