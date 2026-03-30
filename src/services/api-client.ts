import axios, { AxiosRequestConfig } from "axios";


export interface FetchResponse<T> {
  count: number;
  results: T[];
  next : string | null;
}
const axiosInstance = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "df9644f2ea9e4dcb84a6b8fc36343a7d",
  },
});

class APIClient<T> {
  endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  getAll = (config : AxiosRequestConfig) => {
    return axiosInstance.get<FetchResponse<T>>(this.endpoint, config).then((res) => res.data);
  }

  get = (slug: string) => {
    return axiosInstance.get<T>(this.endpoint + "/" + slug).then((res) => res.data);
  }
}
export default APIClient;