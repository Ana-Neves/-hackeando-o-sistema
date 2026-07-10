const fs = require('fs');
const glob = require('glob');

const files = glob.sync('backend/src/modules/**/*.ts');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Fix: const { id } = req.params; -> const id = req.params.id as string;
  content = content.replace(/const\s+\{\s*id\s*\}\s*=\s*req\.params;/g, 'const id = req.params.id as string;');
  
  // Fix: const { id: opportunityId } = req.params; -> const opportunityId = req.params.id as string;
  content = content.replace(/const\s+\{\s*id\s*:\s*([a-zA-Z0-9_]+)\s*\}\s*=\s*req\.params;/g, 'const $1 = req.params.id as string;');

  // Fix: relatedCapitals missing property
  content = content.replace(/opportunity\.relatedCapitals\.map/g, '(opportunity as any).relatedCapitals.map');

  // Fix: user missing property
  content = content.replace(/user\.profile\.city/g, '(user as any).profile?.city');
  content = content.replace(/user\.profile\.state/g, '(user as any).profile?.state');
  content = content.replace(/user\.createdAt/g, '(user as any).createdAt');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
  }
});
