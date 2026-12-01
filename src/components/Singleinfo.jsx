export default function Singleinfo({ des, title, text, text2 }) {
  return (
    <div className="flex w-full flex-col gap-2 sm:gap-3 lg:gap-4">
      {des && (
        <p className="text-sm font-medium text-red-700 sm:text-base lg:text-xl">
          {des}
        </p>
      )}
      <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h1>
      <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            {text}
          </p>

          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            {text2}
          </p>
    </div>
  );
}