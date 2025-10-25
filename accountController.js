const accountsData = [
    {
      "_id": "68f863f0196d296c9e219f27",
      "isActive": true,
      "picture": "https://files.consumerfinance.gov/f/images/protected-honey_1140x642_ai_fw_io.original.png",
      "balance": "$2,522.30",
      "client": "Donny Garza",
      "gender": "female"
    },
    {
      "_id": "68f863f01b7c89b7d605d8f6",
      "isActive": false,
      "picture": "http://placehold.it/32x32",
      "balance": "$1,864.79",
      "client": "Stacie Cooke",
      "gender": "female"
    },
    {
      "_id": "68f863f0fe2b28c8b63d69f0",
      "isActive": true,
      "picture": "http://placehold.it/32x32",
      "balance": "$3,719.04",
      "client": "Jimmie Huynh",
      "gender": "male"
    },
    {
      "_id": "68f863f0a59ac863d0382f7c",
      "isActive": true,
      "picture": "http://placehold.it/32x32",
      "balance": "$1,446.51",
      "client": "Jose Flores",
      "gender": "male"
    },
    {
      "_id": "68f863f0b2591ba325298151",
      "isActive": false,
      "picture": "http://placehold.it/32x32",
      "balance": "$2,992.14",
      "client": "Manuel Vargas",
      "gender": "male"
    },
    {
      "_id": "68f863f013582496f8d38933",
      "isActive": true,
      "picture": "http://placehold.it/32x32",
      "balance": "$3,948.39",
      "client": "Letitia Joyce",
      "gender": "female"
    },
    {
      "_id": "68f863f04f860162142d7de4",
      "isActive": true,
      "picture": "http://placehold.it/32x32",
      "balance": "$2,109.28",
      "client": "Roxanne Franco",
      "gender": "female"
    }
];

// I Parte (80% )


const getAllAccounts = (req, res) => {
    res.json({
        count: accountsData.length,
        data: accountsData
    });
};


const getAccountById = (req, res) => {
    const { id } = req.params;
    const account = accountsData.find(acc => acc._id === id);

    if (account) {
        res.json({
            finded: true,
            account: account
        });
    } else {
        res.status(404).json({
            finded: false,
            account: null
        });
    }
};


const findAccountsByQuery = (req, res) => {
    const query = req.query;
    const queryKey = Object.keys(query)[0];
    const queryValue = query[queryKey];

    if (!queryKey || !queryValue) {
        return res.status(400).json({ error: 'Se requiere un parámetro de consulta (id, client o gender).' });
    }

    const results = accountsData.filter(acc => {
        if (acc[queryKey]) {
            return acc[queryKey].toLowerCase().includes(queryValue.toLowerCase());
        }
        return false;
    });

    if (results.length === 0) {
        return res.json({ finded: false });
    }

    if (results.length === 1) {
        return res.json({
            finded: true,
            account: results[0]
        });
    }

    res.json({
        finded: true,
        data: results
    });
};

// II Parte (20%)


const getAccountsBalance = (req, res) => {
    const activeAccounts = accountsData.filter(acc => acc.isActive === true);

    if (activeAccounts.length === 0) {
        return res.json({
            status: false,
            accountBalance: 0
        });
    }

    const totalBalance = activeAccounts.reduce((sum, account) => {
        const balanceValue = parseFloat(account.balance.replace('$', '').replace(',', ''));
        return sum + balanceValue;
    }, 0);

    res.json({
        status: true,
        accountBalance: parseFloat(totalBalance.toFixed(2))
    });
};


module.exports = {
    getAllAccounts,
    getAccountById,
    findAccountsByQuery,
    getAccountsBalance
};
