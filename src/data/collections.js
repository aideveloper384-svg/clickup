const slugify = value => value.toLowerCase().replace(/clickup|™|²/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const templates = [
  ['Agile Scrum Management Template by ClickUp™', 'Engineering', 'Plan sprints and organize agile delivery with a ready-made starting point.'],
  ['Executive Meeting Template', 'PMO', 'Structure executive meeting preparation, notes, and follow-up.'],
  ['Integrated Campaigns', 'Marketing', 'Bring campaign planning and execution into one template.'],
  ['Agency Management', 'Agencies', 'Organize client work and agency operations in one place.']
].map(([title, category, description]) => ({ title, category, description, slug: slugify(title) }));

const integrations = ['Slack', 'GitHub', 'Zapier', 'GitLab', 'HubSpot', 'Google Drive', 'OneDrive', 'Dropbox', 'Outlook', 'Google Calendar', 'Figma', 'Zoom', 'Microsoft Teams', 'Intercom', 'Loom', 'YouTube'].map(title => ({
  title, slug: slugify(title), category: ['GitHub', 'GitLab'].includes(title) ? 'Development' : ['Google Drive', 'OneDrive', 'Dropbox'].includes(title) ? 'Storage' : ['Slack', 'Outlook', 'Zoom', 'Microsoft Teams', 'Intercom'].includes(title) ? 'Communication' : 'Productivity',
  description: `Connect ${title} with your ClickUp workflows.`
}));

const articles = [
  ['Brain²: The Coming Wave', 'Announcements'],
  ['20 Automation Examples in ClickUp Worth Stealing', 'Using ClickUp'],
  ['The ROI of Consolidating 20+ Apps into One Platform', 'Using ClickUp'],
  ['AI Team Morale Monitoring: A Guide for Leaders', 'People Management'],
  ['How ClickUp’s Marketing Team Uses ClickUp', 'Using ClickUp'],
  ['Why Most Companies Get AI Maturity Wrong', 'AI & Automation'],
  ['Why Smart Teams Make Worse Decisions As They Scale', 'AI & Automation'],
  ['From Chaos to Clarity: A Project Manager’s Guide to AI-Powered Execution', 'Project Management'],
  ['Project Management vs Task Management: What’s the Difference?', 'Project Management'],
  ['How AI Super Agents Improve Project Management Execution', 'AI & Automation'],
  ['Spreadsheet Project Management: How to Run Projects in a Spreadsheet', 'Project Management'],
  ['How Context Switching Kills Productivity', 'Productivity']
].map(([title, category]) => ({ title, category, slug: slugify(title), description: `${category} guidance from the ClickUp Blog.` }));

const customers = [
  ['Cartoon Network', 'Media', 'Doubles output in 50% less time with ClickUp.', 'cartoon-network'],
  ['Miami University', 'Education', 'ClickUp helps provide a blueprint for success.', 'miami-university'],
  ['Lids', 'Retail', 'Teams collaborate more efficiently and stay on top of their work.', 'lids'],
  ['Finastra', 'Technology', 'A customer story featured in the ClickUp customer library.', 'finastra']
].map(([title, category, description, slug]) => ({ title, category, description, slug }));

const videos = ['ClickUp’s Hierarchy', 'Home, Inbox, Notifications', 'Tasks and Views', 'Advanced Onboarding', 'A message from our CEO', 'Beginner Onboarding', 'Chat View', 'Board View', 'Form View', 'Calendar View', 'Timeline View', 'Doc View'].map(title => ({ title, slug: slugify(title), category: title.includes('Onboarding') || title.includes('CEO') ? 'Getting Started' : 'Features', description: `Watch the ${title} lesson in ClickUp's video library.` }));

const webinars = ['Beyond Tasks: 5 ClickUp Features for a More Connected Workspace', 'Manage Your Projects Like a Pro', 'From First Conversation to Delivery: Managing Client Relationships in ClickUp', 'August Super Agents Live Workshop', '5 ClickUp Features Replacing Your Entire Tech Stack', 'Community Webinar: From Power User to Product Builder with Christopher Day', 'June ClickUp Labs Webinar – Brain² Launch'].map(title => ({ title, slug: slugify(title), category: title.includes('Workshop') || title.includes('Launch') ? 'Replays' : 'Live sessions', description: 'A practical ClickUp session with real workflows and expert guidance.' }));

const guides = ['Project Execution in the Age of AI', 'Campaign Execution in the Age of AI', 'Content Production in the Age of AI', 'The PMO’s Guide to Building Operational Excellence', 'Strategic Initiative Execution in the Age of AI', 'The AI-Powered Small Business Playbook for 2026', 'The Hidden Costs of Work Sprawl', 'The Buyer’s Guide to Work Management Platforms', 'Solving AI Sprawl: How Contextual AI Transforms Workplace Productivity', 'Forrester Study: The Total Economic Impact™ of ClickUp'].map(title => ({ title, slug: slugify(title), category: title.includes('Survey') || title.includes('Forrester') || title.includes('State of') ? 'Research' : title.includes('Guide') || title.includes('Buyer') ? 'Guides' : 'Playbooks', description: 'Actionable guidance and productivity insights from ClickUp.' }));

const partners = ['Sharpflow Consulting', 'ZenPilot', 'L5.ai', '360VIER GmbH', 'Aurevo Solutions', 'Dtech Systems', 'EKFORCE LLC', 'Right Decisions'].map(title => ({ title, slug: slugify(title), category: 'Solution Partner', description: `View ${title} in the verified ClickUp partner directory.` }));

module.exports = { templates, integrations, articles, customers, videos, webinars, guides, partners, slugify };
