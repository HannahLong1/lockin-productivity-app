export interface CanvasCourse {
  id: number;
  name: string;
}

export interface CanvasAssignment {
  id: number;
  name: string;
  due_at: string | null;
  html_url: string;
}

function normalizeDomain(domain: string): string {
  return domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

async function canvasFetch<T>(domain: string, accessToken: string, path: string): Promise<T> {
  const url = `https://${normalizeDomain(domain)}${path}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Canvas API request failed (${res.status}): ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function validateCanvasCredentials(domain: string, accessToken: string): Promise<void> {
  await canvasFetch(domain, accessToken, "/api/v1/users/self");
}

export async function fetchActiveCourses(domain: string, accessToken: string): Promise<CanvasCourse[]> {
  return canvasFetch<CanvasCourse[]>(
    domain,
    accessToken,
    "/api/v1/courses?enrollment_state=active&per_page=100"
  );
}

export async function fetchAssignmentsForCourse(
  domain: string,
  accessToken: string,
  courseId: number
): Promise<CanvasAssignment[]> {
  return canvasFetch<CanvasAssignment[]>(
    domain,
    accessToken,
    `/api/v1/courses/${courseId}/assignments?per_page=100`
  );
}
