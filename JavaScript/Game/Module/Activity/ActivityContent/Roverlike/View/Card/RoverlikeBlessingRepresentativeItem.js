"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingRepresentativeItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class RoverlikeBlessingRepresentativeItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(e)
    {
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(e);
        e && this.SetTextureShowUntilLoaded(e.IconPath; this.GetTexture(0))
    }
}
exports.RoverlikeBlessingRepresentativeItem = RoverlikeBlessingRepresentativeItem;
//# sourceMappingURL=RoverlikeBlessingRepresentativeItem.js.map
