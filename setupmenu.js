const fs = require("fs");
const path = require("path");
const util = require("./util");

const splitSecondDirectory = process.argv[2];

if(fs.existsSync(splitSecondDirectory)) {
  if(fs.existsSync(path.join(splitSecondDirectory + "/data/resident/vehicles"))) {
    if(fs.existsSync(path.join(splitSecondDirectory + "/data/resident/vehicles/frontend"))) {
      fs.readdirSync(path.join(splitSecondDirectory + "/data/resident/vehicles/bodies")).forEach(file => {
        const texturePath = path.join(splitSecondDirectory + "/data/resident/vehicles/bodies", file, file);
        const frontendPath = path.join(splitSecondDirectory + "/data/resident/vehicles/frontend/bodies", file, file);

        const zones = [];
        [util.bodypaint, util.whls].forEach(fPath => {
          let i = 0;
          while(fs.existsSync(fPath(texturePath, 0, 1, i))) {
            zones.push(fs.readFileSync(fPath(texturePath, 0, 1, i++)));
          }
        });

        if(fs.existsSync(util.streamtex(frontendPath, 1))) {
          const backupData = fs.readFileSync(util.streamtex(frontendPath, 1));
          fs.writeFileSync(util.streamtex(frontendPath), util.combineZones(zones, backupData));
        }
      });
    } else {
      console.log(`Directory ${splitSecondDirectory} is missing /data/resident/vehicles/frontend folders, is this the correct path?`);
    }
  } else {
    console.log(`Directory ${splitSecondDirectory} is missing /data/resident/vehicles folders, is this the correct path?`);
  }
} else {
  console.log(`Could not find directory ${splitSecondDirectory}, is this the correct path?`);
}
