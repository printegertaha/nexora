"use client";

import {
  ArchLayersLab,
  ProcessLifecycleLab,
  ProcessModelsLab,
} from "@/components/os/labs/ArchAndProcessLabs";
import {
  MultiCoreLab,
  ThreadInspectorLab,
  TimeSharingLab,
} from "@/components/os/labs/CpuAndThreadLabs";
import {
  MemoryPagingLab,
  StorageIOLab,
  SyncDeadlockLab,
  SyscallTracerLab,
} from "@/components/os/labs/MemoryIoSyncLabs";

export function LessonInteractiveLab({ type }) {
  switch (type) {
    case "arch-layers":
      return <ArchLayersLab />;
    case "process-lifecycle":
      return <ProcessLifecycleLab />;
    case "process-models":
      return <ProcessModelsLab />;
    case "thread-inspector":
      return <ThreadInspectorLab />;
    case "time-sharing":
      return <TimeSharingLab />;
    case "multicore":
      return <MultiCoreLab />;
    case "memory-paging":
      return <MemoryPagingLab />;
    case "storage-io":
      return <StorageIOLab />;
    case "syscall-tracer":
      return <SyscallTracerLab />;
    case "sync-deadlock":
      return <SyncDeadlockLab />;
    default:
      return <ArchLayersLab />;
  }
}
