export {};
declare global {
  interface Window {
    __newsListSetVoteResult?: (newsId:number, fake:number, real:number)=>void;
  }
}
