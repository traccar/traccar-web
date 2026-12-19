export const loadImage = (url) =>
  new Promise((imageLoaded, reject) => {
    const image = new Image();
    image.onload = () => imageLoaded(image);
    image.onerror = reject;
    image.src = url;
  });

const canvasTintImage = (image, color) => {
  const canvas = document.createElement('canvas');
  canvas.width = image.width * devicePixelRatio;
  canvas.height = image.height * devicePixelRatio;
  canvas.style.width = `${image.width}px`;
  canvas.style.height = `${image.height}px`;

  const context = canvas.getContext('2d');

  context.save();
  context.fillStyle = color;
  context.globalAlpha = 1;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = 'destination-atop';
  context.globalAlpha = 1;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  context.restore();

  return canvas;
};

export const prepareIcon = (background, icon, color) => {
  const canvas = document.createElement('canvas');
  const width = background?.width ?? 48;
  const height = background?.height ?? 48;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const context = canvas.getContext('2d');
  if (background) {
    context.drawImage(background, 0, 0, canvas.width, canvas.height);
  }

  if (icon) {
    const iconRatio = background ? 0.5 : 1;
    const scale = Math.min(canvas.width / icon.width, canvas.height / icon.height) * iconRatio;
    const imageWidth = icon.width * scale;
    const imageHeight = icon.height * scale;
    context.drawImage(
      color ? canvasTintImage(icon, color) : icon,
      (canvas.width - imageWidth) / 2,
      (canvas.height - imageHeight) / 2,
      imageWidth,
      imageHeight,
    );
  }

  return context.getImageData(0, 0, canvas.width, canvas.height);
};
