import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "ar";

const STORAGE_KEY = "nexera_crm_lang";

const AR: Record<string, string> = {
  // Brand & Shell
  "BUSINESS CRM": "نظام إدارة علاقات العملاء",
  "Workspace": "مساحة العمل",
  "Demo workspace": "مساحة عمل تجريبية",
  "Business workspace": "مساحة عمل الأعمال",
  "WORKSPACE": "مساحة العمل",
  "SALES & FINANCE": "المبيعات والمالية",
  "MANAGEMENT": "الإدارة",
  "Search this page…": "ابحث في هذه الصفحة…",
  "Search current page": "ابحث في الصفحة الحالية",
  "Refresh workspace": "تحديث مساحة العمل",
  "Open navigation": "فتح القائمة",
  "Close navigation": "إغلاق القائمة",
  "Close dialog": "إغلاق النافذة",
  "Sign out": "تسجيل الخروج",
  "Good relationships.": "علاقات قوية.",
  "Better business.": "أعمال أفضل.",
  "Your next opportunity starts with a follow-up.": "فرصتك القادمة تبدأ بمتابعة.",

  // Navigation & Page titles
  "Dashboard": "لوحة التحكم",
  "Customers": "العملاء",
  "Sales pipeline": "مسار المبيعات",
  "Follow-ups": "المتابعات",
  "Quotes": "عروض الأسعار",
  "Approvals": "الموافقات",
  "Invoices": "الفواتير",
  "Customer accounts": "حسابات العملاء",
  "Accounting": "المحاسبة",
  "Reports": "التقارير",
  "Catalogue": "دليل المنتجات",
  "Settings": "الإعدادات",

  // Page descriptions
  "A clear view of your relationships, sales and finances.": "رؤية واضحة لعلاقاتك ومبيعاتك وحساباتك المالية.",
  "Every relationship, organised and connected.": "كل علاقة منظمة ومترابطة في مكان واحد.",
  "Turn the next conversation into your next opportunity.": "حوّل محادثتك القادمة إلى فرصة بيع جديدة.",
  "Keep promises. Stay one step ahead.": "التزم بوعودك وابقَ متقدماً بخطوة.",
  "Build proposals that move business forward.": "أنشئ عروض أسعار تدفع أعمالك للأمام.",
  "Review, decide and keep your team moving.": "راجع واعتمد وحافظ على سرعة فريقك.",
  "From completed work to collected revenue.": "من العمل المنجز إلى الإيراد المحصّل.",
  "A complete picture of every customer balance.": "صورة كاملة لرصيد كل عميل.",
  "Your organization's general ledger, inside CRM.": "دفتر الأستاذ العام لمؤسستك داخل نظام العملاء.",
  "The numbers behind your business decisions.": "الأرقام التي تدعم قرارات عملك.",
  "Your products and services, ready for the next quote.": "منتجاتك وخدماتك جاهزة لعرض السعر القادم.",
  "Make this workspace work for your business.": "اضبط مساحة العمل لتناسب احتياجات عملك.",

  // Login
  "YOUR BUSINESS, CONNECTED": "أعمالك مترابطة",
  "Great possibilities.": "إمكانات كبيرة.",
  "A calmer way to manage your customers, grow your sales and stay on top of every account.":
    "طريقة أكثر تنظيماً لإدارة عملائك وتنمية مبيعاتك ومتابعة كل حساب.",
  "Sales": "المبيعات",
  "Accounts": "الحسابات",
  "One workspace. Your whole customer journey.": "مساحة عمل واحدة لرحلة عميلك بالكامل.",
  "Welcome to your workspace": "مرحباً بك في مساحة عملك",
  "Set your password": "تعيين كلمة المرور",
  "Sign in to pick up where you left off.": "سجّل الدخول للمتابعة من حيث توقفت.",
  "Choose a password of at least 12 characters to activate your account.":
    "اختر كلمة مرور من 12 حرفاً على الأقل لتفعيل حسابك.",
  "Email address": "البريد الإلكتروني",
  "Password": "كلمة المرور",
  "New password": "كلمة المرور الجديدة",
  "Confirm password": "تأكيد كلمة المرور",
  "Enter your password": "أدخل كلمة المرور",
  "At least 12 characters": "12 حرفاً على الأقل",
  "Sign in": "تسجيل الدخول",
  "Set password": "تعيين كلمة المرور",
  "Please wait…": "يرجى الانتظار…",
  "Your workspace is protected with role-based access.": "مساحة عملك محمية بصلاحيات حسب الدور الوظيفي.",

  // Roles
  "admin": "مدير النظام",
  "manager": "مدير",
  "sales": "مبيعات",
  "finance": "مالية",

  // Statuses & stages
  "draft": "مسودة",
  "pending_approval": "بانتظار الموافقة",
  "pending": "قيد الانتظار",
  "approved": "معتمد",
  "rejected": "مرفوض",
  "issued": "صادر",
  "accepted": "مقبول",
  "declined": "مرفوض من العميل",
  "paid": "مدفوع",
  "partial": "مدفوع جزئياً",
  "unpaid": "غير مدفوع",
  "overdue": "متأخر",
  "sent": "مُرسل",
  "active": "نشط",
  "inactive": "غير نشط",
  "archived": "مؤرشف",
  "company": "شركة",
  "individual": "فرد",
  "New": "جديد",
  "Qualified": "مؤهل",
  "Proposal": "عرض سعر",
  "Negotiation": "تفاوض",
  "Won": "مُغلق بنجاح",
  "Lost": "خاسر",
  "All": "الكل",
  "Open": "مفتوح",
  "Done": "مكتمل",
  "Overdue": "متأخر",

  // Document kinds
  "quote": "عرض سعر",
  "invoice": "فاتورة",
  "credit_note": "إشعار دائن",
  "refund": "استرداد",
  "opening_balance": "رصيد افتتاحي",
  "adjustment": "تسوية",

  // Common actions & buttons
  "Save": "حفظ",
  "Saving…": "جارٍ الحفظ…",
  "Cancel": "إلغاء",
  "Create": "إنشاء",
  "Edit": "تعديل",
  "Delete": "حذف",
  "View": "عرض",
  "Details": "التفاصيل",
  "Close": "إغلاق",
  "Add": "إضافة",
  "Export CSV": "تصدير CSV",
  "Import CSV": "استيراد CSV",
  "Download PDF": "تحميل PDF",
  "Print": "طباعة",
  "Approve": "اعتماد",
  "Reject": "رفض",
  "Submit for approval": "إرسال للموافقة",
  "Record payment": "تسجيل دفعة",
  "New customer": "عميل جديد",
  "Add customer": "إضافة عميل",
  "Edit customer": "تعديل عميل",
  "New opportunity": "فرصة جديدة",
  "Add opportunity": "إضافة فرصة",
  "New follow-up": "متابعة جديدة",
  "Add follow-up": "إضافة متابعة",
  "New quote": "عرض سعر جديد",
  "New invoice": "فاتورة جديدة",
  "New product": "منتج جديد",
  "Add product": "إضافة منتج",
  "New user": "مستخدم جديد",
  "Add user": "إضافة مستخدم",
  "Credit note": "إشعار دائن",
  "Refund": "استرداد",
  "Opening balance": "رصيد افتتاحي",
  "Adjustment": "تسوية",
  "Convert to invoice": "تحويل إلى فاتورة",
  "Mark sent": "تحديد كمُرسل",
  "Mark accepted": "تحديد كمقبول",
  "Mark declined": "تحديد كمرفوض",
  "Create revision": "إنشاء نسخة معدّلة",
  "Apply": "تطبيق",
  "Reset": "إعادة تعيين",
  "Filter": "تصفية",
  "Nothing here yet": "لا توجد سجلات بعد",
  "Create your first record to get started.": "أنشئ أول سجل للبدء.",

  // Dashboard & KPIs
  "Active customers": "العملاء النشطون",
  "Open pipeline": "الفرص المفتوحة",
  "Pending approvals": "الموافقات المعلقة",
  "Overdue follow-ups": "المتابعات المتأخرة",
  "Net sales": "صافي المبيعات",
  "Net collections": "صافي التحصيلات",
  "Outstanding receivables": "الذمم المستحقة",
  "Quote conversion": "نسبة تحويل العروض",
  "Recent activity": "النشاط الأخير",
  "Receivables ageing": "أعمار الذمم المدينة",
  "Monthly trend": "الاتجاه الشهري",
  "Sales performance": "أداء المبيعات",
  "Customer balances": "أرصدة العملاء",
  "Open invoices": "الفواتير المفتوحة",

  // Table headers & form fields
  "Name": "الاسم",
  "Customer": "العميل",
  "Customer name": "اسم العميل",
  "Company name": "اسم الشركة",
  "Type": "النوع",
  "Email": "البريد الإلكتروني",
  "Phone": "الهاتف",
  "Primary contact": "جهة الاتصال الرئيسية",
  "Address": "العنوان",
  "Tax ID": "الرقم الضريبي",
  "Tags": "الوسوم",
  "Payment terms (days)": "شروط الدفع (أيام)",
  "Payment days": "أيام السداد",
  "Notes": "ملاحظات",
  "Balance": "الرصيد",
  "Unallocated credit": "رصيد غير مخصص",
  "Status": "الحالة",
  "Stage": "المرحلة",
  "Value": "القيمة",
  "Amount": "المبلغ",
  "Total": "الإجمالي",
  "Subtotal": "المجموع الفرعي",
  "Discount": "الخصم",
  "Tax": "الضريبة",
  "Tax rate (%)": "نسبة الضريبة (%)",
  "Date": "التاريخ",
  "Due date": "تاريخ الاستحقاق",
  "Valid until": "صالح حتى",
  "Closing date": "تاريخ الإغلاق المتوقع",
  "Expected closing": "الإغلاق المتوقع",
  "Reference": "المرجع",
  "Number": "الرقم",
  "Method": "طريقة الدفع",
  "Owner": "المسؤول",
  "Source": "المصدر",
  "Title": "العنوان",
  "Description": "الوصف",
  "Unit": "الوحدة",
  "Unit price": "سعر الوحدة",
  "Quantity": "الكمية",
  "Price": "السعر",
  "Role": "الدور الوظيفي",
  "Currency": "العملة",
  "Terms & conditions": "الشروط والأحكام",
  "Default terms": "الشروط الافتراضية",
  "Approval threshold": "حد الموافقة",
  "Discount threshold (%)": "حد الخصم (%)",
  "Debit": "مدين",
  "Credit": "دائن",
  "Actions": "الإجراءات",
  "Comment": "تعليق",
  "Reason": "السبب",
  "From": "من",
  "To": "إلى",
  "Period": "الفترة",
  "Statement": "كشف حساب",
  "Attachments": "المرفقات",
  "Activity": "السجل",
  "Users": "المستخدمون",
  "Company profile": "ملف الشركة",
  "Document numbering": "ترقيم المستندات",
  "Approval rules": "قواعد الموافقات",
  "Audit history": "سجل التدقيق",
};

function readInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

function applyLangToDom(lang: Lang): void {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

interface I18nValue {
  lang: Lang;
  isRtl: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (text: string) => string;
}

const I18nContext = createContext<I18nValue>({
  lang: "en",
  isRtl: false,
  setLang: () => undefined,
  toggleLang: () => undefined,
  t: (value) => value,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const initial = readInitialLang();
    applyLangToDom(initial);
    return initial;
  });

  useEffect(() => {
    applyLangToDom(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === "en" ? "ar" : "en"));
  }, []);

  const t = useCallback(
    (value: string) => {
      if (lang === "en") return value;
      return Object.hasOwn(AR, value) ? AR[value] : value;
    },
    [lang],
  );

  return (
    <I18nContext.Provider value={{ lang, isRtl: lang === "ar", setLang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}
