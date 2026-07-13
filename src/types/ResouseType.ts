const ResourceType = {
  UNDTERMINED: "UNDTERMINED",
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
  COMPLETED: "COMPLETED",
}

export type ResourceTypeUnion = typeof ResourceType[keyof typeof ResourceType];

export default ResourceType;