const Divider = ({ type }: { type?: "vertical" | "horizontal" }) => {
  if (type === "vertical")
    return <div className="w-px h-full bg-primary-400" />;
  else return <div className="w-[90%] h-px bg-primary-400" />;
};

export default Divider;