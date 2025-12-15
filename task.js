// задание 1
        let password = 'пароль'
        let userInput = prompt('Введите пароль')
        
        if (userInput === password) {
            alert('Пароль введен верно')
        } else {
            alert('Пароль введен неправильно')
        }
        


// задание 2
        let c = 2
        
        if (c > 0 && c < 10) {
            console.log('Верно')
        } else {
            console.log('Неверно')
        }
        

        let testValues = [0, 10, -3, 2]
        for (let i = 0; i < testValues.length; i++) {
            let c = testValues[i]
            if (c > 0 && c < 10) {
                console.log('Для значения ' + c + ': Верно')
            } else {
                console.log('Для значения ' + c + ': Неверно')
            }
        }
        
// задание 3
        let d = 50
        let e = 120
        
        if (d > 100 || e > 100) {
            console.log('Верно')
        } else {
            console.log('Неверно')
        }
   
        
        // задание 4

        let a = '2'
        let b = '3'
        alert(Number(a) + Number(b))
        
     
         // задание 5

        let monthNumber = 12
        
        if (monthNumber < 1 || monthNumber > 12) {
            console.log('номер месяца должен быть от 1 до 12')
        } else {
            switch (monthNumber) {
                case 1:
                case 2:
                case 12:
                    console.log('зима')
                    break
                case 3:
                case 4:
                case 5:
                    console.log('весна')
                    break
                case 6:
                case 7:
                case 8:
                    console.log('лето')
                    break
                case 9:
                case 10:
                case 11:
                    console.log('осень')
                    break
                default:
                    console.log('неккоректный месяц')
            }
        }