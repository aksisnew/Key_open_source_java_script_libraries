let data = null;

function generate(){
  const now = new Date();
  data = {
    uuid: crypto.randomUUID(),
    timestamp: now.toISOString(),
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    offsetMinutes: now.getTimezoneOffset(),
    userAgent: navigator.userAgent
  };

  document.getElementById("out").textContent = JSON.stringify(data, null, 2);
}

function downloadFile(type){
  if(!data) return;

  let content = "";
  let filename = "meta";

  if(type === "json"){
    content = JSON.stringify(data, null, 2);
    filename += ".json";
  }

  if(type === "txt"){
    content =
`UUID: ${data.uuid}
Timestamp: ${data.timestamp}
Date: ${data.date}
Time: ${data.time}
Timezone: ${data.timezone}
Offset: ${data.offsetMinutes}
UserAgent: ${data.userAgent}`;
    filename += ".txt";
  }

  if(type === "xml"){
    content =
`<data>
  <uuid>${data.uuid}</uuid>
  <timestamp>${data.timestamp}</timestamp>
  <date>${data.date}</date>
  <time>${data.time}</time>
  <timezone>${data.timezone}</timezone>
  <offset>${data.offsetMinutes}</offset>
  <userAgent>${data.userAgent}</userAgent>
</data>`;
    filename += ".xml";
  }

  const blob = new Blob([content], {type:"text/plain"});
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}