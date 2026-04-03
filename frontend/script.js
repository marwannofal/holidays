document.addEventListener('DOMContentLoaded', async () => {
    // UI Elements
    const form = document.getElementById('holiday-form');
    const themeToggle = document.getElementById('theme-toggle');
    const loader = document.getElementById('loader');
    const loadingText = document.getElementById('loading-text');
    const errorMessage = document.getElementById('error-message');
    const resultsSection = document.getElementById('results-section');
    const resultsTitle = document.getElementById('results-title');
    const holidaysContainer = document.getElementById('holidays-container');
    const langSelect = document.getElementById('lang');

    const API_BASE_URL = 'http://localhost:8000';

    // --- 1. Localization Dictionary ---
    const i18n = {
        en: {
            title: "World Holidays",
            country: "Country",
            countryPlaceholder: "Search for a country...",
            dateRange: "Date Range",
            dateRangePlaceholder: "Select dates...",
            language: "Language",
            searchBtn: "Search Holidays",
            fetching: "Fetching holidays...",
            noHolidays: "No holidays found between",
            and: "and",
            resultsFor: "Holidays in",
            // --- NEW: Footer Translations ---
            madeWithLove: "Made with love",
            rights: "All rights reserved."
        },
        ar: {
            title: "عطلات العالم",
            country: "الدولة",
            countryPlaceholder: "ابحث عن دولة...",
            dateRange: "النطاق الزمني",
            dateRangePlaceholder: "حدد التواريخ...",
            language: "اللغة",
            searchBtn: "ابحث عن العطلات",
            fetching: "جاري جلب العطلات...",
            noHolidays: "لم يتم العثور على عطلات بين",
            and: "و",
            resultsFor: "العطلات في",
            // --- NEW: Footer Translations ---
            madeWithLove: "صُنع بحب",
            rights: "جميع الحقوق محفوظة."
        }
    };

    // --- 2. Initialize Language & Theme State ---
    const currentLang = localStorage.getItem('lang') || 'en';
    const isDark = localStorage.getItem('theme') === 'dark';

    // Set Language attributes
    langSelect.value = currentLang;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    // Apply translations to UI
    document.getElementById('app-title').textContent = i18n[currentLang].title;
    document.getElementById('label-country').textContent = i18n[currentLang].country;
    document.getElementById('label-date').textContent = i18n[currentLang].dateRange;
    document.getElementById('label-lang').textContent = i18n[currentLang].language;
    document.getElementById('search-btn').textContent = i18n[currentLang].searchBtn;
    document.getElementById('date-range').placeholder = i18n[currentLang].dateRangePlaceholder;
    loadingText.textContent = i18n[currentLang].fetching;

    document.getElementById('current-year').textContent = new Date().getFullYear();
    document.getElementById('made-with-love').textContent = i18n[currentLang].madeWithLove;
    document.getElementById('rights').textContent = i18n[currentLang].rights;

    // Set Theme
    const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>`;
    const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>`;

    if (isDark) {
        document.documentElement.classList.add('dark'); // <-- CHANGED
        themeToggle.innerHTML = sunIcon;
    } else {
        themeToggle.innerHTML = moonIcon;
    }

    // --- 3. Event Listeners for State ---
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark'); // <-- CHANGED
        const darkActive = document.documentElement.classList.contains('dark'); // <-- CHANGED
        localStorage.setItem('theme', darkActive ? 'dark' : 'light');
        themeToggle.innerHTML = darkActive ? sunIcon : moonIcon;
    });

    langSelect.addEventListener('change', (e) => {
        localStorage.setItem('lang', e.target.value);
        window.location.reload(); 
    });

    // --- 4. Initialize Litepicker ---
    const today = new Date();
    const endOfYear = new Date(today.getFullYear(), 11, 31);
    
    const datePicker = new Litepicker({
        element: document.getElementById('date-range'),
        singleMode: false,
        format: 'MMM D, YYYY',
        lang: currentLang, // Litepicker naturally supports multi-language
        startDate: today,
        endDate: endOfYear,
        numberOfMonths: window.innerWidth > 768 ? 2 : 1,
    });

    // --- 5. Fetch Countries & Initialize Tom Select ---
    try {
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,translations');
        let countries = await res.json();
        
        // Sort by translated name if Arabic, otherwise common English
        countries.sort((a, b) => {
            let nameA = currentLang === 'ar' && a.translations?.ara ? a.translations.ara.common : a.name.common;
            let nameB = currentLang === 'ar' && b.translations?.ara ? b.translations.ara.common : b.name.common;
            return nameA.localeCompare(nameB);
        });

        const selectOptions = countries.map(c => {
            let name = currentLang === 'ar' && c.translations?.ara ? c.translations.ara.common : c.name.common;
            return { value: c.cca2, text: name };
        });

        new TomSelect("#country", {
            options: selectOptions,
            items: ['JO'], 
            valueField: 'value',
            labelField: 'text',
            searchField: 'text',
            placeholder: i18n[currentLang].countryPlaceholder,
            render: {
                option: function(data, escape) {
                    const flagUrl = `https://flagcdn.com/w20/${escape(data.value).toLowerCase()}.png`;
                    return `<div style="display: flex; align-items: center;"><img class="flag-img" src="${flagUrl}" style="width:20px; margin-right:10px; border-radius: 2px;">${escape(data.text)}</div>`;
                },
                item: function(data, escape) {
                    const flagUrl = `https://flagcdn.com/w20/${escape(data.value).toLowerCase()}.png`;
                    return `<div style="display: flex; align-items: center;"><img class="flag-img" src="${flagUrl}" style="width:20px; margin-right:10px; border-radius: 2px;">${escape(data.text)}</div>`;
                }
            }
        });
    } catch (err) {
        console.error("Failed to load countries:", err);
    }

    // --- 6. Grouping Continuous Holidays ---
    function groupConsecutiveHolidays(holidays) {
        if (!holidays || holidays.length === 0) return [];

        holidays.sort((a, b) => new Date(a.date) - new Date(b.date));

        const grouped = [];
        let currentGroup = { ...holidays[0], endDate: holidays[0].date, endDayName: holidays[0].day_name };

        const isSameHoliday = (name1, name2) => {
            const n1 = name1.toLowerCase().replace(/\(.*\)/g, '').trim();
            const n2 = name2.toLowerCase().replace(/\(.*\)/g, '').trim();
            return n1.includes(n2) || n2.includes(n1);
        };

        for (let i = 1; i < holidays.length; i++) {
            const current = holidays[i];
            
            const prevDate = new Date(currentGroup.endDate);
            const currDate = new Date(current.date);
            const diffTime = Math.abs(currDate - prevDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1 && isSameHoliday(currentGroup.holiday, current.holiday)) {
                currentGroup.endDate = current.date;
                currentGroup.endDayName = current.day_name;
                if (current.holiday.length < currentGroup.holiday.length) {
                    currentGroup.holiday = current.holiday;
                }
            } else {
                grouped.push(currentGroup);
                currentGroup = { ...current, endDate: current.date, endDayName: current.day_name };
            }
        }
        grouped.push(currentGroup);
        return grouped;
    }

    // --- 7. Form Submission ---
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const countryCode = document.getElementById('country').value;
        const startLiteDate = datePicker.getStartDate();
        const endLiteDate = datePicker.getEndDate();

        if (!startLiteDate || !endLiteDate) {
            return;
        }

        const fromDate = startLiteDate.dateInstance;
        const toDate = endLiteDate.dateInstance;
        const targetYear = fromDate.getFullYear();

        errorMessage.classList.add('hidden');
        resultsSection.classList.add('hidden');
        holidaysContainer.innerHTML = '';
        loader.classList.remove('hidden');

        try {
            const url = new URL(`${API_BASE_URL}/holidays`);
            url.searchParams.append('country', countryCode);
            url.searchParams.append('year', targetYear);
            url.searchParams.append('weekday_lang', currentLang);

            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'An error occurred while fetching holidays.');
            }

            const filteredHolidays = data.holidays.filter(item => {
                const itemDate = new Date(item.date);
                itemDate.setHours(0,0,0,0);
                const start = new Date(fromDate); start.setHours(0,0,0,0);
                const end = new Date(toDate); end.setHours(0,0,0,0);
                return itemDate >= start && itemDate <= end;
            });

            const groupedHolidays = groupConsecutiveHolidays(filteredHolidays);

            // Format dates based on language locale
            const localeStr = currentLang === 'ar' ? 'ar-EG' : 'en-US';
            const formatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
            const fromStr = fromDate.toLocaleDateString(localeStr, formatOptions);
            const toStr = toDate.toLocaleDateString(localeStr, formatOptions);

            renderHolidays(groupedHolidays, data.country_code_alpha2, fromStr, toStr);
            
        } catch (error) {
            errorMessage.textContent = error.message;
            errorMessage.classList.remove('hidden');
        } finally {
            loader.classList.add('hidden');
        }
    });

    // --- 8. Rendering Logic ---
    function renderHolidays(holidays, countryCode, fromStr, toStr) {
        if (holidays.length === 0) {
            errorMessage.textContent = `${i18n[currentLang].noHolidays} ${fromStr} ${i18n[currentLang].and} ${toStr}.`;
            errorMessage.classList.remove('hidden');
            return;
        }

        // Get translated country name back from TomSelect
        const countryName = document.getElementById('country').nextElementSibling.querySelector('.item').textContent.trim();
        
        resultsTitle.textContent = `${i18n[currentLang].resultsFor} ${countryName} (${fromStr} - ${toStr})`;

        const localeStr = currentLang === 'ar' ? 'ar-EG' : 'en-US';
        const formatOptions = { month: 'short', day: 'numeric', year: 'numeric' };

        holidays.forEach(item => {
            const card = document.createElement('div');
            card.className = 'holiday-card';
            
            const startDateObj = new Date(item.date);
            const startFormatted = startDateObj.toLocaleDateString(localeStr, formatOptions);
            
            let dateText = "";
            let dayText = "";

            if (item.date !== item.endDate) {
                const endDateObj = new Date(item.endDate);
                const endFormatted = endDateObj.toLocaleDateString(localeStr, formatOptions);
                const toWord = currentLang === 'ar' ? 'إلى' : 'to';
                dateText = `${startFormatted} ${toWord} ${endFormatted}`;
                dayText = `${item.day_name} ${toWord} ${item.endDayName}`;
            } else {
                dateText = startFormatted;
                dayText = item.day_name;
            }

            card.innerHTML = `
                <div class="holiday-date">${dateText} • ${dayText}</div>
                <div class="holiday-name">${item.holiday}</div>
            `;
            holidaysContainer.appendChild(card);
        });

        resultsSection.classList.remove('hidden');
    }
});