// Promise then and catch

function programAntri(nama, time) {
  return new Promise((resolve, reject) => {
    if (typeof nama !== "string") {
      reject("nama yang anda masukkan bukan string");
    }

    setTimeout(() => {
      resolve(nama);
    }, time);
  });
}

programAntri("John", 1500)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

programAntri("Jane", 500)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

programAntri("Ed", 2000)
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
