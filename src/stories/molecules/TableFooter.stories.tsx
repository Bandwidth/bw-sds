import type { Meta, StoryObj } from "@storybook/react";
import { TableFooter } from "compositions";
import {
  Pagination,
  PaginationGap,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
} from "primitives";
import { useState } from "react";

const meta: Meta<typeof TableFooter> = {
  component: TableFooter,
  title: "Molecules/Table Footer",
  parameters: { layout: "padded" },
};
export default meta;

function TableFooterWithNumbers() {
  const [page, setPage] = useState(1);
  return (
    <TableFooter
      totalRows={1688}
      rowsPerPage={25}
      currentPage={page}
      onPageChange={setPage}
    />
  );
}

/** The numbers in, the range text and the page buttons out. */
export const StoryTableFooterNumbers: StoryObj<typeof TableFooter> = {
  name: "Table Footer (from the numbers)",
  render: () => <TableFooterWithNumbers />,
};

export const StoryTableFooter: StoryObj<typeof TableFooter> = {
  name: "Table Footer",
  args: { range: "Range of total" },
  render: (args) => (
    <TableFooter {...args}>
      <Pagination>
        <PaginationPrevious />
        <PaginationList>
          <PaginationPage href="?page=1" current>
            1
          </PaginationPage>
          <PaginationPage href="?page=2">2</PaginationPage>
          <PaginationPage href="?page=3">3</PaginationPage>
          <PaginationGap />
          <PaginationPage href="?page=67">67</PaginationPage>
          <PaginationPage href="?page=68">68</PaginationPage>
        </PaginationList>
        <PaginationNext href="?page=2" />
      </Pagination>
    </TableFooter>
  ),
};
