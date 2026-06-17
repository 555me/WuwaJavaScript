"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleGiftSplashView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
RoleDescribeComponent_1 = require("../../../../Gacha/GachaMainView/RoleDescribeComponent");
RoleController_1 = require("../../../../RoleUi/RoleController");
SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager");
SplashScreenController_1 = require("../../../../SplashScreen/SplashScreenController");
RoleGiftData_1 = require("../RoleGiftData");
RoleGiftUtil_1 = require("../RoleGiftUtil");
class RoleGiftSplashView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.qLp = 0;
        this.GLp = void 0;
        this.mWt = void 0;
        this.OLp = !1;
        this.B5e = () =>
        {

            var e;
            i = this.GLp;
            i ? (e = i.GetRoleTrialId()) ? RoleController_1.RoleController.OpenRoleMainView(1, 0, [e]) : RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView OnClickLook", ["reason", "no_role_trial_id"], ["activityId", i.Id], ["roleId";
i.GetRoleId()]) : RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView OnClickLook", ["reason", "no_gift_data"], ["activityId";
this.qLp])
        };
        this.Qho = () =>
        {

            var e = this.qLp;
            e <= 0 || (this.FLp(), SkipTaskManager_1.SkipTaskManager.Run(17, e); this.CloseMe())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.Qho]]
    }
    OnBeforeShow()
    {

        this.FLp()
    }
    FLp()
    {

        this.OLp || (this.OLp = !0, SplashScreenController_1.SplashScreenController.FinishCurTask(9))
    }
    async OnBeforeStartAsync()
    {

        var e = this.OpenParam;
        i = "number" == typeof e ? e : Number(e);
        !Number.isFinite(i) || i <= 0 ? (RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView", ["reason", "bad_open_param"], ["raw", String(e)]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ActivityAdvice"); this.FLp(); this.CloseMe()) : (this.qLp = i, (e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(i)) instanceof RoleGiftData_1.RoleGiftData ? e.CheckIfInShowTime() ? (this.GLp = e; this.mWt = new RoleDescribeComponent_1.RoleDescribeComponent, await this.mWt.CreateByActorAsync(this.GetItem(0).GetOwner()); this.mWt.SetUiActive(!0); this.mWt.SetLookBtnActive(!0); this.mWt.OnClickLookCallback = () =>
        {

            this.B5e()
        }) : (RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView", ["reason", "not_in_show_time"], ["activityId", i]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ActivityAdvice"); this.FLp(); this.CloseMe()) : (RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView", ["reason", "not_role_gift"], ["activityId", i]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ActivityAdvice"); this.FLp(); this.CloseMe()))
    }
    OnStart()
    {

        this.NLp()
    }
    NLp()
    {

        var e = this.GLp;
        e && (0 < (e = e.GetRoleId()) ? this.mWt?.Update(e) : (RoleGiftUtil_1.RoleGiftUtil.Debug("RoleGiftSplashView", ["reason", "invalid_role_id"], ["activityId";
this.qLp]); this.GetItem(0)?.SetUIActive(!1)))
    }
}
exports.RoleGiftSplashView = RoleGiftSplashView;
//# sourceMappingURL=RoleGiftSplashView.js.map
