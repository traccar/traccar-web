import { grey } from '@mui/material/colors';
import { createTheme } from '@mui/material';
import { loadImage, prepareIcon } from './mapUtil';
import { mapIcons, eventIcons } from './mapIcons';

import directionSvg from '../../resources/images/direction.svg';
import backgroundSvg from '../../resources/images/background.svg';

const theme = createTheme({
  palette: {
    neutral: { main: grey[500] },
  },
});

const loadImages = async () => {
  const mapImages = {};
  const background = await loadImage(backgroundSvg);
  mapImages.background = prepareIcon(background);
  mapImages.direction = prepareIcon(await loadImage(directionSvg));
  await Promise.all(
    Object.keys(mapIcons).map(async (key) => {
      const icon = await loadImage(mapIcons[key]);
      ['info', 'success', 'error', 'neutral'].forEach((color) => {
        mapImages[`${key}-${color}`] = prepareIcon(background, icon, theme.palette[color].main);
      });
    }),
  );
  await Promise.all(
    Object.keys(eventIcons).map((key) =>
      loadImage(eventIcons[key]).then((icon) => {
        mapImages[key] = prepareIcon(background, icon, theme.palette.neutral.main);
      }),
    ),
  );
  return mapImages;
};

let images;

export default () => {
  images ??= loadImages().catch((error) => {
    images = undefined;
    throw error;
  });
  return images;
};
