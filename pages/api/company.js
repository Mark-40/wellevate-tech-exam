export default function handler(req, res) {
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
  