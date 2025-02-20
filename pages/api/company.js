import Cors from 'cors';

// Initialize the CORS middleware
const cors = Cors({
  origin: '*', // Allow all origins (or specify your frontend URL)
  methods: ['GET', 'POST'], // Allowed methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allowed headers
});

// Helper function to run middleware in Next.js API routes
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  await runMiddleware(req, res, cors); // Apply CORS middleware

  // Simulating the Bearer Token validation
  const token = req.headers.authorization?.split(' ')[1];

  if (token !== process.env.BEARER_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const companyData = {
    company: "Wellevate Inc",
    founded: 2022,
    headquarters: {
      city: "Quezon city",
      region: "Metro Manila",
      country: "Philippines"
    },
    departments: [
      {
        name: "Engineering",
        manager: "John Paul Costales",
        employees: 50,
        projects: [
          {
            name: "Project Alpha",
            status: "completed",
            budget: 500000
          },
          {
            name: "Project Beta",
            status: "in progress",
            budget: 750000
          }
        ]
      },
      {
        name: "Marketing",
        manager: "Bienvinido Espiritu",
        employees: 20,
        projects: [
          {
            name: "Campaign Boost",
            status: "in progress",
            budget: 300000
          }
        ]
      }
    ],
    technologies: ["JavaScript", "VB.NET", "Node.js", "React", "MySQL"],
    isPublic: false
  };

  res.status(200).json(companyData);
}
