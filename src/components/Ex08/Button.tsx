import{ Component } from 'react'

export default class Button extends Component {
  render() {
    return (
      <td style={{ padding: 10 }}>
        <button
          style={{
            padding: "5px 10px",
            marginRight: 5,
            background: "#fff",
            border: "1px solid #ccc",
          }}
        >
          Sửa
        </button>
        <button
          style={{
            padding: "5px 10px",
            background: "#ff4d4d",
            color: "white",
            border: "none",
          }}
        >
          Xóa
        </button>
      </td>
    );
  }
}
