export type ProvinceType = {
  provinceId: string;
  name: string;
};

export type ProvinceResponseType = {
  message: string;
  data: ProvinceType[];
};

export type CityType = {
  cityId: string;
  name: string;
};

export type CityResponseType = {
  message: string;
  data: CityType[];
};

export type PackageType = {
  id: string;
  name: string;
};
