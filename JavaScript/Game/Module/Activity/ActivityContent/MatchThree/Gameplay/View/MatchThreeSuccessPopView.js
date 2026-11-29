"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSuccessPopView = exports.MatchThreeSuccessPopParams = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiPopViewData_1 = require("../../../../../../Ui/Define/UiPopViewData");
CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class MatchThreeSuccessPopParams extends UiPopViewData_1.UiPopViewData
{
    constructor()
    {
        super(...arguments);
        this.IsEndless = !1;
        this.Score = 0;
        this.IsNewRecord = !1;
        this.Rewards = void 0;
        this.OnExit = void 0;
        this.OnPrepareRetry = void 0;
        this.OnRetryAfterClose = void 0
    }
}
exports.MatchThreeSuccessPopParams = MatchThreeSuccessPopParams;
class MatchThreeSuccessPopView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.H3e = void 0;
        this.sqM = void 0;
        this.NxM = !1;
        this.h8f = () =>
        {
            this.NxM || (this.NxM = !0; this.VxM = this.HxM?.OnExit; this.CloseMe(this.jxM))
        };
        this.jxM = t =>
        {
            t ? (t = this.VxM; this.VxM = void 0, t?.()) : this.NxM = !1
        };
        this.ygM = () =>
        {
            !this.NxM && this.HxM?.OnPrepareRetry && (this.NxM = !0; this.$xM())
        };
        this.WxM = t =>
        {
            t ? (t = this.sqM; this.sqM = void 0, t?.()) : (this.sqM = void 0; this.NxM = !1)
        };
        this.rOe = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.h8f], [5;
this.ygM]]
    }
    async OnBeforeStartAsync()
    {
        this.HxM = this.OpenParam;
        var t, i;
        s = this.HxM?.Rewards;
        s?.length && (t = this.GetHorizontalLayout(7); i = this.GetItem(8)?.GetOwner(), t && i ? (this.H3e = new GenericLayout_1.GenericLayout(t; this.rOe, i), await this.H3e.RefreshByDataAsync(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[OnBeforeStartAsync] 创建通关奖励格失败：奖励布局或模板为空", ["RewardCount", s.length]))
    }
    OnStart()
    {
        var t = this.HxM?.IsEndless ?? !1;
        this.GetItem(0)?.SetUIActive(!t);
        this.GetItem(1)?.SetUIActive(t);
        this.GetButton(4)?.RootUIComp.SetUIActive(!0);
        this.GetButton(5)?.RootUIComp.SetUIActive(t);
        this.GetText(3)?.SetUIActive(t && (this.HxM?.IsNewRecord ?? !1));
        this.GetItem(6)?.SetUIActive(0 < (this.H3e?.GetDisplayGridNum() ?? 0)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "MatchThreeFinalScore"; this.HxM?.Score ?? 0)
    }
    async $xM()
    {
        let t = !1;
        try
        {
            t = await this.HxM?.OnPrepareRetry?.() ?? !1
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[RetryAsync] 无尽关重新挑战异常", ["Error", String(t)])
        }
        this.IsDestroyOrDestroying || (t ? (this.sqM = this.HxM?.OnRetryAfterClose; this.CloseMe(this.WxM)) : this.NxM = !1)
    }
    OnBeforeDestroy()
    {
        this.H3e = void 0;
        this.HxM = void 0
    }
}
exports.MatchThreeSuccessPopView = MatchThreeSuccessPopView;
//# sourceMappingURL=MatchThreeSuccessPopView.js.map
