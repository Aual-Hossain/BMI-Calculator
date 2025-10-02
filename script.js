const resultDiv = document.getElementById('resultDiv');

const calculateBMI = () => {
    const age = document.getElementById('age').value ;
    const weight = parseFloat(document.getElementById('weight').value) ;
    const height = parseFloat(document.getElementById('height').value / 100 );

   if(isNaN(age) || age <=0  ){

    resultDiv.textContent = 'please enter a valid age';
    return;
}
   if(isNaN(weight)  || weight <=0 || isNaN(height) || height <=0 ){
       resultDiv.textContent = 'please enter valid weight and height';
       return;
}

const bmi = weight / (height * height );
const bmiCatagory = getBMICatagory(bmi);
   resultDiv.innerHTML = `
        <p> Your Age: ${age} </p>
        <p> Your BMI: ${bmi.toFixed(2)}</p>
        <p> You are: ${bmiCatagory} </p>

   `

}
const getBMICatagory = (bmi) => {
    if(bmi < 18.5 ){
        return 'Under Weight';
    }
    else if( bmi <=18.5 || bmi < 25 ){
         return 'Normal Weight';
    }
    else if( bmi <=25 || bmi < 30 ){
         return ' Over weight '
    }
    else{
        return 'Obesity';
    }
}
