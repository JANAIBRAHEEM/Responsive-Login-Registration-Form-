const sign_up_btn=document.querySelector("#sign-up-btns");
const sign_in_btn=document.querySelector("#sign-in-btn");
const container=document.querySelector(".container");
sign_up_btn.addEventListener('click',()=>{
/* container: هذا هو اسم المتغير الذي يشير إلى عنصر HTML معين. من المحتمل أن يكون هذا العنصر هو الحاوية الرئيسية لجميع عناصر نموذج التسجيل والدخول في صفحتك.
.classList: هذه الخاصية في جافاسكريبت تتيح لك الوصول إلى قائمة الفئات CSS المطبقة على عنصر HTML.
.add(): هذه الدالة تستخدم لإضافة فئة جديدة إلى قائمة الفئات الموجودة.
"sign-up-mode": هذه هي الفئة التي يتم إضافتها إلى العنصر.
ببساطة، هذا السطر يخبر المتصفح بإضافة فئة CSS تسمى "sign-up-mode" إلى العنصر المسمى "container".*/
    container.classList.add("sign-up-mode");})
    sign_in_btn.addEventListener('click',()=>{
    container.classList.remove("sign-up-mode");});
    