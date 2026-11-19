export type WorkThumbnail = {
  src: string;
  width: number;
  height: number;
  alt: string;
};
// User-supplied PNGs, all verified at 1728 × 972 (16:9).
// JJeomNet's files are currently in its root folder, not thumbnail/.
export const workThumbnails: Record<string, [WorkThumbnail, WorkThumbnail]> = {
  "the-watermelon": [
    { src: "/work/the-watermelon/thumbnail/web-bemyb-thumbnail-1.png", width: 1728, height: 972, alt: "the.WATERMELON — cover 1" },
    { src: "/work/the-watermelon/thumbnail/web-bemyb-thumbnail-2.png", width: 1728, height: 972, alt: "the.WATERMELON — cover 2" },
  ],
  jjeomnet: [
    { src: "/work/jjeomnet/web-jjeomnet-thumbnail-1.png", width: 1728, height: 972, alt: "JJeomNet — cover 1" },
    { src: "/work/jjeomnet/web-jjeomnet-thumbnail-2.png", width: 1728, height: 972, alt: "JJeomNet — cover 2" },
  ],
  "9oormthon-univ": [
    { src: "/work/9oormthon-univ/thumbnail/web-9oormthon-thumbnail-1.png", width: 1728, height: 972, alt: "9oormthonUNIV — cover 1" },
    { src: "/work/9oormthon-univ/thumbnail/web-9oormthon-thumbnail-2.png", width: 1728, height: 972, alt: "9oormthonUNIV — cover 2" },
  ],
};
