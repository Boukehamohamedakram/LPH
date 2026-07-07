export default function InfoBox({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className=" bg-[#E8F5E9] border border-[#E8F5E9] rounded-2xl p-4 mb-6 flex inline-flex items-start text-left gap-3">
      <div className="text-[#0DA781] mt-0.5 shrink-0">{icon}</div>
      <div>
        <p className="font-semibold text-[#36394E] text-sm mb-1">{title}</p>
        <p className="text-gray-500 text-sm ">{children}</p>
      </div>
    </div>
  );
}