const bodypaint = (file, backup, dds, zone) => `${file}_bodypaint${zone ? "_" + zone : ""}${backup ? "_backup" : ""}.${dds ? "dds" : "textures"}`;
const damagemap = (file, backup, dds, zone) => `${file}_damagemap${zone ? "_" + zone : ""}${backup ? "_backup" : ""}.${dds ? "dds" : "textures"}`;
const whls = (file, backup, dds, zone) => `${file}_whls${zone ? "_" + zone : ""}${backup ? "_backup" : ""}.${dds ? "dds" : "textures"}`;

const root = (file, backup, dds, zone) => `${file}${zone ? "_" + zone : ""}${backup ? "_backup" : ""}.${dds ? "dds" : "textures"}`;
const streamtex = (file, backup, dds, zone) => `${file}${dds ? "_stream" : ""}${zone ? "_" + zone : ""}${backup ? "_backup" : ""}.${dds ? "dds" : "streamtex"}`;

function getAllZones(data) {
  const zones = [];
  let start = data.indexOf("DDS |");
  while(start != -1) {
    let end = data.indexOf("DDS |", start + 5);
    if(end == -1)
      end = data.indexOf("MN2C");
    if(end == -1){
      if(zones.length == 0)
        end = data.length;
      else
        break;
    }
    zones.push(data.slice(start, end));
    start = data.indexOf("DDS |", start + 5);
  }
  return zones;
}

function combineZones(zones, backupData) {
  const backupZones = [];
  let start = backupData.indexOf("DDS |");
  while(start != -1) {
    let end = backupData.indexOf("DDS |", start + 5);
    if(end == -1)
      end = backupData.indexOf("MN2C");
    if(end == -1){
      if(backupZones.length == 0)
        end = backupData.length;
      else
        break;
    }
    backupZones.push({start: start, end: end});
    start = backupData.indexOf("DDS |", start + 5);
  }

  const out = new Uint8Array(backupData.length);
  backupData.copy(out, 0, 0);

  zones.forEach((zone, i) => {
    zone.copy(out, backupZones[i].start, 0, backupZones[i].end - backupZones[i].start);
  });

  return out;
}

module.exports = {bodypaint, damagemap, whls, root, streamtex, getAllZones, combineZones};
