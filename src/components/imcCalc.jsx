import { useState } from 'react';
import Button from './Button';
import './ImcCalc.css';
import ImcTable from './ImcTable';

const ImcCalc = ({ data }) => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [imc, setImc] = useState(null);
  const [info, setInfo] = useState(null);
  const [infoClass, setInfoClass] = useState(null);

  const clearForm = (e) => {
    e.preventDefault();
    setHeight("");
    setWeight("");
  };

  const calcImc = (e, height, weight) => {
    e.preventDefault();

    if (!weight || !height) return;

    const weightFloat = +weight.replace(",", ".");
    const heightFloat = +height.replace(",", ".");

    const imcResult = (weightFloat / (heightFloat * heightFloat)).toFixed(1);

    setImc(imcResult);

    const matchingItem = data.find((item) => imcResult >= item.min && imcResult <= item.max);

    if (matchingItem) {
      setInfo(matchingItem.info);
      setInfoClass(matchingItem.infoClass);
    } else {
      setInfo(null);
      setInfoClass(null);
    }
  };

  const resetCalc = (e) => {
    e.preventDefault();
    setImc(null);
    setInfo(null);
    setInfoClass(null)
    setHeight('');
    setWeight('');
  };

  return (
    <div id='calc-container'>
      {!imc ? (
        <>
          <h2>Calculadora de IMC</h2>
          <form id='imc-form'>
            <div className='form-inputs'>
              <div className='form-control'>
                <label htmlFor='height'>Altura:</label>
                <input
                  type='text'
                  name='height'
                  id='height'
                  placeholder='Exemplo: 1,75'
                  onChange={(e) => setHeight (e.target.value)}
                  value={height}
                />
              </div>
              <div className='form-control'>
                <label htmlFor='weight'>Peso:</label>
                <input
                  type='text'
                  name='weight'
                  id='weight'
                  placeholder='Exemplo: 70.5'
                  onChange={(e) => setWeight (e.target.value)}
                  value={weight}
                />
              </div>
            </div>
            <div className='action-control'>
              <Button
                id='calc-btn'
                text='Calcular'
                action={(e) => calcImc(e, height, weight)}
              />
              <Button id='clear-btn' text='Limpar' action={clearForm} />
            </div>
          </form>
        </>
      ) : (
        <ImcTable
          data={data}
          imc={imc}
          info={info}
          infoClass={infoClass}
          resetCalc={resetCalc}
        />
      )}
    </div>
  );
};

export default ImcCalc;
