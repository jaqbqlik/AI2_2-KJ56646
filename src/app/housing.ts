
import { Injectable } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';

@Injectable({
  providedIn: 'root',
})
export class Housing {
  url = 'http://localhost:55646/locations';
  //json-server --watch --port=55646 src/assets/db.json
  async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }
  // async getHousingLocationById(id: number): Promise<HousingLocationInfo | undefined> {
  //   const data = await fetch(`${this.url}?id=${id}`);
  //   const locationJson = await data.json();
  //   return locationJson[0] ?? {};
  // }
  async getHousingLocationById(id: number): Promise<HousingLocationInfo | undefined> {
    const data = await fetch(`${this.url}/${id}`);
    if (!data.ok) {
      return undefined;
    }
    return await data.json();
  }
}



// housingLocationList: HousingLocationInfo[] = [
//   {
//     id: 0,
//     name: 'Acme Fresh Start Housing',
//     city: 'Chicago',
//     state: 'IL',
//     photo: `${this.baseUrl}/bernard-hermant-CLKGGwIBTaY-unsplash.jpg`,
//     availableUnits: 4,
//     wifi: true,
//     laundry: true,
//   },
//   {
//     id: 1,
//     name: 'A113 Transitional Housing',
//     city: 'Santa Monica',
//     state: 'CA',
//     photo: `${this.baseUrl}/brandon-griggs-wR11KBaB86U-unsplash.jpg`,
//     availableUnits: 0,
//     wifi: false,
//     laundry: true,
//   },
//   {
//     id: 2,
//     name: 'Warm Beds Housing Support',
//     city: 'Juneau',
//     state: 'AK',
//     photo: `${this.baseUrl}/i-do-nothing-but-love-lAyXdl1-Wmc-unsplash.jpg`,
//     availableUnits: 1,
//     wifi: false,
//     laundry: false,
//   },
// ];

// getAllHousingLocations(): HousingLocationInfo[] {
//   return this.housingLocationList;
// }
//
// getHousingLocationById(id: number): HousingLocationInfo | undefined {
//   return this.housingLocationList.find(
//     (housingLocation) => housingLocation.id === id
//   );
// }
