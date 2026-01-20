export class Hobby {
  id?: number;
  userId?: number | null;
  hobby?: string | null;

  constructor(props: { id?: number; userId?: number | null; hobby?: string | null }) {
    this.id = props.id;
    this.userId = props.userId;
    this.hobby = props.hobby;
  }

  toObject() {
    return {
      id: this.id,
      userId: this.userId,
      hobby: this.hobby,
    };
  }
}
