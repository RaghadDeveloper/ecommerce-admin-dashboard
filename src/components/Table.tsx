import { createContext, useContext, type ReactNode } from "react";

interface TableProps {
  children: ReactNode;
  columns: string;
}

interface TableHeaderProps {
  titles: string[];
}

interface TableRowProps {
  children: ReactNode;
  onClick?: () => void;
}

const commonStyle =
  "grid py-2.5 bg-surface items-center border-b border-border min-w-fit text-sm transition-all";

const TableContext = createContext({ columns: "" });

const Table = ({ children, columns }: TableProps) => {
  return (
    <TableContext.Provider value={{ columns }}>
      <div className="overflow-x-auto overflow-y-visible shadow-md h-fit rounded-md grid border border-border">
        {children}
      </div>
    </TableContext.Provider>
  );
};

const Body = ({ children }: { children: ReactNode }) => {
  return <div className="flex flex-col">{children}</div>;
};

const Header = ({ titles }: TableHeaderProps) => {
  const { columns } = useContext(TableContext);

  return (
    <header className={`${commonStyle} ${columns} md:text-base rounded-t-md`}>
      {titles.map((title) => (
        <h5
          key={title}
          className="mx-3 font-semibold text-primary-500 uppercase"
        >
          {title}
        </h5>
      ))}
    </header>
  );
};

const Row = ({ children, onClick }: TableRowProps) => {
  const { columns } = useContext(TableContext);

  return (
    <div
      className={`${commonStyle} ${columns} group 2xl:text-base last:border-none hover:bg-surface/80 dark:hover:bg-surface/40 hover:rounded-sm hover:shadow-md`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

const Footer = ({ children }: { children: ReactNode }) => {
  return (
    <footer className="py-2 px-4 bg-surface border-t border-border [&:not(:has(*))]:hidden">
      {children}
    </footer>
  );
};

Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
Table.Footer = Footer;

export default Table;
