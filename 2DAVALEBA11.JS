const cart = [
  {
    name: "ვაშლი",
    price: 2,
    _quantity: 5,
    get quantity() {
      return this._quantity;
    },
    set quantity(value) {
      if (value > 0) {
        this._quantity = value;
      } else {
        console.log("რაოდენობა უნდა იყოს დადებითი რიცხვი!");
      }
    },
    get totalPrice() {
      return this.price * this._quantity;
    }
  },
  {
    name: "ბანანი",
    price: 3,
    _quantity: 2,
    get quantity() {
      return this._quantity;
    },
    set quantity(value) {
      if (value > 0) {
        this._quantity = value;
      } else {
        console.log("რაოდენობა უნდა იყოს დადებითი რიცხვი!");
      }
    },
    get totalPrice() {
      return this.price * this._quantity;
    }
  },
  {
    name: "ფორთოხალი",
    price: 4,
    _quantity: 4,
    get quantity() {
      return this._quantity;
    },
    set quantity(value) {
      if (value > 0) {
        this._quantity = value;
      } else {
        console.log("რაოდენობა უნდა იყოს დადებითი რიცხვი!");
      }
    },
    get totalPrice() {
      return this.price * this._quantity;
    }
  }
];

let totalCartPrice = 0;
for (let item of cart) {
  totalCartPrice += item.totalPrice;
}

console.log("კალათის საერთო ღირებულება:", totalCartPrice);
