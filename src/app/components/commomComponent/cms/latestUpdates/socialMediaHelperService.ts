import imageCompression from 'browser-image-compression';

export const validateAspectRatio = async (media: any[] , min_aspect_ratio = 0.8, max_aspect_ratio = 1.91): Promise<string | null> => {
  const MIN_ASPECT_RATIO = min_aspect_ratio
  const MAX_ASPECT_RATIO = max_aspect_ratio

  for (const item of media) {
    const img = new Image();
    img.src = item.MediaUrl;

    const isValid = await new Promise<boolean>((resolve) => {
      img.onload = () => {
        const { width, height } = img;
        const aspectRatio = width / height;

        if (aspectRatio >= MIN_ASPECT_RATIO && aspectRatio <= MAX_ASPECT_RATIO) {
          resolve(true);
        } else {
          resolve(false);
        }
      };
      img.onerror = () => resolve(false);
    });

    if (!isValid) {
      return `Invalid aspect ratio for Image`;
    }
  }
  return null;
};

export const FilterFilesBasedOnSize = (files: File[], min_size = 0 , max_size = 5 * 1024 * 1024): File[] => {
   return files.filter((file) => file.size > min_size && file.size <= max_size);
}

export const ImageCompressor = async(files : File[] , maxSizeMB? : number , maxWidthOrHeight? : number , quality? : number)=>{
  const compressedFiles: File[] = [];
  for (const file of files) {
    try {
      const options = {
        maxWidthOrHeight,
        initialQuality: quality ? quality / 100 : 1,
        useWebWorker: true,
      };
      const compressedBlob = await imageCompression(file, options);
      const compressedFile = new File([compressedBlob], file.name, {
        type: compressedBlob.type,
        lastModified: Date.now(),
      });
      compressedFiles.push(compressedFile);
    } catch (error) {
      console.error(`Error compressing file: ${file.name}`, error);
      compressedFiles.push(file);
    }
  }
  return compressedFiles;
}