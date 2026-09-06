"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationTagItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlOccupationTagItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UISprite]]
    }
    Refresh(e, r, t)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTagConfigById(e);
        this.SetTextureByPath(e.Icon; this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name)
    }
}
exports.DangoBrawlOccupationTagItem = DangoBrawlOccupationTagItem;
//# sourceMappingURL=DangoBrawlOccupationTagItem.js.map
