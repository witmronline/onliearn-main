import {
  getImage,
  imageConfig,
  type LocalImageProps,
  type RemoteImageProps,
} from "astro:assets";
import { AstroError } from "node_modules/astro/dist/core/errors/errors.js";
import { AstroErrorData } from "node_modules/astro/dist/core/errors/index.js";
import type { UnresolvedImageTransform } from "astro";
// import type { HTMLAttributes } from '../types';

// utils
import { cnWith } from "@utils";

// The TypeScript diagnostic for JSX props uses the last member of the union to suggest props, so it would be better for
// LocalImageProps to be last. Unfortunately, when we do this the error messages that remote images get are complete nonsense
// Not 100% sure how to fix this, seems to be a TypeScript issue. Unfortunate.
export type Props = LocalImageProps | RemoteImageProps;

export default function Image({ ...props }: Props) {
  // if (props.alt === undefined || props.alt === null) {
  //   throw new AstroError(AstroErrorData.ImageMissingAlt);
  // }

  // // As a convenience, allow width and height to be string with a number in them, to match HTML's native `img`.
  // if (typeof props.width === "string") {
  //   props.width = parseInt(props.width);
  // }

  // if (typeof props.height === "string") {
  //   props.height = parseInt(props.height);
  // }

  // const layout = props.layout ?? imageConfig.layout ?? "none";

  // if (layout !== "none") {
  //   // Apply defaults from imageConfig if not provided
  //   props.layout ??= imageConfig.layout;
  //   props.fit ??= imageConfig.objectFit ?? "cover";
  //   props.position ??= imageConfig.objectPosition ?? "center";
  // }

  // // const image = await getImage(props as UnresolvedImageTransform);

  // const additionalAttributes = {};
  
  // // if (image.srcSet.values.length > 0) {
  // //   additionalAttributes.srcset = image.srcSet.attribute;
  // // }

  // if (import.meta.env.DEV) {
  //   additionalAttributes["data-image-component"] = "true";
  // }

  // const { class: className, ...attributes } = {
  //   ...additionalAttributes,
  //   // ...image.attributes,
  // };
  {
    /* Applying class outside of the spread prevents it from applying unnecessary astro-* classes */
  }
  return <img {...props} />;
}
