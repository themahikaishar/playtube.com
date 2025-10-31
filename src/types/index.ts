export interface IVideo {
  id: string;
  name: string;
  thumbnail: string,
  userId: string,
  userImg: string,
}

export interface IComment {
  id: string,
  text: string,
  userId: string,
}