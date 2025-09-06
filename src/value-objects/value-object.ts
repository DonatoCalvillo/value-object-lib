export abstract class ValueObject<T> {
  protected readonly props: T;

  constructor(props: T) {
    this.props = Object.freeze(props);
  }

  toJSON(): T {
    return this.props;
  }

  equals(vo?: ValueObject<T>): boolean {
    if (vo === undefined) return false;
    return JSON.stringify(this.props) === JSON.stringify(vo.props);
  }
}
