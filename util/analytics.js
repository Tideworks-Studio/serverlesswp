exports.name = 'Vercel Web Analytics';

exports.postRequest = async function(event, response) {
  // Only inject analytics if we have a valid HTML response
  if (!response || !response.body) {
    return;
  }

  const contentType = response.headers?.['content-type'] || response.headers?.['Content-Type'] || '';
  if (!contentType.includes('text/html')) {
    return;
  }

  // Inject Vercel Web Analytics script before closing body tag
  // Using the vanilla HTML implementation as this is a serverless WordPress setup
  const analyticsScript = `
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>`;

  if (response.body.includes('</body>')) {
    response.body = response.body.replace('</body>', analyticsScript + '\n</body>');
  } else if (response.body.includes('</html>')) {
    // Fallback: inject before closing html tag if no body tag exists
    response.body = response.body.replace('</html>', analyticsScript + '\n</html>');
  }
}
