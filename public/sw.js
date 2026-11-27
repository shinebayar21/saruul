// Админы мэдэгдэл (Web Push): шинэ захиалга, төлбөр төлөгдөх үед серверээс ирнэ.
// Юу ч кэшлэхгүй — зөвхөн мэдэгдэл харуулна. Асаах: админ → Тохиргоо → Мэдэгдэл.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || "Saruul Store", {
    body: d.body || "", icon: "/images/saruul-mark.jpg", badge: "/images/saruul-mark.jpg",
    data: { url: d.url || "/admin" }, requireInteraction: true,
  }));
});

// Дарахад нээлттэй админ хуудас руу шилжинэ, байхгүй бол шинээр нээнэ
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || "/admin";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if (list[i].url.indexOf("/admin") >= 0 && "focus" in list[i]) return list[i].focus();
    return self.clients.openWindow(url);
  }));
});
