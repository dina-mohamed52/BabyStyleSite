import React, { useState } from 'react';
import {
  Shield,
  Eye,
  RefreshCw,
  Truck,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Heart,
  Ruler,
  AlertCircle,
  CheckCircle,
  Award,
  Clock,
  Wallet,
  RotateCw,
  ArrowLeft
} from 'lucide-react';

const FAQItem = ({ question, answer, icon, isOpen, onClick, index }) => {
  // تدرجات موف/جولد بدل البينك
  const gradients = [
    "from-[#2B1A3F] to-[#4A2E6B]",
    "from-[#4A2E6B] to-[#7C5A9E]",
    "from-[#E8B85C] to-[#FBD68B]",
    "from-[#2B1A3F] to-[#E8B85C]",
    "from-[#5B3B7A] to-[#B69CFF]",
  ];

  const gradient = gradients[index % gradients.length];

  return (
    <div
      className={`group rounded-xl border-2 transition-all duration-300 overflow-hidden ${
        isOpen
          ? "bg-white shadow-lg shadow-[#FBD68B]/40 border-[#2B1A3F]"
          : "bg-white border-[#2B1A3F]/15 hover:border-[#FBD68B] hover:shadow-md"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 text-right"
      >
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <div
            className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? `bg-gradient-to-br ${gradient} shadow-lg`
                : 'bg-[#FDF3DA]'
            }`}
          >
            {React.cloneElement(icon, {
              className: `w-4 h-4 sm:w-5 sm:h-5 ${
                isOpen ? 'text-[#FBD68B]' : 'text-[#2B1A3F]'
              }`,
            })}
          </div>
          <span
            className={`text-sm sm:text-base md:text-lg font-bold text-right flex-1 transition-colors duration-300 ${
              isOpen ? 'text-[#2B1A3F]' : 'text-gray-800'
            }`}
          >
            {question}
          </span>
        </div>
        <div
          className={`flex-shrink-0 transition-all duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <ChevronDown
            className={`w-5 h-5 ${
              isOpen ? 'text-[#E8B85C]' : 'text-gray-400'
            }`}
          />
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-right border-t border-[#2B1A3F]/10">
          <div className="flex items-start gap-3 bg-[#FDF3DA]/80 rounded-xl p-3 sm:p-4 border border-[#FBD68B]/60">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#2B1A3F] flex-shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "هل يوجد ضمان على المنتج؟",
      answer:
        "نعم، جميع منتجاتنا عليها ضمان ضد عيوب الصناعة لمدة 30 يوم من تاريخ الاستلام.",
      icon: <Award />,
    },
    {
      question: "هل يوجد معاينة عند الاستلام؟",
      answer:
        "نعم، يتاح لك معاينة المنتج بالكامل قبل إتمام عملية الدفع، للتأكد من جودة وسلامة المنتج.",
      icon: <Eye />,
    },
    {
      question: "هل يوجد استرجاع أو استبدال؟",
      answer:
        "يتاح الاسترجاع أو الاستبدال خلال 14 يوم من تاريخ الاستلام، مع تحمل العميل مصاريف الشحن، بشرط أن يكون المنتج لم يُلبس أو يُغسل.",
      icon: <RotateCw />,
    },
    {
      question: "ما هي شروط الاستبدال والاسترجاع؟",
      answer:
        "الاستبدال والاسترجاع بمصاريف شحن على العميل، بشرط أن يكون المنتج لم يُلبس أو يُغسل.",
      icon: <RefreshCw />,
    },
    {
      question: "متى يصل المنتج؟",
      answer:
        "يتم توصيل طلبك خلال 2 إلى 5 أيام عمل حسب منطقتك. نحرص على سرعة التوصيل لوصول منتجك في أسرع وقت.",
      icon: <Clock />,
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer:
        "نوفر طرق دفع مرنة: الدفع عند الاستلام نقدًا، التحويل البنكي، أو عبر المحافظ الإلكترونية (فودافون كاش، إنستاباي).",
      icon: <Wallet />,
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className="relative max-w-4xl mx-auto my-8 sm:my-12 px-3 sm:px-4"
      dir="rtl"
    >
      {/* Main Container */}
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-[#2B1A3F]/10">
        {/* Header */}
        <div className="relative pt-8 sm:pt-10 pb-6 px-4 sm:px-6 md:px-8 text-center border-b border-[#2B1A3F]/10">
          <div className="inline-flex items-center gap-2 bg-[#2B1A3F] rounded-full px-4 py-1.5 text-xs font-medium mb-4 border-2 border-[#E8B85C]">
            <Sparkles className="w-3.5 h-3.5 text-[#FBD68B]" />
            <span className="text-[#FBD68B] font-bold">مركز المساعدة</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#2B1A3F] mb-2">
            الأسئلة{' '}
            <span className="bg-gradient-to-l from-[#2B1A3F] to-[#E8B85C] bg-clip-text text-transparent">
              الشائعة
            </span>
          </h2>
          <p className="text-sm text-[#6B5B7A] flex items-center justify-center gap-2">
            <ArrowLeft className="w-3 h-3 text-[#E8B85C]" />
            كل اللي محتاجة تعرفيه قبل ما تطلبي
            <ArrowLeft className="w-3 h-3 text-[#E8B85C]" />
          </p>
        </div>

        {/* FAQ List */}
        <div className="relative px-4 sm:px-6 md:px-8 py-6 space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              index={index}
              question={faq.question}
              answer={faq.answer}
              icon={faq.icon}
              isOpen={openIndex === index}
              onClick={() => toggleFAQ(index)}
            />
          ))}
        </div>

        {/* Important Notes */}
        <div className="px-4 sm:px-6 md:px-8 pb-6">
          <div className="bg-gradient-to-br from-[#2B1A3F] to-[#4A2E6B] rounded-xl p-4 sm:p-6 border-2 border-[#E8B85C]/40 relative overflow-hidden">
            {/* Decorative blob */}
            <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-[#FBD68B]/15 blur-3xl pointer-events-none" />

            <div className="relative flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FBD68B] flex items-center justify-center shadow-lg shadow-[#FBD68B]/30 mt-0.5">
                <AlertCircle className="w-4 h-4 text-[#2B1A3F]" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#FBD68B] mb-2 flex items-center gap-2">
                  <span>📌</span>
                  <span>ملاحظات هامة</span>
                </h3>
                <ul className="space-y-2 text-sm text-white/85">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FBD68B] text-base font-bold">
                      •
                    </span>
                    <span>
                      الاستبدال والاسترجاع بمصاريف شحن على العميل، بشرط أن يكون
                      المنتج لم يُلبس أو يُغسل
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FBD68B] text-base font-bold">
                      •
                    </span>
                    <span>
                      طول الكولون يتم قياسه من أعلى الخصر حتى أسفل القدم
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FBD68B] text-base font-bold">
                      •
                    </span>
                    <span>
                      المقاسات تقريبية وقد تختلف قليلًا حسب طول جسم الطفلة
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-[#FBD68B]/40 pt-4 pb-5 px-4 sm:px-6 md:px-8 text-center bg-[#FDF3DA]/40">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Heart className="w-4 h-4 text-[#2B1A3F] fill-[#E8B85C]" />
            <span className="text-sm text-[#2B1A3F]/80 font-medium">
              🎀 نسعد بخدمتك — فريق متخصص لمساعدتك
            </span>
            <Heart className="w-4 h-4 text-[#2B1A3F] fill-[#E8B85C]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;