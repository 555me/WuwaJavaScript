"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleUnlockView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class RoverlikeRoleUnlockView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.nAl = void 0;
        this.lPe = () =>
        {
            this.CloseMe()
        }
    }
    get pDe()
    {
        return this.OpenParam
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText]];
        this.BtnBindInfo = [[0;
this.lPe]]
    }
    OnStart()
    {
        this.nAl = this.pDe?.OnClosed;
        this.Mky(this.pDe?.BlessRoleId ?? 0)
    }
    OnBeforeDestroy()
    {
        var e = this.nAl;
        this.nAl = void 0, e?.()
    }
    Mky(e)
    {
        e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfig(e);
        e && (this.SetTextureShowUntilLoaded(e.UnlockStand; this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.BlessRoleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e.SkillDesc))
    }
}
exports.RoverlikeRoleUnlockView = RoverlikeRoleUnlockView;
//# sourceMappingURL=RoverlikeRoleUnlockView.js.map
