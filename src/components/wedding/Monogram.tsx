
import { wedding } from "@/config/wedding";

export function Monogram() {
  const monogram = wedding.couple.monogram;
  const initialIndex = monogram.indexOf("A");

  return (
    <div
      aria-label={`${wedding.couple.displayNames} monogram`}
      className="font-script text-4xl leading-none text-white sm:text-5xl"
    >
      {initialIndex === -1 ? (
        monogram
      ) : (
        <>
          {monogram.slice(0, initialIndex)}
          <span className="font-script-initial">
            {monogram.charAt(initialIndex).toLocaleUpperCase()}
          </span>
          {monogram.slice(initialIndex + 1)}
        </>
      )}
    </div>
  );
}
