function PageContainer({ children, className = "" }) {
  return (
    <div className={`w-full max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 ${className}`}>
      {children}
    </div>
  );
}

export default PageContainer;
