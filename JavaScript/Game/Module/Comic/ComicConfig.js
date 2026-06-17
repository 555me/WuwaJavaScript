"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ComicConfig = void 0;
const ComicDisplayConfigById_1 = require("../../../Core/Define/ConfigQuery/ComicDisplayConfigById");
ComicPrefabConfigById_1 = require("../../../Core/Define/ConfigQuery/ComicPrefabConfigById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class ComicConfig extends ConfigBase_1.ConfigBase
{

    GetComicDisplayConfig(e)
    {

        return ComicDisplayConfigById_1.configComicDisplayConfigById.GetConfig(e)
    }
    GetComicPrefabConfig(e)
    {

        return ComicPrefabConfigById_1.configComicPrefabConfigById.GetConfig(e)
    }
}
exports.ComicConfig = ComicConfig;
//# sourceMappingURL=ComicConfig.js.map
