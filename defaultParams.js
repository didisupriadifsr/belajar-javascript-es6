const greeting = (participant = "Guest") => console.log(`Hello, ${participant}`);
greeting("Didi");
greeting(); // Hello, undefined!

