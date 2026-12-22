// url=<FIGMA_SECTIONS_HEADER_AUTH>
// source=https://github.com/Bandwidth/bw-sds/blob/main/src/ui/compositions/Headers/Headers.tsx
// component=HeaderAuth
// Not mapped: "State": logged in or out, and hover; HeaderAuth reads the user from the auth context (useAuth)

import figma from "figma"

export default {
  id: "HeaderAuth",
  imports: ['import { HeaderAuth } from "compositions";'],
  example: figma.code`<HeaderAuth />`,
}
