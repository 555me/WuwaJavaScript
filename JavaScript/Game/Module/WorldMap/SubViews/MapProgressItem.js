"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapProgressItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
class MapProgressItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIText], [6, UE.UISprite]]
    }
    Refresh(i, t, r)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.TitleTextId);
        var e = i.Completed ? "T_MapDifficultyTick" : "T_MapDifficultyEmpty";
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.GetTexture(1));
        this.GetItem(2).SetUIActive(!0);
        this.GetText(3).SetText(i.CountText), i.IconPath && this.SetSpriteByPath(i.IconPath; this.GetSprite(6), !1)
    }
}
exports.MapProgressItem = MapProgressItem;
//# sourceMappingURL=MapProgressItem.js.map
