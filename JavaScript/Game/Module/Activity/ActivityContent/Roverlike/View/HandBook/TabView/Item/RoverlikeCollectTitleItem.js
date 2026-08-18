"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeCollectTitleTemplateData = exports.RoverlikeCollectTitleItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../../../Core/Utils/StringUtils");
SyncGridProxyAbstract_1 = require("../../../../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../../../../Util/LguiUtil");
ROVERLIKE_COLLECT_TITLE_TEMPLATE_INDEX = 0;
class RoverlikeCollectTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(e)
    {
        StringUtils_1.StringUtils.IsEmpty(e.TitleKey) || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TitleKey)
    }
}
exports.RoverlikeCollectTitleItem = RoverlikeCollectTitleItem;
class RoverlikeCollectTitleTemplateData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return ROVERLIKE_COLLECT_TITLE_TEMPLATE_INDEX
    }
    CreateProxy()
    {
        return new RoverlikeCollectTitleItem
    }
}
exports.RoverlikeCollectTitleTemplateData = RoverlikeCollectTitleTemplateData;
//# sourceMappingURL=RoverlikeCollectTitleItem.js.map
