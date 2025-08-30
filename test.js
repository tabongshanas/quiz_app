let person = {
    race: "black"
}

let calculator = {
    result: 0,
    add:  function(a, b) {
        





        let book = {
            name: "Tim",
            openBook:  function(page) {
                
                

                console.log("this is the 'this' in the book obj", this);
                console.log("we are on page: ", page)



            }
        }
        
        book.openBook.call(person, 200);








    },

    displayResult: function() {
        console.log(this.result);
    }
}

calculator.add(2,4);
calculator.displayResult();

// let timer = {
//   seconds: 0,
//   start:  () => {



//     window.setInterval( ()=>{
//       this.seconds++; // `this` refers to the timer object
//       console.log(`Seconds: ${this.seconds}`);
//     }, 1000);
//   },
// };
// timer.start();
