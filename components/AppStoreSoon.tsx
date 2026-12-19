/** Where the App Store button will go, until Romy is out. Until then it's a quiet line of text, not a button or
 *  anything shaped like one: it does nothing when tapped (owner, 19 Dec 2026: the outlined pill made the hero
 *  "clanky"). No Apple logo: Apple allows it only inside its own badge. Becomes the App Store badge at launch. */
export default function AppStoreSoon({ className = "" }: { className?: string }) {
  return <p className={`text-[15px] font-medium text-[#A9A29B] ${className}`}>Coming soon to the App Store</p>;
}
