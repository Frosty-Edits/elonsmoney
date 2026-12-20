document.addEventListener('DOMContentLoaded', () => {
    const balanceEl = document.getElementById('balance-amount');
    let balance = 830000000000;
    const formatMoney = value => '$' + value.toLocaleString('en-US');

    document.querySelectorAll('.item').forEach(item => {
        const price = Number(item.querySelector('.price').textContent.replace(/[^0-9.-]/g, ''));
        const isOnce = item.hasAttribute('data-once');
        const buy = item.querySelector('.buy');
        const sell = item.querySelector('.sell');
        let count = 0;
        const quantity = item.querySelector('.quantity');

        buy.addEventListener('click', () => {
            if (balance < price || (isOnce && count > 0)) return;
            balance -= price;
            count += 1;
            quantity.value = count;
            balanceEl.textContent = formatMoney(balance);
            buy.disabled = balance < price;
            sell.disabled = count < 1;
        });

        sell.addEventListener('click', () => {
            if (count < 1) return;
            count -= 1;
            balance += price;
            quantity.value = count;
            balanceEl.textContent = formatMoney(balance);
            buy.disabled = balance < price;
            sell.disabled = count < 1;
        });
    });
});
