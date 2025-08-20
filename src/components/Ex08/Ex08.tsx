import{ Component } from 'react'
import THead from "./THead";
import TBody from "./TBody";
export default class Ex08 extends Component {
  render() {
    return (
      <>
        <table
          style={{
            width: "100%",
            border:"1",
            background: "#f5f7fa",
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
          }}
        >
          <THead/>
          <TBody/>
        </table>
      </>
    );
  }
}
