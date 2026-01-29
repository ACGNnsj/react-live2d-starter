/* eslint-disable */

import React from 'react';
import { getIconColor } from './helper';

const DEFAULT_STYLE = {
  display: 'block',
};

const IconNaicha01 = ({ size, color, style: _style, ...rest }) => {
  const style = _style ? { ...DEFAULT_STYLE, ..._style } : DEFAULT_STYLE;

  return (
    <svg viewBox="0 0 1024 1024" width={size + 'px'} height={size + 'px'} style={style} {...rest}>
      <path
        d="M597.312 938.688H640v42.688h-42.688z"
        fill={getIconColor(color, 0, '#F6B793')}
      />
      <path
        d="M682.688 384h42.688v42.688h-42.688z"
        fill={getIconColor(color, 1, '#C2E5F3')}
      />
      <path
        d="M725.312 384H768v42.688h-42.688zM768 384h42.688v42.688H768zM810.688 384h42.688v42.688h-42.688zM170.688 384h42.688v42.688h-42.688z"
        fill={getIconColor(color, 2, '#C2E5F3')}
      />
      <path
        d="M213.312 384H256v42.688h-42.688zM256 384h42.688v42.688H256zM298.688 384h42.688v42.688h-42.688z"
        fill={getIconColor(color, 3, '#C2E5F3')}
      />
      <path
        d="M341.312 384H384v42.688h-42.688zM384 384h42.688v42.688H384zM426.688 384h42.688v42.688h-42.688z"
        fill={getIconColor(color, 4, '#C2E5F3')}
      />
      <path
        d="M469.312 384H512v42.688h-42.688zM512 384h42.688v42.688H512zM554.688 384h42.688v42.688h-42.688z"
        fill={getIconColor(color, 5, '#C2E5F3')}
      />
      <path
        d="M597.312 384H640v42.688h-42.688zM640 384h42.688v42.688H640z"
        fill={getIconColor(color, 6, '#C2E5F3')}
      />
      <path
        d="M341.312 170.688H384v42.688h-42.688zM384 170.688h42.688v42.688H384z"
        fill={getIconColor(color, 7, '#FFFFFF')}
      />
      <path
        d="M298.688 213.312h42.688V256h-42.688zM298.688 256h42.688v42.688h-42.688zM426.688 128h42.688v42.688h-42.688z"
        fill={getIconColor(color, 8, '#FFFFFF')}
      />
      <path
        d="M298.688 170.688h42.688v42.688h-42.688zM426.688 170.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 9, '#E9F5F8')}
      />
      <path
        d="M469.312 170.688H512v42.688h-42.688zM256 213.312h42.688V256H256zM341.312 213.312H384V256h-42.688zM384 213.312h42.688V256H384z"
        fill={getIconColor(color, 10, '#E9F5F8')}
      />
      <path
        d="M426.688 213.312h42.688V256h-42.688z"
        fill={getIconColor(color, 11, '#E9F5F8')}
      />
      <path
        d="M469.312 213.312H512V256h-42.688zM256 256h42.688v42.688H256zM341.312 256H384v42.688h-42.688zM384 256h42.688v42.688H384zM426.688 256h42.688v42.688h-42.688z"
        fill={getIconColor(color, 12, '#E9F5F8')}
      />
      <path
        d="M469.312 256H512v42.688h-42.688zM256 298.688h42.688v42.688H256zM298.688 298.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 13, '#E9F5F8')}
      />
      <path
        d="M341.312 298.688H384v42.688h-42.688zM384 298.688h42.688v42.688H384zM426.688 298.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 14, '#E9F5F8')}
      />
      <path
        d="M469.312 298.688H512v42.688h-42.688zM512 170.688h42.688v42.688H512z"
        fill={getIconColor(color, 15, '#E9F5F8')}
      />
      <path
        d="M512 213.312h42.688V256H512zM512 256h42.688v42.688H512zM512 298.688h42.688v42.688H512zM554.688 170.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 16, '#E9F5F8')}
      />
      <path
        d="M554.688 213.312h42.688V256h-42.688zM554.688 256h42.688v42.688h-42.688zM554.688 298.688h42.688v42.688h-42.688zM597.312 170.688H640v42.624h-42.688z"
        fill={getIconColor(color, 17, '#E9F5F8')}
      />
      <path
        d="M597.312 213.312H640V256h-42.688zM640 256h42.688v42.688H640zM682.688 213.312h42.624V256h-42.624zM682.688 170.688h42.688v42.624h-42.688zM426.688 85.312h42.688V128h-42.688z"
        fill={getIconColor(color, 18, '#E9F5F8')}
      />
      <path
        d="M469.312 85.312H512V128h-42.688zM512 85.312h42.688V128H512zM554.688 85.312h42.688V128h-42.688zM682.688 298.688h42.688v42.688h-42.688zM725.312 256H768v42.688h-42.688z"
        fill={getIconColor(color, 19, '#E9F5F8')}
      />
      <path
        d="M725.312 298.688H768v42.688h-42.688zM341.312 128H384v42.688h-42.688zM384 128h42.688v42.688H384zM469.312 128H512v42.688h-42.688zM512 128h42.688v42.688H512zM554.688 128h42.688v42.688h-42.688z"
        fill={getIconColor(color, 20, '#E9F5F8')}
      />
      <path
        d="M597.312 128H640v42.688h-42.688zM640 298.688h42.688v42.688H640zM682.688 256h42.688v42.688h-42.688zM725.312 213.312H768V256h-42.688z"
        fill={getIconColor(color, 21, '#E9F5F8')}
      />
      <path
        d="M682.688 469.312h42.688V512h-42.688z"
        fill={getIconColor(color, 22, '#F6B793')}
      />
      <path
        d="M725.312 469.312H768V512h-42.688zM682.688 512h42.688v42.688h-42.688z"
        fill={getIconColor(color, 23, '#F6B793')}
      />
      <path
        d="M725.312 512H768v42.688h-42.688zM682.688 554.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 24, '#F6B793')}
      />
      <path
        d="M682.688 597.312h42.688V640h-42.688z"
        fill={getIconColor(color, 25, '#F6B793')}
      />
      <path
        d="M725.312 554.688H768v42.688h-42.688zM682.688 640h42.688v42.688h-42.688zM682.688 682.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 26, '#F6B793')}
      />
      <path
        d="M682.688 725.312h42.688V768h-42.688zM682.688 853.312h42.688V896h-42.688zM682.688 896h42.688v42.688h-42.688z"
        fill={getIconColor(color, 27, '#F6B793')}
      />
      <path
        d="M682.688 810.688h42.688v42.688h-42.688zM682.688 768h42.688v42.688h-42.688z"
        fill={getIconColor(color, 28, '#F6B793')}
      />
      <path
        d="M640 469.312h42.688V512H640zM640 512h42.688v42.688H640zM640 554.688h42.688v42.688H640z"
        fill={getIconColor(color, 29, '#FBD7B7')}
      />
      <path
        d="M640 597.312h42.688V640H640zM640 640h42.688v42.688H640zM640 682.688h42.688v42.688H640z"
        fill={getIconColor(color, 30, '#F6B793')}
      />
      <path
        d="M640 725.312h42.688V768H640zM640 768h42.688v42.688H640z"
        fill={getIconColor(color, 31, '#F6B793')}
      />
      <path
        d="M640 810.688h42.688v42.688H640z"
        fill={getIconColor(color, 32, '#7F5437')}
      />
      <path
        d="M640 853.312h42.688V896H640zM640 938.688h42.688v42.688H640z"
        fill={getIconColor(color, 33, '#F6B793')}
      />
      <path
        d="M298.688 469.312h42.688V512h-42.688zM384 469.312h42.688V512H384zM426.688 469.312h42.688V512h-42.688zM512 469.312h42.688V512H512z"
        fill={getIconColor(color, 34, '#FBD7B7')}
      />
      <path
        d="M298.688 512h42.688v42.688h-42.688z"
        fill={getIconColor(color, 35, '#FFFFFF')}
      />
      <path
        d="M384 512h42.688v42.688H384zM426.688 512h42.688v42.688h-42.688zM554.688 512h42.688v42.688h-42.688z"
        fill={getIconColor(color, 36, '#FBD7B7')}
      />
      <path
        d="M298.688 554.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 37, '#FFFFFF')}
      />
      <path
        d="M384 554.688h42.688v42.688H384zM426.688 554.688h42.688v42.688h-42.688zM298.688 597.312h42.688V640h-42.688z"
        fill={getIconColor(color, 38, '#FBD7B7')}
      />
      <path
        d="M426.688 597.312h42.688V640h-42.688zM512 554.688h42.688v42.688H512z"
        fill={getIconColor(color, 39, '#FBD7B7')}
      />
      <path
        d="M512 597.312h42.688V640H512zM298.688 640h42.688v42.688h-42.688z"
        fill={getIconColor(color, 40, '#FBD7B7')}
      />
      <path
        d="M341.312 640H384v42.688h-42.688z"
        fill={getIconColor(color, 41, '#FFFFFF')}
      />
      <path
        d="M384 640h42.688v42.688H384zM426.688 640h42.688v42.688h-42.688z"
        fill={getIconColor(color, 42, '#FBD7B7')}
      />
      <path
        d="M469.312 640H512v42.688h-42.688zM512 640h42.688v42.688H512zM597.312 640H640v42.688h-42.688zM298.688 682.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 43, '#FBD7B7')}
      />
      <path
        d="M341.312 682.688H384v42.688h-42.688z"
        fill={getIconColor(color, 44, '#FFFFFF')}
      />
      <path
        d="M384 682.688h42.688v42.688H384zM426.688 682.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 45, '#FBD7B7')}
      />
      <path
        d="M469.312 682.688H512v42.688h-42.688zM512 682.688h42.688v42.688H512zM597.312 682.688H640v42.688h-42.688z"
        fill={getIconColor(color, 46, '#FBD7B7')}
      />
      <path
        d="M341.312 725.312H384V768h-42.688z"
        fill={getIconColor(color, 47, '#FFFFFF')}
      />
      <path
        d="M384 725.312h42.688V768H384zM426.688 725.312h42.688V768h-42.688z"
        fill={getIconColor(color, 48, '#FBD7B7')}
      />
      <path
        d="M469.312 725.312H512V768h-42.688zM384 768h42.688v42.688H384z"
        fill={getIconColor(color, 49, '#FBD7B7')}
      />
      <path
        d="M426.688 768h42.688v42.688h-42.688z"
        fill={getIconColor(color, 50, '#7F5437')}
      />
      <path
        d="M469.312 768H512v42.688h-42.688zM512 725.312h42.688V768H512zM512 768h42.688v42.688H512zM469.312 810.688H512v42.688h-42.688zM298.688 768h42.688v42.688h-42.688zM298.688 810.688h42.688v42.688h-42.688zM597.312 768H640v42.688h-42.688zM554.688 810.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 51, '#FBD7B7')}
      />
      <path
        d="M298.688 853.312h42.688V896h-42.688z"
        fill={getIconColor(color, 52, '#FBD7B7')}
      />
      <path
        d="M341.312 853.312H384V896h-42.688zM384 853.312h42.688V896H384zM512 853.312h42.688V896H512zM554.688 853.312h42.688V896h-42.688z"
        fill={getIconColor(color, 53, '#FBD7B7')}
      />
      <path
        d="M597.312 853.312H640V896h-42.688zM298.688 896h42.688v42.688h-42.688z"
        fill={getIconColor(color, 54, '#FBD7B7')}
      />
      <path
        d="M341.312 896H384v42.688h-42.688zM426.688 896h42.688v42.688h-42.688z"
        fill={getIconColor(color, 55, '#FBD7B7')}
      />
      <path
        d="M341.312 938.688H384v42.688h-42.688zM384 938.688h42.688v42.688H384zM426.688 938.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 56, '#F6B793')}
      />
      <path
        d="M469.312 938.688H512v42.688h-42.688z"
        fill={getIconColor(color, 57, '#F6B793')}
      />
      <path
        d="M512 896h42.688v42.688H512z"
        fill={getIconColor(color, 58, '#FBD7B7')}
      />
      <path
        d="M512 938.688h42.688v42.688H512zM554.688 938.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 59, '#F6B793')}
      />
      <path
        d="M597.312 896H640v42.688h-42.688z"
        fill={getIconColor(color, 60, '#FBD7B7')}
      />
      <path
        d="M554.688 768h42.688v42.688h-42.688z"
        fill={getIconColor(color, 61, '#221714')}
      />
      <path
        d="M597.312 725.312H640V768h-42.688zM426.688 853.312h42.688V896h-42.688z"
        fill={getIconColor(color, 62, '#FBD7B7')}
      />
      <path
        d="M469.312 853.312H512V896h-42.688z"
        fill={getIconColor(color, 63, '#7F5437')}
      />
      <path
        d="M256 469.312h42.688V512H256zM341.312 469.312H384V512h-42.688zM469.312 469.312H512V512h-42.688zM256 512h42.688v42.688H256zM341.312 512H384v42.688h-42.688zM469.312 512H512v42.688h-42.688zM512 512h42.688v42.688H512zM554.688 469.312h42.688V512h-42.688zM256 554.688h42.688v42.688H256zM341.312 554.688H384v42.688h-42.688zM469.312 554.688H512v42.688h-42.688z"
        fill={getIconColor(color, 64, '#FBD7B7')}
      />
      <path
        d="M341.312 597.312H384V640h-42.688z"
        fill={getIconColor(color, 65, '#FFFFFF')}
      />
      <path
        d="M384 597.312h42.688V640H384zM469.312 597.312H512V640h-42.688zM554.688 554.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 66, '#FBD7B7')}
      />
      <path
        d="M554.688 597.312h42.688V640h-42.688zM298.688 725.312h42.688V768h-42.688zM341.312 768H384v42.688h-42.688zM384 810.688h42.688v42.688H384z"
        fill={getIconColor(color, 67, '#FBD7B7')}
      />
      <path
        d="M256 170.688h42.688v42.688H256zM213.312 213.312H256V256h-42.688zM213.312 256H256v42.688h-42.688zM213.312 298.688H256v42.688h-42.688zM597.312 256H640v42.688h-42.688zM597.312 298.688H640v42.688h-42.688zM640 213.312h42.688V256H640zM640 170.688h42.688v42.624H640zM725.312 170.688H768v42.624h-42.688zM426.688 42.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 68, '#221714')}
      />
      <path
        d="M469.312 42.688H512v42.688h-42.688zM341.312 85.312H384V128h-42.688zM384 85.312h42.688V128H384zM512 42.688h42.688v42.688H512zM554.688 42.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 69, '#221714')}
      />
      <path
        d="M597.312 85.312H640V128h-42.688zM640 42.688h42.688v42.688H640z"
        fill={getIconColor(color, 70, '#221714')}
      />
      <path
        d="M640 85.312h42.688V128H640zM768 213.312h42.688V256H768zM768 256h42.688v42.688H768zM768 298.688h42.688v42.688H768zM682.688 426.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 71, '#221714')}
      />
      <path
        d="M725.312 426.688H768v42.688h-42.688zM768 426.688h42.688v42.688H768z"
        fill={getIconColor(color, 72, '#221714')}
      />
      <path
        d="M768 469.312h42.688V512H768zM768 512h42.688v42.688H768zM725.312 597.312H768V640h-42.688zM725.312 640H768v42.688h-42.688zM768 554.688h42.688v42.688H768zM725.312 682.688H768v42.688h-42.688z"
        fill={getIconColor(color, 73, '#221714')}
      />
      <path
        d="M725.312 725.312H768V768h-42.688zM725.312 768H768v42.688h-42.688zM810.688 426.688h42.688v42.688h-42.688zM853.312 384H896v42.688h-42.688zM128 384h42.688v42.688H128zM170.688 426.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 74, '#221714')}
      />
      <path
        d="M213.312 426.688H256v42.688h-42.688zM256 426.688h42.688v42.688H256zM298.688 426.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 75, '#221714')}
      />
      <path
        d="M341.312 426.688H384v42.688h-42.688zM384 426.688h42.688v42.688H384zM426.688 426.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 76, '#221714')}
      />
      <path
        d="M469.312 426.688H512v42.688h-42.688zM213.312 469.312H256V512h-42.688zM512 426.688h42.688v42.688H512zM213.312 512H256v42.688h-42.688zM554.688 426.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 77, '#221714')}
      />
      <path
        d="M597.312 426.688H640v42.688h-42.688z"
        fill={getIconColor(color, 78, '#221714')}
      />
      <path
        d="M597.312 469.312H640V512h-42.688zM597.312 512H640v42.688h-42.688zM213.312 554.688H256v42.688h-42.688zM256 640h42.688v42.688H256zM597.312 554.688H640v42.688h-42.688z"
        fill={getIconColor(color, 79, '#221714')}
      />
      <path
        d="M597.312 597.312H640V640h-42.688zM554.688 640h42.688v42.688h-42.688zM256 682.688h42.688v42.688H256zM554.688 682.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 80, '#221714')}
      />
      <path
        d="M554.688 725.312h42.688V768h-42.688z"
        fill={getIconColor(color, 81, '#221714')}
      />
      <path
        d="M426.688 810.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 82, '#FBD7B7')}
      />
      <path
        d="M256 768h42.688v42.688H256zM256 810.688h42.688v42.688H256z"
        fill={getIconColor(color, 83, '#221714')}
      />
      <path
        d="M341.312 810.688H384v42.688h-42.688z"
        fill={getIconColor(color, 84, '#7F5437')}
      />
      <path
        d="M256 896h42.688v42.688H256z"
        fill={getIconColor(color, 85, '#221714')}
      />
      <path
        d="M384 896h42.688v42.688H384z"
        fill={getIconColor(color, 86, '#7F5437')}
      />
      <path
        d="M469.312 896H512v42.688h-42.688z"
        fill={getIconColor(color, 87, '#FBD7B7')}
      />
      <path
        d="M298.688 938.688h42.688v42.688h-42.688z"
        fill={getIconColor(color, 88, '#221714')}
      />
      <path
        d="M554.688 896h42.688v42.688h-42.688z"
        fill={getIconColor(color, 89, '#7F5437')}
      />
      <path
        d="M682.688 938.688h42.688v42.688h-42.688zM725.312 853.312H768V896h-42.688zM725.312 896H768v42.688h-42.688z"
        fill={getIconColor(color, 90, '#221714')}
      />
      <path
        d="M512 810.688h42.688v42.688H512z"
        fill={getIconColor(color, 91, '#FBD7B7')}
      />
      <path
        d="M725.312 810.688H768v42.688h-42.688zM298.688 128h42.688v42.688h-42.688zM170.688 341.312h42.688V384h-42.688z"
        fill={getIconColor(color, 92, '#221714')}
      />
      <path
        d="M213.312 341.312H256V384h-42.688zM256 341.312h42.688V384H256zM298.688 341.312h42.688V384h-42.688z"
        fill={getIconColor(color, 93, '#221714')}
      />
      <path
        d="M341.312 341.312H384V384h-42.688zM384 341.312h42.688V384H384zM426.688 341.312h42.688V384h-42.688z"
        fill={getIconColor(color, 94, '#221714')}
      />
      <path
        d="M469.312 341.312H512V384h-42.688zM512 341.312h42.688V384H512zM554.688 341.312h42.688V384h-42.688z"
        fill={getIconColor(color, 95, '#221714')}
      />
      <path
        d="M597.312 341.312H640V384h-42.688zM640 128h42.688v42.688H640zM640 341.312h42.688V384H640zM640 426.688h42.688v42.688H640zM682.688 0h42.688v42.688h-42.688zM682.688 128h42.688v42.688h-42.688zM682.688 341.312h42.688V384h-42.688z"
        fill={getIconColor(color, 96, '#221714')}
      />
      <path
        d="M725.312 0H768v42.688h-42.688zM725.312 341.312H768V384h-42.688zM768 0h42.688v42.688H768zM768 341.312h42.688V384H768zM810.688 341.312h42.688V384h-42.688zM298.688 981.312h42.688V1024h-42.688z"
        fill={getIconColor(color, 97, '#221714')}
      />
      <path
        d="M341.312 981.312H384V1024h-42.688zM384 981.312h42.688V1024H384zM426.688 981.312h42.688V1024h-42.688z"
        fill={getIconColor(color, 98, '#221714')}
      />
      <path
        d="M469.312 981.312H512V1024h-42.688zM512 981.312h42.688V1024H512zM554.688 981.312h42.688V1024h-42.688z"
        fill={getIconColor(color, 99, '#221714')}
      />
      <path
        d="M597.312 981.312H640V1024h-42.688z"
        fill={getIconColor(color, 100, '#221714')}
      />
      <path
        d="M640 896h42.688v42.688H640z"
        fill={getIconColor(color, 101, '#7F5437')}
      />
      <path
        d="M640 981.312h42.688V1024H640zM682.688 981.312h42.688V1024h-42.688zM256 597.312h42.688V640H256zM256 725.312h42.688V768H256z"
        fill={getIconColor(color, 102, '#221714')}
      />
      <path
        d="M597.312 810.688H640v42.688h-42.688z"
        fill={getIconColor(color, 103, '#FBD7B7')}
      />
      <path
        d="M256 853.312h42.688V896H256z"
        fill={getIconColor(color, 104, '#221714')}
      />
    </svg>
  );
};

IconNaicha01.defaultProps = {
  size: 18,
};

export default IconNaicha01;
