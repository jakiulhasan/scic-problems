for (let i = 1; i <= 120; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("PingPong");
  } else if (i % 5 === 0) {
    console.log("Ping");
  } else if (i % 3 === 0) {
    console.log("Ping");
  } else {
    console.log(i);
  }
}
