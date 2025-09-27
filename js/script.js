const btn = document.getElementsByClassName("copied");
const modal = document.getElementById("myModal");

// إظهار المودال عند الضغط على الزر
btn.addEventListener("click", (e) => {
  e.stopPropagation(); // لمنع الحدث من الانتشار للـ document
  modal.style.display = "block";
});

// إخفاء المودال لما تضغطي في أي مكان تاني بالصفحة
document.addEventListener("click", () => {
  modal.style.display = "none";
});

// منع إخفاء المودال لما نضغط جواه
modal.addEventListener("click", (e) => {
  e.stopPropagation();
});
