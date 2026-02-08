function calcBMI(){
const w=weight.value,h=height.value;
if(w&&h) result.innerText='BMI = '+(w/(h*h)).toFixed(2);
}