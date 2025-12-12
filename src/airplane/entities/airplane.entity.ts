type FrontHour = 0 | 1;
type BackHour = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type Hour = `${FrontHour}${BackHour}` | '20' | '21' | '22' | '23';
type TenMinute = 0 | 1 | 2 | 3 | 4 | 5;
type OneMintue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type Minute = `${TenMinute}${OneMintue}`;
export class Airplane {
  name: string;
  available: number;
  schedule?: {
    departure: string;
    destination: string;
    departureDate: Date;
    departureTime: `${Hour}:${Minute}`;
  };
}
