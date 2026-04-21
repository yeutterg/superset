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
/* eslint-disable theme-colors/no-literal-colors */
import { type SerializableThemeConfig, ThemeAlgorithm } from './types';

const exampleThemes: Record<string, SerializableThemeConfig> = {
  superset: {
    token: {
      colorBgElevated: '#fafafa',
    },
  },
  supersetDark: {
    token: {},
    algorithm: ThemeAlgorithm.DARK,
  },
  supersetCompact: {
    token: {},
    algorithm: ThemeAlgorithm.COMPACT,
  },
  funky: {
    token: {
      colorPrimary: '#f759ab', // hot pink
      colorSuccess: '#52c41a',
      colorWarning: '#faad14',
      colorError: '#ff4d4f',
      colorInfo: '#40a9ff',
      borderRadius: 12,
      fontFamily: 'Comic Sans MS, cursive',
    },
    algorithm: ThemeAlgorithm.DEFAULT,
  },
  funkyDark: {
    token: {
      colorPrimary: '#f759ab', // hot pink
      colorSuccess: '#52c41a',
      colorWarning: '#faad14',
      colorError: '#ff4d4f',
      colorInfo: '#40a9ff',
      borderRadius: 12,
      fontFamily: 'Comic Sans MS, cursive',
    },
    algorithm: ThemeAlgorithm.DARK,
  },
  // VS Code "Default Light+" inspired variant.
  // Palette source: VS Code default light theme
  //   editor.background        -> colorBgBase        (#FFFFFF)
  //   editor.foreground        -> colorTextBase      (#000000)
  //   activityBar.background   -> Layout.siderBg     (#2C2C2C)
  //   accent (focusBorder)     -> colorPrimary       (#0066B8)
  vsCodeLight: {
    token: {
      colorPrimary: '#0066B8',
      colorBgBase: '#FFFFFF',
      colorTextBase: '#000000',
    },
    components: {
      Layout: {
        siderBg: '#2C2C2C',
        triggerBg: '#2C2C2C',
        triggerColor: '#FFFFFF',
      },
      Menu: {
        darkItemBg: '#2C2C2C',
        darkSubMenuItemBg: '#2C2C2C',
      },
    },
    algorithm: ThemeAlgorithm.DEFAULT,
  },
};
export default exampleThemes;
