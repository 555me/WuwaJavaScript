"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AudioConfig = void 0;
const AudioById_1 = require("../../../../Core/Define/ConfigQuery/AudioById");
MapAudioById_1 = require("../../../../Core/Define/ConfigQuery/MapAudioById");
RoleInfoAudioAll_1 = require("../../../../Core/Define/ConfigQuery/RoleInfoAudioAll");
RoleInfoAudioByRoleId_1 = require("../../../../Core/Define/ConfigQuery/RoleInfoAudioByRoleId");
RoleSkinAudioById_1 = require("../../../../Core/Define/ConfigQuery/RoleSkinAudioById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class AudioConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.Zrp = void 0
    }
    GetAudioPath(o)
    {
        return AudioById_1.configAudioById.GetConfig(o)
    }
    GetMapConfig(o)
    {
        return MapAudioById_1.configMapAudioById.GetConfig(o)
    }
    GetRoleConfig(o)
    {
        return RoleSkinAudioById_1.configRoleSkinAudioById.GetConfig(o)
    }
    GetRoleInfoConfig(o)
    {
        if (!this.Zrp)
        {
            this.Zrp = [];
            var e = RoleInfoAudioAll_1.configRoleInfoAudioAll.GetConfigList();
            if (e)
                for (const i of e) this.Zrp.push(i.RoleId)
        }
        if (this.Zrp.includes(o)) return RoleInfoAudioByRoleId_1.configRoleInfoAudioByRoleId.GetConfig(o)
    }
}
exports.AudioConfig = AudioConfig;
//# sourceMappingURL=AudioConfig.js.map
