/** Where the App Store button will go, until Romy is out. Until then it's a quiet note, not a button: it does
 *  nothing when tapped, so it shouldn't look like it would (unvibe check, owner's go, 12 Dec 2026). Becomes the
 *  peach App Store button at launch. */
export default function AppStoreSoon() {
  return (
    <p className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 px-5 text-[15px] font-semibold whitespace-nowrap text-[#D6D0CA] sm:text-base">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-peach" />
      Coming soon to the App Store
    </p>
  );
}
