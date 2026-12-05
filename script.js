// متغير نحفظ فيه عدد المنتجات المضافة
let count = 0;

// دالة تعمل عند الضغط على زر "أضف" في صفحة المنتجات
function addItem(item) {
  count = count + 1;
  document.getElementById("count").innerHTML = count;
  alert("تمت إضافة " + item);
}

// دالة تعمل عند الضغط على زر "أرسل الطلب"
function sendOrder() {
  // نأخذ القيم من النموذج
  let item = document.getElementById("item").value;
  let weight = document.getElementById("weight").value;
  let phone = document.getElementById("phone").value;

  // نتأكد أن رقم الهاتف مكتوب
  if (phone == "") {
    alert("الرجاء كتابة رقم الهاتف");
  } else {
    document.getElementById("result").innerHTML =
      "تم استلام طلبك: " + weight + " " + item + "، وسنتواصل معك على الرقم " + phone;
  }
}
