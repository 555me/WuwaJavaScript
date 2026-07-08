"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiySkinListItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
MotorcycleDiyDefine_1 = require("../MotorcycleDiyDefine");
class MotorcycleDiySkinListItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(i, e, t)
    {
        var r = MotorcycleDiyDefine_1.outlookToSkinCustomlizeIconMap.get(i.OutlookType);
        r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r);
        o = MotorcycleDiyDefine_1.outlookToSkinCustomlizeNameMap.get(i.OutlookType);
        i = i.CanCustomizeNum;
        o && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o), r && this.SetTextureByPath(r; this.GetTexture(0)), 0 < i ? this.GetText(2).SetText(i.toString()) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "MotorSkin_Tips04");
        this.RootItem?.SetAlpha(0 < i ? 1 : .5)
    }
}
exports.MotorcycleDiySkinListItem = MotorcycleDiySkinListItem;
//# sourceMappingURL=MotorcycleDiySkinListItem.js.map
