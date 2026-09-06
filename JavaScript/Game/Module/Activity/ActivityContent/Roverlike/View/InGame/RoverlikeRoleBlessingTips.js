"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleBlessingTips = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class RoverlikeRoleBlessingTips extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this._at = void 0;
        this.tRy = () =>
        {
            this._at = void 0;
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText]]
    }
    OnBeforeShow()
    {
        var e = this.OpenParam;
        e && this.C4e(e)
    }
    OnFinishShow()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig().BlessRoleInfoShowTime ?? 0;
        e <= 0 ? this.CloseMe() : (this.iRy(); this._at = TimerSystem_1.TimerSystem.Delay(this.tRy, e))
    }
    OnBeforeDestroy()
    {
        this.iRy()
    }
    C4e(e)
    {
        var i;
        e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId);
        e && ((i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(e.BlessRoleId)) && (this.SetTextureShowUntilLoaded(i.RoleIcon; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.BlessRoleName)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.TriggerRoleInfo))
    }
    iRy()
    {
        this._at && TimerSystem_1.TimerSystem.Has(this._at) && TimerSystem_1.TimerSystem.Remove(this._at);
        this._at = void 0
    }
}
exports.RoverlikeRoleBlessingTips = RoverlikeRoleBlessingTips;
//# sourceMappingURL=RoverlikeRoleBlessingTips.js.map
