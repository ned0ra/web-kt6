const card = document.getElementById('card');
const toggle = document.getElementById('toggle');

let isDarkTheme = false;

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    
    card.classList.toggle("bg-gray-900");
    card.classList.toggle("text-white");
    
    if (isDarkTheme) {
        document.body.classList.remove("from-gray-50", "to-gray-100");
        document.body.classList.add("from-gray-800", "to-gray-900");
        
        card.classList.remove("border-gray-200");
        card.classList.add("border-gray-700");
        
        toggle.innerHTML = `
            <span class="flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd" />
                </svg>
                Включить светлую тему
            </span>
        `;
        
        toggle.classList.remove("from-blue-500", "to-blue-600", "hover:from-blue-600", "hover:to-blue-700");
        toggle.classList.add("from-yellow-500", "to-yellow-600", "hover:from-yellow-600", "hover:to-yellow-700");
    } else {
        document.body.classList.remove("from-gray-800", "to-gray-900");
        document.body.classList.add("from-gray-50", "to-gray-100");
        
        card.classList.remove("border-gray-700");
        card.classList.add("border-gray-200");
        
        toggle.innerHTML = `
            <span class="flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                </svg>
                Сменить тему
            </span>
        `;
        
        toggle.classList.remove("from-yellow-500", "to-yellow-600", "hover:from-yellow-600", "hover:to-yellow-700");
        toggle.classList.add("from-blue-500", "to-blue-600", "hover:from-blue-600", "hover:to-blue-700");
    }
}

toggle.addEventListener('click', toggleTheme);
infoButton.addEventListener('click', showInfo);