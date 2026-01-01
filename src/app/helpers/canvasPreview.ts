// Importing the PixelCrop type from the react-image-crop package
import { PixelCrop } from "react-image-crop";

// Defining an async function called canvasPreview that takes in an HTMLImageElement, an HTMLCanvasElement, a PixelCrop object, and a maxResultSize number (with a default value of 1024)
export async function canvasPreview(
  image: HTMLImageElement,
  canvas: HTMLCanvasElement,
  crop: PixelCrop,
  maxResultSize = 1024
) {
  // Getting the 2d context of the canvas element
  const ctx = canvas.getContext("2d");
  // Throwing an error if the 2d context is not available
  if (!ctx) {
    throw new Error("No 2d context");
  }
  // Calculating the scale factor for the image's width and height
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  // Calculating the width and height of the canvas based on the crop and scale factors
  const canvasWidth = Math.floor(crop.width * scaleX);
  const canvasHeight = Math.floor(crop.height * scaleY);
  // Calculating the maximum dimension of the canvas and the scale ratio based on the maxResultSize
  // Setting the width and height of the canvas based on the scale ratio and the original canvas dimensions
  canvas.width = Math.floor(canvasWidth);
  canvas.height = Math.floor(canvasHeight);
  ctx.scale(1, 1);
  if (Math.max(canvasWidth, canvasHeight) > maxResultSize) {
    const maxDimension = Math.max(canvasWidth, canvasHeight);
    const scaleRatio = maxDimension / maxResultSize;
    canvas.width = Math.floor(canvasWidth / scaleRatio);
    canvas.height = Math.floor(canvasHeight / scaleRatio);
    ctx.scale(1 / scaleRatio, 1 / scaleRatio);
  }
  // Setting the image smoothing quality to high
  ctx.imageSmoothingQuality = "high";
  // Calculating the crop coordinates based on the scale factors
  const cropX = crop.x * scaleX;
  const cropY = crop.y * scaleY;
  // Calculating the center coordinates of the image
  const centerX = image.naturalWidth / 2;
  const centerY = image.naturalHeight / 2;
  // Saving the current context state
  ctx.save();
  // Translating the context to the crop coordinates
  ctx.translate(-cropX, -cropY);
  // Translating the context to the center of the image
  ctx.translate(centerX, centerY);
  // Translating the context back to the original position
  ctx.translate(-centerX, -centerY);
  // Drawing the image onto the canvas with the specified dimensions and coordinates
  ctx.drawImage(
    image,
    0,
    0,
    image.naturalWidth,
    image.naturalHeight,
    0,
    0,
    image.naturalWidth,
    image.naturalHeight
  );
  // Restoring the previous context state
  ctx.restore();
}
