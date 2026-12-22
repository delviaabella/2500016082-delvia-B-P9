function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col motion-safe:animate-pulse motion-reduce:animate-none"
    >
      <div className="aspect-[2/3] w-full rounded-[16px] bg-[#2d2d2d]" />
      <div className="mt-3 space-y-2">
        <div className="h-5 w-3/4 rounded-[4px] bg-[#2d2d2d]" />
        <div className="h-4 w-1/2 rounded-[4px] bg-[#2d2d2d]" />
        <div className="flex gap-2">
          <div className="h-5 w-10 rounded-[4px] bg-[#2d2d2d]" />
          <div className="h-5 w-24 rounded-[4px] bg-[#2d2d2d]" />
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
