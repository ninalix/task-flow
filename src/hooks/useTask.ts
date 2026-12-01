import { useCallback, useEffect, useState } from "react";
import type { Task } from "../types";
import { taskRepository } from "../api";

function useTask(id: string | undefined) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const fetchTask = useCallback(async (signal?: AbortSignal) => {
    if(!id) {
      setLoading(false);
      setError("");
      setNotFound(false);
      setTask(null);

      return;
    }

    setLoading(true);
    setError("");
    setNotFound(false);
    setTask(null);

    try {
      const data = await taskRepository.getTask(id, signal);

      if (signal?.aborted) return;

      if(data === null) {
        setNotFound(true);
        return;
      }

      setTask(data);
    } catch(error) {
      if(signal?.aborted) {
        return;
      }

      if(error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      if(!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();

    // Initial fetch intentionally updates request state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTask(controller.signal);

    return () => {
      controller.abort();
    }
  }, [fetchTask]);

  return {task, error, loading, notFound, fetchTask};
}

export default useTask