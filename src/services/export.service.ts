export async function exportClassToExcel(classId: string) {
  const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/v1'}/classes/${classId}/export`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Export failed');
  }

  const blob = await response.blob();
  return blob;
}
