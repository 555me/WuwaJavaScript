"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MusicBeatTypeConfig = void 0;
const MusicBeatTypeByBeatType_1 = require("../../../../Core/Define/ConfigQuery/MusicBeatTypeByBeatType");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class MusicBeatTypeConfig extends ConfigBase_1.ConfigBase
{

    GetMusicBeatTypeConfig(e)
    {

        return MusicBeatTypeByBeatType_1.configMusicBeatTypeByBeatType.GetConfig(e)
    }
}
exports.MusicBeatTypeConfig = MusicBeatTypeConfig;
//# sourceMappingURL=MusicBeatTypeConfig.js.map
