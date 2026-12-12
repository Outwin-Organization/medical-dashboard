import { getWhatsAppHref } from '@/lib/site-contact';
import { BookingType } from '../booking.schema';

function useWhatsApp() {

    const sendToWhatsApp = (data: BookingType) => {

        const text = `
📩 *طلب حجز جديد*

👤 الاسم: ${data.name}

📱 رقم الهاتف: ${data.phone}

🛎️ الخدمة:
• ${data.service}

📅 التاريخ: ${data.date}

⏰ الوقت: ${data.time}

📝 ملاحظات:
${data.note?.trim() ? data.note : "لا يوجد"}

━━━━━━━━━━━━━━
🚀 تم الإرسال من الموقع
    `.trim();

        const whatsappUrl = getWhatsAppHref(text);

        window.open(whatsappUrl, "_blank");
    };

    return { sendToWhatsApp };
}

export default useWhatsApp;