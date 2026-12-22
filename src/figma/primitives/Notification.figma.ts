// url=<FIGMA_NOTIFICATION_NOTIFICATION>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/primitives/Notification/Notification.tsx
// component=Notification
// Not mapped: "Title2": content slot (icon, title, body, button, dismiss); the snippet reads those through the other properties and the nested Button instead of getSlot

import figma from "figma";

const instance = figma.selectedInstance;
const rp = figma.helpers.react.renderProp;

const title = instance.getString("Title");
const icon = instance.getBoolean("Has Icon", {
  true: instance.getInstanceSwap("Icon")?.executeTemplate().example,
  false: undefined,
});
const isDismissible = instance.getBoolean("Dismissible");
const button = instance.getBoolean("Has Button", {
  true: figma.properties.children(["Button"]),
  false: undefined,
});
const body = instance.getString("Body");
const variant = instance.getEnum("Variant", {
  Message: "message",
  Alert: "alert",
});

export default {
  id: "Notification",
  imports: ['import { Notification, Text, TextStrong } from "primitives";'],
  example: figma.code`<Notification
    ${rp("icon", icon)}
    ${rp("isDismissible", isDismissible)}
    ${rp("variant", variant)}
    >
      <TextStrong>${title}</TextStrong>
      <Text>${body}</Text>
      ${figma.helpers.react.renderChildren(button)}
    </Notification>`,
  metadata: { nestable: true },
};
