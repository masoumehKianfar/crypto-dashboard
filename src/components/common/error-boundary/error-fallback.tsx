export default function ErrorFallback() {
  return (
    <div className="flex justify-center items-center h-screen w-full gap-4 text-center">
      <h1 className="text-title font-bold dark:text-dark-error-light text-light-error-light">
        Somthing Went Wrong!
      </h1>

      <p className="dark:text-dark-gray-light text-light-primary-light">
        Please try again later
      </p>
    </div>
  );
}
