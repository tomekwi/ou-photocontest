export type Photo = {
  id: string;
  user: string;
  uri: string;
  locationLabel: string;
  lat?: number;
  lon?: number;
  votes: number;
  comments: string[];
  createdAt: string;
};
