
const projects = {
  bot: {
    title: "MAZEN BOT",
    icon: "🤖",
    description: "مشروع بوت واتساب باسم MAZEN BOT، يهدف إلى تقديم تجربة تفاعلية من خلال الأوامر والردود الآلية، مع إمكانية تطويره وربطه بخدمات WhatsApp Business API.",
    features: [
      ["🤖", "بوت واتساب", "نظام للتفاعل والرد على الرسائل."],
      ["⚙️", "أوامر ذكية", "قائمة أوامر لتنفيذ المهام."],
      ["🔗", "تكامل API", "تصميم قابل للربط بخدمات واتساب."]
    ]
  },
  pos: {
    title: "MAZEN POS",
    icon: "🧾",
    description: "تطبيق كاشير لإدارة المبيعات والمنتجات والفواتير والمخزون، مع نظام حسابات وصلاحيات للمدير والموظفين وسجل للعمليات.",
    features: [
      ["🛒", "إدارة المنتجات", "إضافة المنتجات وتنظيمها."],
      ["🧾", "الفواتير", "إنشاء الفواتير وإدارة المبيعات."],
      ["👥", "الموظفون", "حسابات وصلاحيات مختلفة."],
      ["📦", "المخزون", "متابعة الكميات وحركة المنتجات."]
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const project = projects[id];

const title = document.getElementById("projectTitle");
const description = document.getElementById("projectDescription");
const icon = document.getElementById("projectIcon");
const features = document.getElementById("projectFeatures");
const visit = document.getElementById("visitProject");

if (project) {
  document.title = project.title + " | MAZEN GAMAL";
  title.textContent = project.title;
  description.textContent = project.description;
  icon.textContent = project.icon;

  features.innerHTML = project.features.map(item => `
    <div class="project-feature">
      <strong>${item[0]} ${item[1]}</strong>
      <span>${item[2]}</span>
    </div>
  `).join("");
} else {
  title.textContent = "المشروع غير موجود";
  description.textContent = "ارجع إلى الصفحة الرئيسية واختر مشروعًا من قائمة المشاريع.";
  icon.textContent = "⚠️";
  features.innerHTML = "";
}

document.getElementById("year").textContent = new Date().getFullYear();
