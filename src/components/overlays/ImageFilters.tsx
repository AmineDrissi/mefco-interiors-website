/** Single hidden SVG holding shared image-effect filters.
 *  Used by background photos via CSS `filter: url(#mefco-sharpen)`. */
export function ImageFilters() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        pointerEvents: 'none',
      }}
    >
      <defs>
        {/* Unsharp mask — counters the softness of upscaled 1024×576 source.
         *  3×3 convolution centered on +5, neighbors -1, divisor 1.
         *  Reads as crisper edges without the "video game" look of stronger kernels. */}
        <filter id="mefco-sharpen" x="0" y="0" width="100%" height="100%">
          <feConvolveMatrix
            order="3"
            preserveAlpha="true"
            kernelMatrix="0 -0.5 0  -0.5 3 -0.5  0 -0.5 0"
          />
        </filter>
        {/* Softer alternative for subtle sharpening (used on inline thumbs where
         *  the heavier kernel would over-emphasize JPEG artefacts). */}
        <filter id="mefco-sharpen-soft" x="0" y="0" width="100%" height="100%">
          <feConvolveMatrix
            order="3"
            preserveAlpha="true"
            kernelMatrix="0 -0.25 0  -0.25 2 -0.25  0 -0.25 0"
          />
        </filter>
      </defs>
    </svg>
  );
}
