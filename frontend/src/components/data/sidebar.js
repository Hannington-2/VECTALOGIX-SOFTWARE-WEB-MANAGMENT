 export const menuData = [
    {
        Section: "MAIN",
        items: [
            {label: 'Dashboard', icon: 'fa-regular fa-calender-days',  active: false,  path: '/dashboard'}
        ],
    },

    {
        Section: "CRM",
        items: [
            {label: 'Customers', icon: "fa-solid fa-user-group", active: false, path: '/Customers'},
        ]
    },

    {
        Section: "CATALOG",
        items: [
            {label: 'Products & Services', icon: "fa-solid fa-box", active: false,  path: '/Products-Services'},
        ]
    },

    {
        Section: "WORK ORDERS",
        items: [
            { label: 'Projects', icon: 'fa-solid fa-briefcase', active: false, path: '/Projects' },
            { label: 'Agreements', icon: 'fa-regular fa-file-lines', active: false, path: '/Agreements' },
            { label: 'Time Logs', icon: 'fa-regular fa-clock', active: false, path: '/Time-Logs' }
          ]
    },

    {
        Section: "FINANCE",
        items: [
            { label: 'Quotations', icon: 'fa-regular fa-file-lines', active: false, path: '/Quotations' },
            { label: 'Invoices', icon: 'fa-solid fa-file-invoice', active: false, path: '/Invoices' },
            { label: 'Recurring Invoices', icon: 'fa-solid fa-arrows-rotate', active: false, path: '/Recurring-Invoices' },
            { label: 'Transactions', icon: 'fa-solid fa-money-bill-transfer', active: false, path: '/Transactions' },
            { label: 'Expenses', icon: 'fa-solid fa-receipt', active: false, path: '/Expenses' }
          ]
      
    },
    
    // {
    //     Section: "TEAM",
        
    //         items: [
    //             { label: 'Team Members', icon: 'fa-solid fa-users', active: false },
    //             { label: 'Payroll', icon: 'fa-solid fa-money-check-dollar', active: false },
    //             { label: 'Leave / Attendance', icon: 'fa-regular fa-calendar-xmark', active: false }
    //         ]
    // },
    
    {
        Section: "Support",
        items: [
            {label: 'Support', icon: "fa-solid fa-headset", active: false, path: '/Support'}
        ]
    },

    {
        Section: "Call Center",
        collapsible: true,
        items: [
            { label: 'Overview', icon: 'fa-solid fa-phone', active: true, path: '/Call-Center/Overview' }, 
            { label: 'Softphone', icon: 'fa-solid fa-mobile-screen', active: false, path: '/Call-Center/Softphone' },
            { label: 'Call History', icon: 'fa-solid fa-clock-rotate-left', active: false, path: '/Call-Center/Call-History' },
            { label: 'Missed Calls', icon: 'fa-solid fa-phone-slash', active: false, path: '/Call-Center/Missed-Calls' },
            { label: 'Recordings', icon: 'fa-solid fa-play', active: false, path: '/Call-Center/Recordings' },
            { label: 'Call Queues', icon: 'fa-solid fa-users-viewfinder', active: false, path: '/Call-Center/Call-Queues' }
          ]
    },
]
