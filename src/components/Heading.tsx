interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: React.ReactNode;
}

const Heading = ({ as, children }: HeadingProps) => {
  const HeadingTag = as || "h1";
  const styles = {
    h1: "text-4xl font-bold",
    h2: "text-3xl font-semibold",
    h3: "text-2xl font-medium",
    h4: "text-xl font-medium",
    h5: "text-lg font-medium",
    h6: "text-base font-medium",
  };
  return <HeadingTag className={styles[HeadingTag]}>{children}</HeadingTag>;
};

export default Heading;
