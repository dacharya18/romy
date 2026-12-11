/** Where the App Store button will go, until Romy is out. */
export default function AppStoreSoon({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex min-h-12 items-center rounded-full px-5 text-base font-bold whitespace-nowrap sm:px-6 ${light ? "bg-cream text-forest" : "bg-terracotta text-white"}`}>
      Coming soon to the App Store
    </span>
  );
}
