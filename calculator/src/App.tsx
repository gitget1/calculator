import { useState } from 'react'
import './App.css'

/**
 * 계산기 컴포넌트
 * 기본 사칙연산(+, -, *, /)을 수행하는 계산기
 */
export default function App() {
  // 상태 관리: 계산기에 필요한 4가지 상태 변수
  const [display, setDisplay] = useState('0') // 화면에 표시되는 값 (문자열)
  const [previousValue, setPreviousValue] = useState<number | null>(null) // 연산자 입력 전 첫 번째 숫자
  const [operation, setOperation] = useState<string | null>(null) // 선택된 연산자 (+, -, *, /)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false) // 새 숫자 입력 대기 여부 (연산자 입력 후 true)

  /**
   * 숫자 버튼 입력 처리 함수
   * @param num - 입력된 숫자 (문자열)
   * 
   * 기능:
   * - 연산자 입력 후 새 숫자 입력 대기 상태면: 화면을 새 숫자로 교체
   * - 그 외의 경우: 현재 화면 값이 '0'이면 교체, 아니면 뒤에 숫자 추가
   */
  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      // 연산자 입력 후 새 숫자 입력 대기 상태
      setDisplay(num) // 화면을 새 숫자로 교체
      setWaitingForNewValue(false) // 대기 상태 해제
    } else {
      // 일반 숫자 입력
      // 화면이 '0'이면 새 숫자로 교체, 아니면 뒤에 숫자 추가
      setDisplay(display === '0' ? num : display + num) 
    }
  }

  /**
   * 연산자 버튼 입력 처리 함수
   * @param op - 입력된 연산자 (+, -, *, /)
   * 
   * 기능:
   * - 첫 번째 숫자만 입력된 경우: 현재 값을 previousValue에 저장
   * - 이미 연산이 진행 중인 경우: 이전 연산을 먼저 계산하고 결과를 표시
   * - 새 연산자를 저장하고 다음 숫자 입력 대기 상태로 전환
   */
  const inputOperation = (op: string) => {
    const currentValue = parseFloat(display) // 화면의 문자열을 숫자로 변환

    if (previousValue === null) {
      // 첫 번째 숫자만 입력된 경우: 현재 값을 저장
      setPreviousValue(currentValue) 
    } else if (operation) {
      // 이미 연산이 진행 중인 경우: 이전 연산을 먼저 계산
      const result = calculate(previousValue, currentValue, operation)
      setDisplay(String(result)) // 계산 결과를 화면에 표시
      setPreviousValue(result) // 계산 결과를 이전 값으로 저장 (연속 연산 지원)
    }

    // 공통 처리: 다음 숫자 입력 대기 상태로 전환하고 새 연산자 저장
    setWaitingForNewValue(true) // 다음 숫자 입력 대기
    setOperation(op) // 새 연산자 저장
  }

  /**
   * 실제 계산을 수행하는 함수
   * @param prev - 첫 번째 숫자
   * @param current - 두 번째 숫자
   * @param op - 연산자 (+, -, *, /)
   * @returns 계산 결과
   * 
   * 기능: 연산자에 따라 사칙연산 수행
   */
  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current // 덧셈
      case '-':
        return prev - current // 뺄셈
      case '*':
        return prev * current // 곱셈
      case '/':
        return prev / current // 나눗셈
      default:
        return current // 알 수 없는 연산자는 현재 값 반환
    }
  }

  /**
   * 등호(=) 버튼 클릭 시 최종 계산 수행
   * 
   * 기능:
   * - 이전 값과 연산자가 있을 때만 계산 수행
   * - 계산 결과를 화면에 표시
   * - 모든 상태를 초기화 (다음 계산을 위해)
   */
  const performCalculation = () => {
    if (previousValue !== null && operation) {
      // 이전 값과 연산자가 모두 있을 때만 계산 수행
      const currentValue = parseFloat(display) // 현재 화면 값을 숫자로 변환(parsefloat는 부동소수점)
      const result = calculate(previousValue, currentValue, operation) // 계산 수행
      setDisplay(String(result)) // 결과를 화면에 표시
      
      // 상태 초기화 (다음 계산을 위해)
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true) // 새 계산 대기 상태
    }
  }

  /**
   * 초기화(Clear) 버튼 클릭 시 모든 상태를 초기화
   * 
   * 기능: 계산기의 모든 상태를 초기 상태로 되돌림
   */
  const clear = () => {
    setDisplay('0') // 화면을 '0'으로 초기화
    setPreviousValue(null) // 이전 값 초기화
    setOperation(null) // 연산자 초기화
    setWaitingForNewValue(false) // 대기 상태 해제
  }

  /**
   * 소수점(.) 버튼 입력 처리 함수
   * 
   * 기능:
   * - 연산자 입력 후 새 숫자 입력 대기 상태면: '0.'로 시작
   * - 현재 값에 소수점이 없으면: 소수점 추가
   * - 이미 소수점이 있으면: 아무 동작도 하지 않음 (중복 방지)
   */
  const inputDecimal = () => {
    if (waitingForNewValue) {
      // 연산자 입력 후 새 숫자 입력 대기 상태: '0.'로 시작
      setDisplay('0.')
      setWaitingForNewValue(false) // 대기 상태 해제
    } else if (display.indexOf('.') === -1) {
      // 현재 값에 소수점이 없을 때만 소수점 추가
      setDisplay(display + '.')
    }
    // 이미 소수점이 있으면 아무 동작도 하지 않음
  }

  /**
   * 계산기 UI 렌더링
   * - 화면 표시 영역 (display)
   * - 버튼 그리드 레이아웃
   */
  return (
    <div className="calculator-container">
      <div className="calculator">
        {/* 계산 결과 표시 영역 */}
        <div className="display">{display}</div>
        
        {/* 버튼 그리드 */}
        <div className="buttons">
          {/* 첫 번째 줄: 초기화, 나눗셈, 곱셈, 뺄셈 */}
          <button className="button button-clear" onClick={clear}>C</button>
          <button className="button button-operator" onClick={() => inputOperation('/')}>/</button>
          <button className="button button-operator" onClick={() => inputOperation('*')}>×</button>
          <button className="button button-operator" onClick={() => inputOperation('-')}>-</button>
          
          {/* 두 번째 줄: 7, 8, 9, 덧셈 */}
          <button className="button button-number" onClick={() => inputNumber('7')}>7</button>
          <button className="button button-number" onClick={() => inputNumber('8')}>8</button>
          <button className="button button-number" onClick={() => inputNumber('9')}>9</button>
          <button className="button button-operator" onClick={() => inputOperation('+')}>+</button>
          
          {/* 세 번째 줄: 4, 5, 6, 등호 */}
          <button className="button button-number" onClick={() => inputNumber('4')}>4</button>
          <button className="button button-number" onClick={() => inputNumber('5')}>5</button>
          <button className="button button-number" onClick={() => inputNumber('6')}>6</button>
          <button className="button button-equals" onClick={performCalculation}>=</button>
          
          {/* 네 번째 줄: 1, 2, 3 */}
          <button className="button button-number" onClick={() => inputNumber('1')}>1</button>
          <button className="button button-number" onClick={() => inputNumber('2')}>2</button>
          <button className="button button-number" onClick={() => inputNumber('3')}>3</button>

          {/* 다섯 번째 줄: 0 (2칸 차지), 소수점 */}
          <button className="button button-number button-zero" onClick={() => inputNumber('0')}>0</button>
          <button className="button button-number" onClick={inputDecimal}>.</button>
        </div>
      </div>
    </div>
  )
}