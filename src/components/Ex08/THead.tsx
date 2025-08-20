import{ Component } from 'react'

export default class THead extends Component {
  render() {
    return (
      <thead>
        <tr style={{ background: "#e1e8ed", color: "#657786" }}>
          <th style={{ padding: 10, textAlign: "center" }}>STT</th>
          <th style={{ padding: 10, textAlign: "center" }}>Họ và tên</th>
          <th style={{ padding: 10, textAlign: "center" }}>Ngày sinh</th>
          <th style={{ padding: 10, textAlign: "center" }}>Giới tính</th>
          <th style={{ padding: 10, textAlign: "center" }}>Địa chi</th>
          <th style={{ padding: 10, textAlign: "center" }}>Hành động</th>
        </tr>
      </thead>
    );
  }
}
