window.addEventListener('load', key => {
    const form = document.querySelector('#form');
    const rate = document.querySelector('#rate');
    const valueRate = document.querySelector('#rate_val');



    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const monto = e.target.querySelector('#principal').value;
        const quantityYears = e.target.querySelector('#all_years').value;
        const result = e.target.querySelector('#result');

        result.textContent = calculateInterest(monto, valueRate.textContent, quantityYears) + ' % ';

        loadLocalStorage(monto, quantityYears, result.textContent, valueRate.textContent );

    })

    rate.addEventListener('input', (e) => {
        valueRate.textContent = e.currentTarget.value + ' % ';
    })


    function calculateInterest(amount, rate, years){
        return (amount * parseFloat(rate) *  years).toLocaleString('en-US');
    }



    function loadLocalStorage(monto, quantityYears, result, valueRate){
        const interestData = JSON.parse(localStorage.getItem('interestData') || '[]' ) ;

        interestData.push({monto, quantityYears, result, valueRate});

        localStorage.setItem('interestData', JSON.stringify(interestData))
    }






})
