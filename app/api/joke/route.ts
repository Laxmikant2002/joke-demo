export async function GET() {
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    
    return Response.json(data);
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch joke' },
      { status: 500 }
    );
  }
}