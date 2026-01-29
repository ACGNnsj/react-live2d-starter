/* eslint-disable */

import React from 'react';
import { getIconColor } from './helper';

const DEFAULT_STYLE = {
  display: 'block',
};

const IconIconXiaokonglongpenhuo = ({ size, color, style: _style, ...rest }) => {
  const style = _style ? { ...DEFAULT_STYLE, ..._style } : DEFAULT_STYLE;

  return (
    <svg viewBox="0 0 1024 1024" width={size + 'px'} height={size + 'px'} style={style} {...rest}>
      <path
        d="M227.556 455.109H113.778V227.555h113.778v227.554zM113.777 227.555v113.777H0V227.555h113.777z"
        fill={getIconColor(color, 0, '#F97270')}
      />
      <path
        d="M568.889 455.109v113.778H455.111V455.109h113.778z"
        fill={getIconColor(color, 1, '#DE6768')}
      />
      <path
        d="M455.111 341.332v113.777H341.333V341.332h113.778z m227.555 0v113.777H568.889V341.332h113.777z"
        fill={getIconColor(color, 2, '#222423')}
      />
      <path
        d="M1024 796.445H910.223V682.668H1024v113.777zM910.222 682.668H796.444V568.891h113.778v113.777z m0-113.781H796.444V341.332h113.778v227.555zM796.444 341.332H682.667V227.555h113.777v113.777zM682.666 227.555H568.889V113.777h113.777v113.778z"
        fill={getIconColor(color, 3, '#FDD389')}
      />
      <path
        d="M682.666 910.223H568.889V1024H455.111V796.445H341.333V682.668h113.778V568.891h227.555v341.332z m113.778-227.555h113.778v227.555H796.444V1024H682.667V568.891h113.777v113.777zM1024 910.223H910.223V796.445H1024v113.778zM455.111 568.887H341.333V455.109h113.778v113.778z m227.555 0H568.889V455.109h113.777v113.778z m113.778 0H682.667V341.332h113.777v227.555zM568.889 227.555h113.777v113.777H568.889v113.777H455.111V341.332H341.333V227.555h113.778V113.777h113.778v113.778z"
        fill={getIconColor(color, 4, '#C1E68F')}
      />
      <path
        d="M341.333 568.887H113.778V455.109h227.555v113.778zM113.777 341.332v113.777H0V341.332h113.777z"
        fill={getIconColor(color, 5, '#FDA59F')}
      />
    </svg>
  );
};

IconIconXiaokonglongpenhuo.defaultProps = {
  size: 18,
};

export default IconIconXiaokonglongpenhuo;
