(() => {
    let rawReports = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;
    console.clear()
    let reports = rawReports.split('\n')

    for (let i = 0; i < reports.length; i++) {
        reports[i] = reports[i].split(' ')
    }

    for (let i = 0; i < reports.length; i++) {
        for (let j = 0; j < reports[i].length; j++) {
            reports[i][j] = +reports[i][j]
        }
    }

    for (let i = 0; i < reports.length; i++) {
        for (let j = 0; j < reports[i].length; j++) {
            reports[i][j]
        }
    }

    function isStrictlyMonotonic(arr) {
        if (arr.length < 2) return true;
        let increasing = true;
        let decreasing = true;
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] <= arr[i - 1]) increasing = false;
            if (arr[i] >= arr[i - 1]) decreasing = false;
        }
        return increasing || decreasing;
    }

    function adjacentDiffsInRange(arr, min = 1, max = 3) {
        for (let i = 1; i < arr.length; i++) {
            const diff = Math.abs(arr[i] - arr[i - 1]);
            if (diff < min || diff > max) return false;
        }
        return true;
    }

    function checkReport(arr) {
        return isStrictlyMonotonic(arr) && adjacentDiffsInRange(arr) ? 'safe' : 'unsafe';
    }

    const results = reports.map(row => checkReport(row));
    results.forEach((r, i) => {
        console.log(`${i + 1}. ${JSON.stringify(reports[i])} -> ${r}`);
    });
})();
