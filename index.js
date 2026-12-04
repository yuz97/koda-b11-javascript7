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

//promise then and catch
// programAntri("John", 1500)
//   .then((data) => {
//     console.log(data);
//     return programAntri("Ed", 2000);
//   })
//   .then((data) => {
//     console.log(data);
//     return programAntri("jane", 500);
//   })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

//async await
async function runProgram() {
  try {
    const data1 = await programAntri("john", 1500);
    console.log(data1);

    const data2 = await programAntri("Ed", 2000);
    console.log(data2);

    const data3 = await programAntri("jane", 500);
    console.log(data3);
  } catch (error) {
    console.log(error);
  }
}

runProgram();
