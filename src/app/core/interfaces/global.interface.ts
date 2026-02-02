export interface Sport {
  id: number;
  name: string;
}

export interface Spot {
  id: number;
  name: string;
  location: string;
  description: string;
  sport: Sport;
}

export interface Event {
  id: number;
  started_at: number;
  expired_at: number;
  name: string;
  current_user: number;
  max_user: number;
  spot: Spot;
}

export interface Player {
  id: number;
  name: string;
  age?: number;
  avatar?: string;
}
