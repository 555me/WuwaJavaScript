"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MusicSubtitleConfig = void 0;
const MusicSubTitleBySubtitleGroupTag_1 = require("../../../Core/Define/ConfigQuery/MusicSubTitleBySubtitleGroupTag");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class MusicSubtitleConfig extends ConfigBase_1.ConfigBase
{

    OnInit()
    {

        return !0
    }
    OnClear()
    {

        return !0
    }
    GetMusicSubtitle(e)
    {

        return MusicSubTitleBySubtitleGroupTag_1.configMusicSubTitleBySubtitleGroupTag.GetConfigList(e)
    }
}
exports.MusicSubtitleConfig = MusicSubtitleConfig;
//# sourceMappingURL=MusicSubtitleConfig.js.map
