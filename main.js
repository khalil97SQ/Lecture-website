// document.getElementById('contactForm').addEventListener('submit', function(event) {
//         event.preventDefault();  // منع إرسال النموذج

//         const name = document.getElementById('name').value;
//         const email = document.getElementById('email').value;
//         const message = document.getElementById('message').value;

//         if (name === '' || email === '' || message === '') {
//           alert('Please fill in all fields');
//           return;  // عدم إرسال النموذج إذا كانت الحقول فارغة
//         }

//         // رسالة تأكيد بعد الإرسال الناجح
//         alert('Your message has been sent successfully!');
//         document.getElementById('contactForm').reset(); // إعادة تعيين النموذج
//       });

//       // تعطيل زر الإرسال إذا كانت الحقول غير مكتملة
//       document.getElementById('contactForm').addEventListener('input', function() {
//         const name = document.getElementById('name').value;
//         const email = document.getElementById('email').value;
//         const message = document.getElementById('message').value;
//         const submitBtn = document.getElementById('submitBtn');

//         // تمكين الزر فقط إذا كانت الحقول مكتملة
//         if (name !== '' && email !== '' && message !== '') {
//           submitBtn.disabled = false;
//         } else {
//           submitBtn.disabled = true;
//         }
//       });

//       // تغيير اللون عند التركيز على الحقول
//       document.querySelectorAll('input, textarea, select').forEach(element => {
//         element.addEventListener('focus', function() {
//           this.style.borderColor = '#4CAF50';  // تغيير اللون عند التركيز
//         });

//         element.addEventListener('blur', function() {
//           this.style.borderColor = '#ddd';  // إعادة اللون بعد الخروج من الحقل
//         });
//       });
