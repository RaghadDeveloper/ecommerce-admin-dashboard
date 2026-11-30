const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-background h-screen flex justify-center items-center p-5">
      <div className="px-8 py-8 bg-surface rounded-md w-120 shadow-2xl flex flex-col items-center">
        {children}
      </div>
    </main>
  );
};

export default AuthLayout;
