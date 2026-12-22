import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { Image, TextSmall } from "primitives";

/**
 * Atom. The two properties the Figma Image component has: `aspectRatio`
 * (1-1, 4-3, 16-9) and `variant` (rounded, default). In code `Image` also
 * takes `size`, and the "fill" and "natural" aspect ratios, which Figma does
 * not draw; they are in the other stories of this group.
 */
const meta: Meta<typeof Image> = {
  component: Image,
  title: "Atoms/Image",
  parameters: { layout: "centered" },
};
export default meta;

const aspectRatios = ["1-1", "4-3", "16-9"] as const;
const variants = ["rounded", "default"] as const;

export const StoryImageFigmaProperties: StoryObj<typeof Image> = {
  name: "Image (aspect ratio and variant)",
  args: { aspectRatio: "1-1", variant: "rounded" },
  argTypes: {
    aspectRatio: { control: "inline-radio", options: aspectRatios },
    variant: { control: "inline-radio", options: variants },
  },
  render: ({ aspectRatio, variant }) => (
    <div style={{ width: 160 }}>
      <Image
        alt="Placeholder"
        aspectRatio={aspectRatio}
        size="fill"
        src={placeholder}
        variant={variant}
      />
    </div>
  ),
};

export const StoryImageVariants: StoryObj<typeof Image> = {
  name: "Image (all variants)",
  render: () => (
    <Flex direction="column" gap="600">
      {variants.map((variant) => (
        <Flex key={variant} gap="600" alignSecondary="end">
          {aspectRatios.map((aspectRatio) => (
            <Flex key={aspectRatio} direction="column" gap="200">
              <div style={{ width: 160 }}>
                <Image
                  alt={`${aspectRatio}, ${variant}`}
                  aspectRatio={aspectRatio}
                  size="fill"
                  src={placeholder}
                  variant={variant}
                />
              </div>
              <TextSmall>
                {aspectRatio}, {variant}
              </TextSmall>
            </Flex>
          ))}
        </Flex>
      ))}
    </Flex>
  ),
};
