// Promise then and catch
function programAntri(nama, time) {
  return new Promise((resolve, reject) => {
    if (typeof nama !== "string") {
      reject("nama yang anda masukkan bukan string");
    }

    setTimeout(() => {
      console.log(nama);
      resolve(nama);
    }, time);
  });
}

programAntri("John", 1500)
  .then(() => programAntri("Ed", 2000))
  .then(() => programAntri("jane", 500))
  .catch((err) => console.log(err));
