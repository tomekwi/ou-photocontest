export type Photo = {
  id: string;
  user: string;
  uri: string; // data URI (image/*;base64,...)
  locationLabel: string;
  lat?: number;
  lon?: number;
  votes: number;
  comments: string[];
  createdAt: string;
};
