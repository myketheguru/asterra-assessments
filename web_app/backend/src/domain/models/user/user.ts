export class User {
  id?: number;
  firstName?: string | null;
  lastName?: string | null;
  address?: string | null;
  phoneNumber?: string | null;

  constructor(props: {
    id?: number;
    firstName?: string | null;
    lastName?: string | null;
    address?: string | null;
    phoneNumber?: string | null;
  }) {
    this.id = props.id;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.address = props.address;
    this.phoneNumber = props.phoneNumber;
  }

  toObject() {
    return {
      id: this.id,
      firstName: this.firstName,
      lastName: this.lastName,
      address: this.address,
      phoneNumber: this.phoneNumber,
    };
  }
}
