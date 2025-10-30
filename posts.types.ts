type IdentifiableEntity = {
    id: string;
  }
  
type Post = IdentifiableEntity & {
  title: string;
  body: string;
}
  
type NormalizedResult<T extends IdentifiableEntity> = {
  byId: Record<string, T>;
  allIds: string[];
}

export type { IdentifiableEntity, Post, NormalizedResult };
  