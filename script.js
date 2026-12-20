document.addEventListener('DOMContentLoaded', () => {
    const balanceEl = document.getElementById('balance-amount');
    let balance = 830000000000;
    const formatMoney = value => '$' + value.toLocaleString('en-US');
    const refreshBalance = () => {
        balanceEl.textContent = formatMoney(balance);
        const purchased = catalog.filter(item => item.count > 0);
        if (receiptDate) {
            receiptDate.textContent = new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
        receiptItems.innerHTML = purchased.map(item => `<p>${item.name} x <strong>${item.count}</strong> ${formatMoney(item.price * item.count)}</p>`).join('');
        const spent = catalog.reduce((sum, item) => sum + item.price * item.count, 0);
        receiptTotal.textContent = 'Total: ' + formatMoney(spent);
        receiptBillion.textContent = '(' + (spent / 1000000000).toFixed(1) + ' billion USD)';
        receiptPercent.textContent = 'You only spent ' + ((spent / 830000000000) * 100).toFixed(6) + '% of the total';
    };
    const receiptItems = document.getElementById('receipt-items');
    const receiptTotal = document.getElementById('receipt-total');
    const receiptBillion = document.getElementById('receipt-billion');
    const receiptPercent = document.getElementById('receipt-percent');
    const catalog = [];
    const receiptDate = document.getElementById('receipt-date');

    document.querySelectorAll('.item').forEach(item => {
        const price = Number(item.querySelector('.price').textContent.replace(/[^0-9.-]/g, ''));
        const isOnce = item.hasAttribute('data-once');
        const name = item.querySelector('h3').textContent;
        const state = { name, price, get count() { return count; }, isOnce };
        catalog.push(state);
        const buy = item.querySelector('.buy');
        const sell = item.querySelector('.sell');
        let count = 0;
        const setCount = value => {
            count = value;
            quantity.value = value;
        };
        const quantity = item.querySelector('.quantity');

        buy.addEventListener('click', () => {
            if (balance < price || (isOnce && count > 0)) {
                refreshBalance();
                return;
            }
            balance -= price;
            setCount(count + 1);
            refreshBalance();
            buy.disabled = balance < price;
            sell.disabled = count < 1;
            quantity.max = isOnce ? 1 : count + Math.floor(balance / price);
        });

        quantity.addEventListener('change', () => {
            const requested = Math.max(0, Math.floor(Number(quantity.value) || 0));
            const difference = requested - count;
            if (difference > 0) {
                const affordable = Math.floor(balance / price);
                const added = Math.min(difference, affordable, isOnce ? 1 : difference);
                setCount(count + added);
                balance -= added * price;
            } else if (difference < 0) {
                setCount(requested);
                balance += Math.abs(difference) * price;
            }
            setCount(count);
            refreshBalance();
            buy.disabled = balance < price || (isOnce && count > 0);
            sell.disabled = count < 1;
            quantity.max = isOnce ? 1 : count + Math.floor(balance / price);
        });

        sell.addEventListener('click', () => {
            if (count < 1) return;
            setCount(count - 1);
            balance += price;
            refreshBalance();
            buy.disabled = balance < price;
            sell.disabled = count < 1;
            quantity.max = isOnce ? 1 : count + Math.floor(balance / price);
        });
    });
});
