export class Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  information: string;
  category: number;
  img: string;

  constructor(id: number, firstName: string, lastName: string, email: string, phone: string, address: string, information: string, img: string, category: number) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.address = address;
    this.information = information;
    this.img = img;
    this.category = category;
  }
}
