import type { Meta, StoryObj } from "@storybook/react";
import { ObjectHeader } from "compositions";
import { Flex } from "layout";
import {
  AccountPath,
  Avatar,
  Button,
  Country,
  Identifier,
  StatusBadge,
  Tag,
  TextStrong,
} from "primitives";

/**
 * Organism. Top of every details page: the identity of the object at the
 * start (account path, then the identity atoms stacked under it) and the
 * actions at the end. Swap the identity atoms per object.
 */
const meta: Meta<typeof ObjectHeader> = {
  component: ObjectHeader,
  title: "Organisms/Object Header",
  parameters: { layout: "padded" },
};
export default meta;

type StoryArgs = { hasPath: boolean; hasActions: boolean };

const actions = (
  <>
    <Button variant="neutral">Secondary action</Button>
    <Button>Primary action</Button>
  </>
);

export const StoryObjectHeader: StoryObj<StoryArgs> = {
  name: "Object Header",
  args: { hasPath: true, hasActions: true },
  render: ({ hasPath, hasActions }) => (
    <ObjectHeader
      path={
        hasPath ? (
          <AccountPath levels={["Parent account", "Account"]} />
        ) : undefined
      }
      actions={hasActions ? actions : undefined}
    >
      <Identifier value="Object identifier" elementType="h1" />
      <Country code="XX" name="Country" />
      <Tag scheme="neutral" variant="secondary">
        Type
      </Tag>
    </ObjectHeader>
  ),
};

export const StoryObjectHeaderIdentities: StoryObj<typeof ObjectHeader> = {
  name: "Object Header (identity per object)",
  render: () => (
    <Flex direction="column" gap="1200">
      <ObjectHeader
        path={<AccountPath levels={["Parent account", "Account"]} />}
        actions={actions}
      >
        <Identifier value="Object identifier" elementType="h1" />
        <Country code="XX" name="Country" />
        <Tag scheme="neutral" variant="secondary">
          Type
        </Tag>
      </ObjectHeader>
      <ObjectHeader
        path={<AccountPath levels={["Parent account", "Account"]} />}
        actions={<Button variant="neutral">Secondary action</Button>}
      >
        <Flex alignSecondary="center" gap="300">
          <Avatar initials="U" size="large" />
          <TextStrong>User name</TextStrong>
        </Flex>
        <Tag scheme="neutral" variant="secondary">
          Role
        </Tag>
      </ObjectHeader>
      <ObjectHeader actions={<Button>Primary action</Button>}>
        <Identifier value="Object identifier" elementType="h1" />
        <StatusBadge status="pending" />
      </ObjectHeader>
    </Flex>
  ),
};
