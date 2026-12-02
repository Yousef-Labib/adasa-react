import { siteInfo } from "../data/api.js";

const pages = {
  about: {
    title: "من نحن",
    body: [
      `${siteInfo.name} مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم، سواء كنتم مبتدئين أو محترفين.`,
      "فريقنا من المصورين المحترفين بيكتب عن الإضاءة والبورتريه والمناظر الطبيعية والتقنيات والمعدات.",
    ],
  },
  terms: {
    title: "شروط الاستخدام",
    body: [
      "باستخدامك لهذا الموقع فإنك توافق على الالتزام بشروط الاستخدام الموضحة هنا.",
      "المحتوى المنشور مخصص للاستخدام الشخصي، ولا يجوز إعادة نشره دون إذن مسبق.",
    ],
  },
  privacy: {
    title: "سياسة الخصوصية",
    body: [
      "نحن نحترم خصوصيتك. لا نقوم بجمع أي بيانات شخصية إلا ما تقدمه لنا بإرادتك.",
      `لأي استفسار يمكنك التواصل معنا على ${siteInfo.email}.`,
    ],
  },
};

export default function StaticPage({ pageKey }) {
  const page = pages[pageKey];
  return (
    <div className="container section article">
      <h1>{page.title}</h1>
      <div className="article__content">
        {page.body.map((t, i) => <p key={i}>{t}</p>)}
      </div>
    </div>
  );
}
