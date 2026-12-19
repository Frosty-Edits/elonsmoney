document.addEventListener('DOMContentLoaded', () => {
    const balanceEl = document.getElementById('balance-amount');
    let balance = 830000000000;

    document.querySelectorAll('.item').forEach(item => {
        const price = Number(item.querySelector('.price').textContent.replace(/[^0-9.-]/g, ''));
        const buy = item.querySelector('.buy');
        const quantity = item.querySelector('.quantity');

        buy.addEventListener('click', () => {
            if (balance < price) return;
            balance -= price;
            quantity.value = Number(quantity.value) + 1;
            balanceEl.textContent = '$' + balance.toLocaleString('en-US');
        });
    });
});
