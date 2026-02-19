const flames = ['F', 'L', 'A', 'M', 'E', 'S'];
const name1 = "Hari Ganesh R";
const name2 = "Gayathri s";

function flamesGame(n1, n2) {
    n1 = n1.replace(/\s+/g, '').toLowerCase();
    n2 = n2.replace(/\s+/g, '').toLowerCase();

    let arr1 = n1.split('');
    let arr2 = n2.split('');

    // Remove common characters
    for (let i = 0; i < arr1.length; i++) {
        const idx = arr2.indexOf(arr1[i]);
        if (idx !== -1) {
            arr1[i] = '';
            arr2[idx] = '';
        }
    }

    const remainingCount = (arr1.join('') + arr2.join('')).length;
    const flamesIndex = remainingCount % flames.length;
    return flames[flamesIndex];
}

console.log('flames:', flamesGame(name1, name2));
