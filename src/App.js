import logo from './logo.svg';
import './App.css';
import { User } from './Components/task1';
import { UserData } from './Components/task2';
import { UserData2 } from './Components/task3';
import { UserEf } from './Components/task4Ef';
import { MyTimer } from './Components/Timer';
import { CardList } from './Components/Card';
import { Quote } from './Components/Card2';
import { Book, Book2 } from './Components/Book';
import Task4 from './Components/Task4/Task4';

const obj = { name: 'Irina', age: 20 };
const str = "Телевизор отупляет и убивает много времени. Выключите его, и вы сохраните несколько клеток вашего мозга. Однако будьте осторожны — отупеть можно и за компьютером Apple. Будь честен с самим собой, и с людьми, всегда делай все вовремя, никогда не сдавайся, иди к своим целям, даже если все плохо."


function App() {
  return (
    <div className="App">
      <header className="App-header">

        <Task4 text={str}></Task4>

        {/* <User> </User> */}
        {/* <UserData></UserData> */}
        {/* <UserData2 user={obj}> </UserData2> */}
        {/* <UserEf></UserEf> */}
        {/* <MyTimer></MyTimer> */}
        {/* <Quote></Quote> */}
        {/* <Book2></Book2> */}

        {/* дзззз */}
        {/* <Book text = " Объект state описывает внутреннее состояние компонента, он похож на props за тем исключением, что состояние определяется внутри компонента и доступно только из компонента. Если props представляет входные данные,которые передаются в компонент извне, то состояние хранит такие объекты, которые создаются в компоненте и полностью зависят от компонента."></Book> */}

      </header>
    </div>
  );
}

export default App;
