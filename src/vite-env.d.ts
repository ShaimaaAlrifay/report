/// <reference types="vite/client" />

// بعض صور الفريق محفوظة بامتدادات بأحرف كبيرة من الكاميرا (.JPG/.PNG)
// تعريفات vite/client تغطي الصغيرة فقط — نكمّلها هنا
declare module "*.JPG" {
  const src: string;
  export default src;
}
declare module "*.JPEG" {
  const src: string;
  export default src;
}
declare module "*.PNG" {
  const src: string;
  export default src;
}
