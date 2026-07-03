const weatherIcon = document.querySelector('#weather-icon')
const weatherPage = document.querySelector('#weather-page')
let currentTheme = "theme-cloudy";
weatherPage.classList.add(currentTheme);

function changeTheme () {
    weatherPage.classList.remove(currentTheme);
    if (this.name === 'unknown') {
        currentTheme = 'theme-cloudy';
        weatherIcon.src = 'assets/icons/cloudy.png'
        weatherIcon.alt = 'Cloudy weather icon'
    } else {
        currentTheme = `theme-${this.name}`;
        weatherIcon.src = `assets/icons/${this.name}.png`
        weatherIcon.alt = this.alt
    }
    weatherPage.classList.add(currentTheme);
}
const weatherConditions = {
    //Snow
    'type_1' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    'type_33' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    'type_34' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    'type_35' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    'type_17' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    'type_31' : {name: 'snow', alt: 'Snow weather icon', changeTheme},
    //Rain/Snow
    'type_10' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_11' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_13' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_14' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_22' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_23' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_32' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    'type_9' : {name: 'rain-snow', alt: 'Rain/snow weather icon', changeTheme},
    //Rain
    'type_2' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_20' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_21' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_24' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_25' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_26' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_3' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_4' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_5' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    'type_6' : {name: 'rain', alt: 'Rain weather icon', changeTheme},
    //Fog
    'type_12' : {name: 'fog', alt: 'Fog weather icon', changeTheme},
    'type_19' : {name: 'fog', alt: 'Fog weather icon', changeTheme},
    'type_30' : {name: 'fog', alt: 'Fog weather icon', changeTheme},
    'type_8' : {name: 'fog', alt: 'Fog weather icon', changeTheme},
    //Cloudy
    'type_41' : {name: 'cloudy', alt: 'Cloudy weather icon', changeTheme},
    'type_42' : {name: 'cloudy', alt: 'Cloudy weather icon', changeTheme},
    //Sunny
    'type_43' : {name: 'sunny', alt: 'Sunny weather icon', changeTheme},
    'type_27' : {name: 'sunny', alt: 'Sunny weather icon', changeTheme},
    //Hail
    'type_16' : {name: 'hail', alt: 'Hail weather icon', changeTheme},
    'type_40' : {name: 'hail', alt: 'Hail weather icon', changeTheme},
    //Thunderstorm
    'type_18' : {name: 'thunderstorm', alt: 'Thunderstorm weather icon', changeTheme},
    'type_37' : {name: 'thunderstorm', alt: 'Thunderstorm weather icon', changeTheme},
    'type_38' : {name: 'thunderstorm', alt: 'Thunderstorm weather icon', changeTheme},
    //Default
    default : {name: 'unknown', changeTheme},
}


//Function is doing more than checking type, it also runs the change theme function
const checkType = (weatherCondition) => {
    const currentType = weatherCondition.days[0].conditions;
    if (!weatherConditions[currentType]) {
        weatherConditions.default.changeTheme()
    }
    else {
        weatherConditions[currentType].changeTheme()
    }
}

export { checkType }


//This was my original approach until I learned about object lookup tables
/*const conditionsImage = (condition) => {
    if (condition.condition === 'type_1' || condition.condition === 'type_33' || condition.condition === 'type_34' || condition.condition === 'type_31' ||
        condition.condition === 'type_35' || condition.condition === 'type_17') {
        //use snow
    } else if (condition.condition === 'type_10' || condition.condition === 'type_11' || condition.condition === 'type_13' || condition.condition === 'type_14' ||
               condition.condition === 'type_22' || condition.condition === 'type_23' || condition.condition === 'type_32' || condition.condition === 'type_9') {
        //use rain/snow combo
    } else if (condition.condition === 'type_2' || condition.condition === 'type_20' || condition.condition === 'type_21' || condition.condition === 'type_24' ||
               condition.condition === 'type_25' || condition.condition === 'type_26' || condition.condition === 'type_3' || condition.condition === 'type_4' ||
               condition.condition === 'type_5' || condition.condition === 'type_6') {
        //use rain      
    } else if (condition.condition === 'type_12' || condition.condition === 'type_19' || condition.condition === 'type_30' || condition.condition === 'type_8') {
        //use fog
    } else if (condition.condition === 'type_28' || condition.condition === 'type_41' || condition.condition === 'type_42' || condition.condition === 'type_40') {
        //use cloudy
    } else if (condition.condition === 'type_43' || condition.condition === 'type_27') {
        //use sunny
    } else if (condition.condition === 'type_16' || condition.condition === 'type_40') {
        //use hail
    } else if (condition.condition === 'type_18' || condition.condition === 'type_37' || condition.condition === 'type_38') {
        //use thunderstorm
    } else {
        //use default
    }
}

export {conditionsImage}*/