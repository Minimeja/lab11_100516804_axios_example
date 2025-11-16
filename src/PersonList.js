import React, { Component } from 'react';
import axios from 'axios';
import Table from 'react-bootstrap/Table';

class PersonList extends Component {
  state = {
    persons: [],
    loading: true,
    error: null
  };

  componentDidMount() {
  axios
    .get(
      'https://randomuser.me/api/?results=6&nat=ng,jp,de,us,br,au'
    )
    .then((res) => {
      const persons = res.data.results;
      this.setState({ persons, loading: false });
    })
    .catch((err) => {
      this.setState({ error: 'Error fetching data', loading: false });
    });


  }

  render() {
    const { persons, loading, error } = this.state;

    if (loading) return <p>Loading users...</p>;
    if (error) return <p className="text-danger">{error}</p>;

    return (
      <>
        <h2 className="mb-3">Random Users (Axios)</h2>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Avatar</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            {persons.map((p, index) => (
              <tr key={p.login.uuid}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={p.picture.thumbnail}
                    alt="avatar"
                    style={{ borderRadius: '50%' }}
                  />
                </td>
                <td>{p.name.first} {p.name.last}</td>
                <td>{p.email}</td>
                <td>{p.location.country}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </>
    );
  }
}

export default PersonList;
