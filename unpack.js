const fs = require("fs");
const path = require("path");
const util = require("./util");

const splitSecondDirectory = process.argv[2];

if(fs.existsSync(splitSecondDirectory)) {
  if(fs.existsSync(path.join(splitSecondDirectory + "/data/resident/vehicles"))) {
    fs.readdirSync(path.join(splitSecondDirectory + "/data/resident/vehicles/bodies")).forEach(file => {
      const texturePath = path.join(splitSecondDirectory + "/data/resident/vehicles/bodies", file, file);

      [util.bodypaint, util.damagemap, util.whls, util.root].forEach(fPath => {
        if(fs.existsSync(fPath(texturePath))) {
          const data = fs.readFileSync(fPath(texturePath));

          if(!fs.existsSync(fPath(texturePath, 1))) {
            fs.writeFileSync(fPath(texturePath, 1), data);
          }

          util.getAllZones(data).forEach((zone, i) => {
            fs.writeFileSync(fPath(texturePath, 0, 1, i), zone);
          });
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
        if(fs.existsSync(fPath(texturePath))) {
          const data = fs.readFileSync(fPath(texturePath));

          if(!fs.existsSync(fPath(texturePath, 1))) {
            fs.writeFileSync(fPath(texturePath, 1), data);
          }

          util.getAllZones(data).forEach((zone, i) => {
            fs.writeFileSync(fPath(texturePath, 0, 1, i), zone);
          });
        }
      });
    });
  } else {
    console.log(`Directory ${splitSecondDirectory} is missing /data/resident/vehicles/frontend folders, is this the correct path?`);
  }
} else {
  console.log(`Could not find directory ${splitSecondDirectory}, is this the correct path?`);
}
