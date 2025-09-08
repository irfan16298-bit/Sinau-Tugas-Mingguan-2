// Tugas/ Soal
// Buatlah sebuah fungsi untuk menghitung parkir mobil maupun motor dengan rule sebagai berikut


// Motor pertama masuk 2000, 1 jam selanjutnya 1000
// Mobil peratama masuk 5000, 1 jam berikutnya 2000

// Misal ada 3 motor, parkir masing masing 1, 2, 3 jam dan mobile ada 2 parkir masing masing 1, 2 jam
// Hitung total pendapatan parkir

// Outputnya ada 2 function
// calculateMotorcycle(time in hours) -> return biaya -> menghitung 1 motor
// calculateCar(time in hours) -> return biaya -> menghitung 1 mobil


// Function untuk menghitung Biaya Parkir Motor
function calculateMotorcycle(time){
    let motorCycleParkingFee = 2000;
if(time > 1){
    motorCycleParkingFee = motorCycleParkingFee + (time - 1) *1000;
    console.log(motorCycleParkingFee); 
} else{
    console.log(motorCycleParkingFee);
}
}

// Mengisi parameter waktu parkir untuk motor
calculateMotorcycle(1);
calculateMotorcycle(2);
calculateMotorcycle(3);


// Function untuk menghitung Biaya Parkir Mobil
function calculateCar(time){
    let carParkingFee = 5000;
    if(time > 1){
        carParkingFee = carParkingFee + (time - 1) *2000;
        console.log(carParkingFee); 
    } else{
        console.log(carParkingFee);
    }   
}

// Mengisi parameter waktu parkir untuk mobil
calculateCar(1);
calculateCar(2);