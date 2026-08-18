"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideTitleTemplateData = exports.RoverlikeOutsideTitleItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../../../Core/Utils/StringUtils");
SyncGridProxyAbstract_1 = require("../../../../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../../../../Util/LguiUtil");
RoverlikeOutsideDefine_1 = require("../RoverlikeOutsideDefine");
class RoverlikeOutsideTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UIText]]
    }
    Refresh(e)
    {
        var t = !StringUtils_1.StringUtils.IsEmpty(e.IconPath);
        i = !StringUtils_1.StringUtils.IsEmpty(e.TitleKey);
        r = this.GetText(2);
        i = (r && (r.SetUIActive(i), i) && LguiUtil_1.LguiUtil.SetLocalTextNew(r, e.TitleKey); this.GetTexture(1));
        i && (i.SetUIActive(t), t) && this.SetTextureByPath(e.IconPath, i)
    }
}
exports.RoverlikeOutsideTitleItem = RoverlikeOutsideTitleItem;
class RoverlikeOutsideTitleTemplateData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_TEMPLATE_TITLE
    }
    CreateProxy()
    {
        return new RoverlikeOutsideTitleItem
    }
}
exports.RoverlikeOutsideTitleTemplateData = RoverlikeOutsideTitleTemplateData;
//# sourceMappingURL=RoverlikeOutsideTitleItem.js.map
