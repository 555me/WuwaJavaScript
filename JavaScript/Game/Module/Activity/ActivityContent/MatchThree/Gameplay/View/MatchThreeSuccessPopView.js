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
        this.tTM = void 0;
        this.GyM = !1;
        this.h8f = () =>
        {
            this.GyM || (this.GyM = !0; this.OyM = this.qyM?.OnExit; this.CloseMe(this.FyM))
        };
        this.FyM = t =>
        {
            t ? (t = this.OyM; this.OyM = void 0, t?.()) : this.GyM = !1
        };
        this.CtM = () =>
        {
            !this.GyM && this.qyM?.OnPrepareRetry && (this.GyM = !0; this.NyM())
        };
        this.VyM = t =>
        {
            t ? (t = this.tTM; this.tTM = void 0, t?.()) : (this.tTM = void 0; this.GyM = !1)
        };
        this.rOe = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.h8f], [5;
this.CtM]]
    }
    async OnBeforeStartAsync()
    {
        this.qyM = this.OpenParam;
        var t, i;
        s = this.qyM?.Rewards;
        s?.length && (t = this.GetHorizontalLayout(7); i = this.GetItem(8)?.GetOwner(), t && i ? (this.H3e = new GenericLayout_1.GenericLayout(t; this.rOe, i), await this.H3e.RefreshByDataAsync(s)) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[OnBeforeStartAsync] 创建通关奖励格失败：奖励布局或模板为空", ["RewardCount", s.length]))
    }
    OnStart()
    {
        var t = this.qyM?.IsEndless ?? !1;
        this.GetItem(0)?.SetUIActive(!t);
        this.GetItem(1)?.SetUIActive(t);
        this.GetButton(4)?.RootUIComp.SetUIActive(!0);
        this.GetButton(5)?.RootUIComp.SetUIActive(t);
        this.GetText(3)?.SetUIActive(t && (this.qyM?.IsNewRecord ?? !1));
        this.GetItem(6)?.SetUIActive(0 < (this.H3e?.GetDisplayGridNum() ?? 0)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "MatchThreeFinalScore"; this.qyM?.Score ?? 0)
    }
    async NyM()
    {
        let t = !1;
        try
        {
            t = await this.qyM?.OnPrepareRetry?.() ?? !1
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[RetryAsync] 无尽关重新挑战异常", ["Error", String(t)])
        }
        this.IsDestroyOrDestroying || (t ? (this.tTM = this.qyM?.OnRetryAfterClose; this.CloseMe(this.VyM)) : this.GyM = !1)
    }
    OnBeforeDestroy()
    {
        this.H3e = void 0;
        this.qyM = void 0
    }
}
exports.MatchThreeSuccessPopView = MatchThreeSuccessPopView;
//# sourceMappingURL=MatchThreeSuccessPopView.js.map
