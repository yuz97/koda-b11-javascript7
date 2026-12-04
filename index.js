// Promise then and catch
function programAntri(nama, time) {
  return new Promise((resolve, reject) => {
    const success = true;
    if (typeof nama !== "string") {
      reject("nama yang anda masukkan bukan string");
    }

    if (!success) {
      reject("gagal menjalankan antrian");
    }

    setTimeout(() => {
      resolve(nama);
    }, time);
  });
}

programAntri("John", 1500)
  .then((data) => {
    console.log(data);
    return programAntri("Ed", 2000);
  })
  .then((data) => {
    console.log(data);
    return programAntri("jane", 500);
  })
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
