
import { getCategoryData } from "./categoryData";

function SizeTableLL({ category = "leggins-girls-fur" }) {
  const data = getCategoryData(category);
  const { sizes, badge, key } = data;

  // لون مميز لكل نوع (حريمي / بناتي)
  const accent =
    
       { from: "#2B1A3F", to: "#2B1A3F", soft: "#f5f3ff" }; 

  return (
    <section
      dir="rtl"
      className="mx-auto w-full max-w-3xl px-4 py-8"
      style={{ fontFamily: "inherit" }}
    >
      {/* الهيدر */}
      <div className="mb-6 text-center">
        <span
          className="inline-block rounded-full px-4 py-1 text-sm font-bold"
          style={{ background: accent.soft, color: accent.to }}
        >
          {badge}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
          جدول المقاسات
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          اختاري مقاسك بسهولة — المقاسات مطاطية ومريحة
        </p>
      </div>

      {/* الجدول */}
      <div
        className="overflow-hidden rounded-2xl border bg-white shadow-lg"
        style={{ borderColor: accent.soft }}
      >
        <table className="w-full border-collapse text-center">
          <thead>
            <tr
              style={{
                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
              }}
              className="text-white"
            >
              <th className="px-4 py-3 text-sm font-bold sm:text-base">
                المقاس
              </th>
              <th className="px-4 py-3 text-sm font-bold sm:text-base">
                {key === "kids" ? "السن" : "المقاس الحريمي"}
              </th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((row, i) => (
              <tr
                key={row.size}
                className="transition-colors hover:bg-gray-50"
                style={{
                  background: i % 2 === 0 ? "#ffffff" : "#fafafa",
                  borderTop: "1px solid #f1f1f1",
                }}
              >
                <td className="px-4 py-3">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold"
                    style={{ background: accent.soft, color: accent.to }}
                  >
                    {row.size}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-700 sm:text-base">
                  {row.age}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ملاحظة */}
      <p className="mt-4 text-center text-xs text-gray-400">
        💡 لو مقاسك بين اتنين، اختاري الأكبر لراحة أكتر
      </p>
    </section>
  );
}

export default SizeTableLL;