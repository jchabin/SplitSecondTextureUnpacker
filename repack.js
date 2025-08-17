const fs = require("fs");
const path = require("path");
const util = require("./util");

const splitSecondDirectory = process.argv[2];

if(fs.existsSync(splitSecondDirectory)) {
  if(fs.existsSync(path.join(splitSecondDirectory + "/data/resident/vehicles"))) {
    fs.readdirSync(path.join(splitSecondDirectory + "/data/resident/vehicles/bodies")).forEach(file => {
      const texturePath = path.join(splitSecondDirectory + "/data/resident/vehicles/bodies", file, file);

      [util.bodypaint, util.damagemap, util.whls, util.root].forEach(fPath => {
        const zones = [];
        let i = 0;
        while(fs.existsSync(fPath(texturePath, 0, 1, i))) {
          zones.push(fs.readFileSync(fPath(texturePath, 0, 1, i++)));
        }

        if(fs.existsSync(fPath(texturePath, 1))) {
          const backupData = fs.readFileSync(fPath(texturePath, 1));
          fs.writeFileSync(fPath(texturePath), util.combineZones(zones, backupData));
        }
      });
    });
  } else {
    console.log(`Directory ${splitSecondDirectory} is missing /data/resident/vehicles folders, is this the correct path?`);
  }

  if(fs.existsSync(path.join(splitSecondDirectory + "/data/resident/vehicles/frontend"))) {
    fs.readdirSync(path.join(splitSecondDirectory + "/data/resident/vehicles/frontend/bodies")).forEach(file => {
      const texturePath = path.join(splitSecondDirectory + "/data/resident/vehicles/frontend/bodies", file, file);

      [util.streamtex, util.root].forEach(fPath => {
        const zones = [];
        let i = 0;
        while(fs.existsSync(fPath(texturePath, 0, 1, i))) {
          zones.push(fs.readFileSync(fPath(texturePath, 0, 1, i++)));
        }

        if(fs.existsSync(fPath(texturePath, 1))) {
          const backupData = fs.readFileSync(fPath(texturePath, 1));
          fs.writeFileSync(fPath(texturePath), util.combineZones(zones, backupData));
        }
      });
    });
  } else {
    console.log(`Directory ${splitSecondDirectory} is missing /data/resident/vehicles/frontend folders, is this the correct path?`);
  }
} else {
  console.log(`Could not find directory ${splitSecondDirectory}, is this the correct path?`);
}
