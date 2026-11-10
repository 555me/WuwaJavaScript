"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoundSettleView = exports.EDangoBrawlRoundSettleState = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
ConfirmBoxController_1 = require("../../../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlProgressItemData_1 = require("../../Datas/DangoBrawlProgressItemData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlRetryCountItem_1 = require("../Common/DangoBrawlRetryCountItem");
DangoBrawlProgressItem_1 = require("../Pause/DangoBrawlProgressItem");
DangoBrawlRoundAddProgressItem_1 = require("./DangoBrawlRoundAddProgressItem");
var EDangoBrawlRoundSettleState;
! function (t)
{
    t[t.None = 0] = "None";
    t[t.NormalRound = 1] = "NormalRound";
    t[t.NormalRoundFinal = 2] = "NormalRoundFinal";
    t[t.AddRound = 3] = "AddRound"
}(EDangoBrawlRoundSettleState = exports.EDangoBrawlRoundSettleState || (exports.EDangoBrawlRoundSettleState = {}));
class DangoBrawlRoundSettleView extends UiViewBase_1.UiViewBase
{
    constructor(t)
    {
        super(t);
        this.za = void 0;
        this.G2e = void 0;
        this.StM = !1;
        this.MtM = !1;
        this.FeM = void 0;
        this.NeM = void 0;
        this.VeM = void 0;
        this.HeM = void 0;
        this.xQu = void 0;
        this.jeM = () => new DangoBrawlProgressItem_1.DangoBrawlProgressItem;
        this.$eM = () => new DangoBrawlRoundAddProgressItem_1.DangoBrawlRoundAddProgressItem;
        this.eeM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this.EtM = "Trophy_Start";
        this.ItM = "Lose";
        this.$jm = (t, e) =>
        {
            e === this.EtM && this.TtM();
            e === this.ItM && this.RtM()
        };
        this.LtM = () =>
        {
            this.Hide()
        };
        this.hTM = () =>
        {
            this.Show()
        };
        this.zFe = () =>
        {
            this.btM()
        };
        this.PtM = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(557);
            t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
            {
                this.btM(!0)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.DtM = () =>
        {
            var t;
            this.MtM ? this.btM() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(570)).IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
            {
                this.btM(!1, !0)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.hJt = () =>
        {
            this.btM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIHorizontalLayout], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIButtonComponent], [16, UE.UIItem], [17, UE.UIButtonComponent], [18, UE.UIButtonComponent], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIButtonComponent], [22, UE.UIButtonComponent], [23, UE.UIButtonComponent], [24, UE.UIText]];
        this.BtnBindInfo = [[12;
this.LtM], [14;
this.zFe], [15;
this.PtM], [17;
this.hJt], [18;
this.DtM]]
    }
    async OnBeforeStartAsync()
    {
        this.FeM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.jeM);
        this.NeM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6); this.$eM);
        this.VeM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.jeM);
        this.HeM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10); this.eeM);
        this.Qh_(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover; this.hTM), await Promise.resolve()
    }
    OnStart()
    {
        this.za = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        this.RootActor?.OnSequencePlayEvent.Bind(this.$jm);
        this.Og()
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged, !0);
        this.azS(!0)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged, !1);
        this.azS(!1)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover; this.hTM), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed)
    }
    TtM()
    {
        if (this.G2e === EDangoBrawlRoundSettleState.AddRound)
        {
            if (void 0 !== this.VeM)
                for (const t of this.VeM.GetLayoutItemList()) t.PlayAnim();
            if (void 0 !== this.NeM)
                for (const e of this.NeM.GetLayoutItemList()) e.PlayAnim()
        }
        else if (void 0 !== this.FeM)
            for (const i of this.FeM.GetLayoutItemList()) i.PlayAnim()
    }
    RtM()
    {
        if (void 0 !== this.HeM)
            for (const t of this.HeM.GetLayoutItemList()) t.PlayAnim()
    }
    Og()
    {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData.InstBase;
        e = t?.e8n ?? 0;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(e);
        i = this.za.IsWin ?? !1;
        r = t?.sz0 ?? 0;
        t = t?.nz0 ?? 0;
        let o = r;
        s = t;
        var n = e?.AdditionRound ?? 0;
        a = e?.HpCount ?? 0;
        e = e?.WinCount ?? 0;
        t = (i ? o = r + 1 : s = t + 1, o + s);
        a = (this.HeM?.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(a, s, !i)), o >= e);
        a = (this.G2e = a ? e <= r && 0 < n ? EDangoBrawlRoundSettleState.AddRound : EDangoBrawlRoundSettleState.NormalRoundFinal : EDangoBrawlRoundSettleState.NormalRound; this.G2e === EDangoBrawlRoundSettleState.AddRound);
        r = this.G2e === EDangoBrawlRoundSettleState.NormalRound;
        h = this.G2e === EDangoBrawlRoundSettleState.NormalRoundFinal;
        r = r || h;
        this.StM = 0 < n && h;
        this.MtM = i && o >= e + n;
        this.GetItem(2).SetUIActive(!a);
        this.GetItem(5).SetUIActive(a);
        this.GetButton(18).RootUIComp.SetUIActive(a);
        this.GetItem(13).SetUIActive(this.StM);
        this.GetItem(16).SetUIActive(!this.StM);
        let l = "";
        r ? (l = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleRound; h = this.BuildBrawlProgressItemDataList(e, o, !1, i); this.FeM?.RefreshByData(h)) : a && (l = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAddRound; r = o - e; h = this.BuildBrawlProgressItemDataList(e, o, !1, !1); a = this.BuildBrawlProgressItemDataList(n, r, !0, i); this.VeM?.RefreshByData(h); this.NeM?.RefreshByData(a)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), l, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), l, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(24), DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAddRoundNum, n)
    }
    BuildBrawlProgressItemDataList(e, i; r = !1; o = !1)
    {
        var s = [];
        for (let t = 0; t < e; t++)
        {
            var n = new DangoBrawlProgressItemData_1.DangoBrawlProgressItemData(t);
            t < i && (n.IsWin = !0), r || t !== e - 1 || (n.IsLast = !0);
            n.NeedAnim = o && n.IsWin && t === i - 1, s.push(n)
        }
        return s
    }
    Qh_()
    {
        this.xQu = this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass())
    }
    azS(t)
    {
        this.xQu?.SetEnableUiBlur(t)
    }
    async btM(t = !1; e = !1)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = (e && i?.SetForceEnterFinalState(!0), await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestFightOver(t));
        e ? this.CloseMe() : i?.SetForceEnterFinalState(!1)
    }
}
exports.DangoBrawlRoundSettleView = DangoBrawlRoundSettleView;
//# sourceMappingURL=DangoBrawlRoundSettleView.js.map
