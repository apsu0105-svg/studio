
export type Participant = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Message = {
  id: string;
  text: string;
  timestamp: string;
  participant: Participant;
  reactions?: { [emoji: string]: number };
};

export type Resource = {
  id: string;
  title: string;
  url: string;
  addedBy: string;
};
