// Pagination. bw-sds writes every page link as a component; Alloy has one
// component driven by numbers.
//
//   <Pagination>                                <TablePagination currentPage={3} />
//     <PaginationPrevious />
//     <PaginationList>
//       <PaginationPage href="?page=2">2</PaginationPage>
//       <PaginationPage href="?page=3" current>3</PaginationPage>
//       <PaginationGap />
//       <PaginationPage href="?page=66">66</PaginationPage>
//     </PaginationList>
//     <PaginationNext href="?page=4" />
//   </Pagination>
//
// Only the current page can be read from the markup. The number of rows, the
// rows per page and the change handler cannot, so each converted Pagination is
// also listed by hand, with the last page it showed.
//
// A <TableFooter> around the Pagination is the same Alloy component in the
// map, so the two become one: the footer's tags go and its range text, which
// Alloy works out itself, goes on the by-hand list.
//
//   <TableFooter range="1 to 25 of 1,640">   <TablePagination currentPage={3} />
//     <Pagination>…</Pagination>
//   </TableFooter>
//
// A footer written with the numbers follows its lines:
//
//   <TableFooter totalRows={n} rowsPerPage={25} …/>   <TablePagination totalRows={n} rowsPerPage={25} …/>
//
// Either way the element stays where it was. The map's `structure` for the
// footer says Alloy takes it in the `footer` prop of its Table; where the
// element sits cannot be told from the element, so every converted footer is
// listed with that sentence.
import { Bail, literalOf, meaningfulChildren, plainText } from "../engine.mjs";

const PARTS = new Set([
  "PaginationPrevious",
  "PaginationNext",
  "PaginationList",
]);
const ENTRIES = new Set(["PaginationPage", "PaginationGap"]);

export const pagination = {
  name: "pagination",
  // Left as they are when the Pagination around them is not converted.
  parts: [...PARTS, ...ENTRIES],
  element(ctx, element, binding) {
    const { row } = binding;
    const how = `write \`${row.alloy.export}\` by hand. ${row.note}`;
    if (ctx.attributes(element).length) {
      throw new Bail(`the Pagination carries props; ${how}`);
    }
    const parts = meaningfulChildren(element);
    if (
      !parts.length ||
      !parts.every((part) => PARTS.has(ctx.exportOf(part)))
    ) {
      throw new Bail(
        `only Previous, a list of pages and Next are converted; ${how}`,
      );
    }
    const entries = parts
      .filter((part) => ctx.exportOf(part) === "PaginationList")
      .flatMap((list) => meaningfulChildren(list));
    if (!entries.every((entry) => ENTRIES.has(ctx.exportOf(entry)))) {
      throw new Bail(
        `the page list holds something else than pages and gaps; ${how}`,
      );
    }
    const pages = entries.filter(
      (entry) => ctx.exportOf(entry) === "PaginationPage",
    );
    const numbers = pages.map((page) => Number(plainText(page)));
    if (!pages.length || numbers.some((number) => !Number.isInteger(number))) {
      throw new Bail(`the pages are not plain numbers; ${how}`);
    }
    const current = pages.filter((page) => {
      const attribute = ctx.attribute(page, "current");
      return attribute && literalOf(attribute) === "true";
    });
    const line =
      current.length === 1
        ? ctx.line(ctx.bindingOf(current[0]).row, "current")
        : null;
    const prop = line?.alloy_parts?.[0]?.prop;
    if (!prop) throw new Bail(`no single page is marked \`current\`; ${how}`);

    const start = element.getStart(ctx.sourceFile);
    const tag = ctx.alloyOf(row);
    ctx.edit(
      start,
      element.end,
      `<${tag} ${prop}={${Number(plainText(current[0]))}} />`,
    );
    ctx.consumeRange(start, element.end);
    ctx.consume(element);
    ctx.hand(
      element,
      binding.imported,
      "totalRows, rowsPerPage, onPageChange",
      "required in Alloy",
      `the pages ran to ${Math.max(...numbers)}: set the rows and rows per page to match, and move the page links into the change handler. ${row.note}`,
    );
  },
};

export const tableFooter = {
  name: "pagination",
  parts: ["Pagination", ...PARTS, ...ENTRIES],
  element(ctx, element, binding) {
    const { row } = binding;
    const children = meaningfulChildren(element);
    const inside = children.filter((child) => {
      const inner = ctx.bindingOf(child)?.row;
      return inner && inner !== row && inner.alloy?.export === row.alloy.export;
    });
    const placement = () =>
      ctx.hand(element, binding.imported, "", "structure", row.structure);
    // A footer without a Pagination in it follows its lines.
    if (!inside.length) {
      ctx.convertElement(element, binding);
      placement();
      return;
    }
    const merge = `it and the ${ctx.exportOf(inside[0])} inside it both become \`${row.alloy.export}\`; make them one by hand`;
    if (children.length !== 1 || ctx.exportOf(inside[0]) !== "Pagination") {
      throw new Bail(`the TableFooter holds more than a Pagination: ${merge}`);
    }
    const dropped = [];
    for (const attribute of ctx.attributes(element)) {
      const name = attribute.name?.getText() ?? "{...}";
      const line = ctx.line(row, name);
      // Only what Alloy has nothing for may go with the footer; it is listed.
      if (line?.codemod !== "no target") {
        throw new Bail(`the TableFooter carries \`${name}\`: ${merge}`);
      }
      dropped.push({ name, line, written: attribute.getText(ctx.sourceFile) });
    }
    pagination.element(ctx, inside[0], ctx.bindingOf(inside[0]));
    ctx.unwrap(element);
    for (const { name, line, written } of dropped) {
      ctx.hand(
        element,
        binding.imported,
        name,
        "bwsds only",
        `removed with the footer: \`${written}\`. ${line.note}`,
      );
    }
    placement();
  },
};
