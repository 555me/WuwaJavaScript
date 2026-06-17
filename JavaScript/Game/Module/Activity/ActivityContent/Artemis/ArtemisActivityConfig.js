"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ArtemisActivityConfig = void 0;
const ArtemisByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/ArtemisByActivityId");
ArtemisByDay_1 = require("../../../../../Core/Define/ConfigQuery/ArtemisByDay");
ArtemisChatById_1 = require("../../../../../Core/Define/ConfigQuery/ArtemisChatById");
ArtemisQteById_1 = require("../../../../../Core/Define/ConfigQuery/ArtemisQteById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class ArtemisActivityConfig extends ConfigBase_1.ConfigBase
{

    GetArtemisByActivityIdAndDay(e, t)
    {

        return ArtemisByDay_1.configArtemisByDay.GetConfig(e, t)
    }
    GetArtemisGroupByActivityId(e)
    {

        return ArtemisByActivityId_1.configArtemisByActivityId.GetConfigList(e)
    }
    GetArtemisChatConfigById(e)
    {

        return ArtemisChatById_1.configArtemisChatById.GetConfig(e)
    }
    GetArtemisQteConfigById(e)
    {

        return ArtemisQteById_1.configArtemisQteById.GetConfig(e)
    }
}
exports.ArtemisActivityConfig = ArtemisActivityConfig;
//# sourceMappingURL=ArtemisActivityConfig.js.map
