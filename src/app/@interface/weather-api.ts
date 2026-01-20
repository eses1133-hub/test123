export interface WeatherApi {
  success:string,
  result:Result,
  records:Records
}
export interface Result{
  resource_id:string,
  fields:Array<Fields>
}
export interface Fields{
  id:string,
  type:string,
}

export interface Records{
  Locations:Array<Locations>,
}
export interface Locations{
  DatasetDescription:string,
  LocationsName:string,
  Dataid:string,
  Location:Array<Location>
}
export interface Location{
  LocationName:string,
  Geocode:string,
  Latitude:string,
  Longitude:string,
  WeatherElement:Array<WeatherElement>
}
export interface WeatherElement{
  ElementName:string,
  Time:Array<Time>
}
export interface Time{
  DataTime?:string,
  StartTime?:string,
  EndTime?:string,
  ElementValue:Array<ElementValue>
}
export interface ElementValue{
  Temperature?:string,
  DewPoint?:string,
  RelativeHumidity?:string,
  ApparentTemperature?:string,
  ComfortIndex?:string,
  ComfortIndexDescription?:string,
  WindSpeed?:string,
  BeaufortScale?:string,
  WindDirection?:string,
  ProbabilityOfPrecipitation?:string,
  Weather?:string,
  WeatherCode?:string,
  WeatherDescription?:string
}






// interface RootObject {
//   success: string;
//   result: Result;
//   records: Records;
// }

// interface Records {
//   Locations: Location2[];
// }

// interface Location2 {
//   DatasetDescription: string;
//   LocationsName: string;
//   Dataid: string;
//   Location: Location[];
// }

// interface Location {
//   LocationName: string;
//   Geocode: string;
//   Latitude: string;
//   Longitude: string;
//   WeatherElement: WeatherElement[];
// }

// interface WeatherElement {
//   ElementName: string;
//   Time: Time[];
// }

// interface Time {
//   DataTime?: string;
//   ElementValue: ElementValue[];
//   StartTime?: string;
//   EndTime?: string;
// }

// interface ElementValue {
//   Temperature?: string;
//   DewPoint?: string;
//   RelativeHumidity?: string;
//   ApparentTemperature?: string;
//   ComfortIndex?: string;
//   ComfortIndexDescription?: string;
//   WindSpeed?: string;
//   BeaufortScale?: string;
//   WindDirection?: string;
//   ProbabilityOfPrecipitation?: string;
//   Weather?: string;
//   WeatherCode?: string;
//   WeatherDescription?: string;
// }

// interface Result {
//   resource_id: string;
//   fields: Field[];
// }

// interface Field {
//   id: string;
//   type: string;
// }
