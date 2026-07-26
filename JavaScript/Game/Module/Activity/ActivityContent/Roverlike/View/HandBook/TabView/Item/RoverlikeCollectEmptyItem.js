"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeCollectEmptyItemTemplateData = exports.RoverlikeCollectEmptyItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../../../Core/Utils/StringUtils");
SyncGridProxyAbstract_1 = require("../../../../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../../../../Util/LguiUtil");
ROVERLIKE_COLLECT_EMPTY_TEMPLATE_INDEX = 2;
class RoverlikeCollectEmptyItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText]]
    }
    Refresh(e)
    {
        var t = this.GetText(1);
        t && !StringUtils_1.StringUtils.IsEmpty(e.Txt) && LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Txt)
    }
}
exports.RoverlikeCollectEmptyItem = RoverlikeCollectEmptyItem;
class RoverlikeCollectEmptyItemTemplateData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return ROVERLIKE_COLLECT_EMPTY_TEMPLATE_INDEX
    }
    CreateProxy()
    {
        return new RoverlikeCollectEmptyItem
    }
}
exports.RoverlikeCollectEmptyItemTemplateData = RoverlikeCollectEmptyItemTemplateData;
//# sourceMappingURL=RoverlikeCollectEmptyItem.js.map
