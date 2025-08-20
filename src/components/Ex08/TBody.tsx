import { Component } from 'react'
import Button from"./Button";

export default class TBody extends Component {
  render() {
    return (
      <tbody>
        <tr style={{ background: "white" }}>
          <td style={{ padding: 10 }}>1</td>
          <td style={{ padding: 10 }}>Malcolm Lockyer</td>
          <td style={{ padding: 10 }}>21/03/1961</td>
          <td style={{ padding: 10 }}>Nam</td>
          <td style={{ padding: 10 }}>New york</td>
          <Button/>
        </tr>
        <tr style={{ background: "white" }}>
          <td style={{ padding: 10 }}>2</td>
          <td style={{ padding: 10 }}>Maria</td>
          <td style={{ padding: 10 }}>11/02/1990</td>
          <td style={{ padding: 10 }}>Nữ</td>
          <td style={{ padding: 10 }}>London</td>
          <Button/>
        </tr>
      </tbody>
    );
  }
}
