document.addEventListener('DOMContentLoaded', () => {
    const balanceEl = document.getElementById('balance-amount');
    let balance = 830000000000;
    const formatMoney = value => '$' + value.toLocaleString('en-US');
    const refreshBalance = () => { balanceEl.textContent = formatMoney(balance); };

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
            refreshBalance();
            buy.disabled = balance < price;
            sell.disabled = count < 1;
        });

        quantity.addEventListener('change', () => {
            const requested = Math.max(0, Math.floor(Number(quantity.value) || 0));
            const difference = requested - count;
            if (difference > 0) {
                const affordable = Math.floor(balance / price);
                const added = Math.min(difference, affordable, isOnce ? 1 : difference);
                count += added;
                balance -= added * price;
            } else if (difference < 0) {
                count = requested;
                balance += Math.abs(difference) * price;
            }
            quantity.value = count;
            refreshBalance();
            buy.disabled = balance < price || (isOnce && count > 0);
            sell.disabled = count < 1;
        });

        sell.addEventListener('click', () => {
            if (count < 1) return;
            count -= 1;
            balance += price;
            quantity.value = count;
            refreshBalance();
            buy.disabled = balance < price;
            sell.disabled = count < 1;
        });
    });
});
