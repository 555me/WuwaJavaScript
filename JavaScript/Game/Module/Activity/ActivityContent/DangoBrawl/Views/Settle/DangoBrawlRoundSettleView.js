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
        this.IgM = !1;
        this.TgM = !1;
        this.HmM = void 0;
        this.jmM = void 0;
        this.$mM = void 0;
        this.WmM = void 0;
        this.xQu = void 0;
        this.KmM = () => new DangoBrawlProgressItem_1.DangoBrawlProgressItem;
        this.QmM = () => new DangoBrawlRoundAddProgressItem_1.DangoBrawlRoundAddProgressItem;
        this.rmM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this.RgM = "Trophy_Start";
        this.wgM = "Lose";
        this.$jm = (t, e) =>
        {
            e === this.RgM && this.LgM();
            e === this.wgM && this.PgM()
        };
        this.DgM = () =>
        {
            this.Hide()
        };
        this.lqM = () =>
        {
            this.Show()
        };
        this.zFe = () =>
        {
            this.UgM()
        };
        this.AgM = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(557);
            t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
            {
                this.UgM(!0)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.BgM = () =>
        {
            var t;
            this.TgM ? this.UgM() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(570)).IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
            {
                this.UgM(!1, !0)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.hJt = () =>
        {
            this.UgM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIHorizontalLayout], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIButtonComponent], [16, UE.UIItem], [17, UE.UIButtonComponent], [18, UE.UIButtonComponent], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIButtonComponent], [22, UE.UIButtonComponent], [23, UE.UIButtonComponent], [24, UE.UIText]];
        this.BtnBindInfo = [[12;
this.DgM], [14;
this.zFe], [15;
this.AgM], [17;
this.hJt], [18;
this.BgM]]
    }
    async OnBeforeStartAsync()
    {
        this.HmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.KmM);
        this.jmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6); this.QmM);
        this.$mM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.KmM);
        this.WmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10); this.rmM);
        this.Qh_(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover; this.lqM), await Promise.resolve()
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
        this._uM(!0)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged, !1);
        this._uM(!1)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover; this.lqM), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed)
    }
    LgM()
    {
        if (this.G2e === EDangoBrawlRoundSettleState.AddRound)
        {
            if (void 0 !== this.$mM)
                for (const t of this.$mM.GetLayoutItemList()) t.PlayAnim();
            if (void 0 !== this.jmM)
                for (const e of this.jmM.GetLayoutItemList()) e.PlayAnim()
        }
        else if (void 0 !== this.HmM)
            for (const i of this.HmM.GetLayoutItemList()) i.PlayAnim()
    }
    PgM()
    {
        if (void 0 !== this.WmM)
            for (const t of this.WmM.GetLayoutItemList()) t.PlayAnim()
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
        a = (this.WmM?.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(a, s, !i)), o >= e);
        a = (this.G2e = a ? e <= r && 0 < n ? EDangoBrawlRoundSettleState.AddRound : EDangoBrawlRoundSettleState.NormalRoundFinal : EDangoBrawlRoundSettleState.NormalRound; this.G2e === EDangoBrawlRoundSettleState.AddRound);
        r = this.G2e === EDangoBrawlRoundSettleState.NormalRound;
        h = this.G2e === EDangoBrawlRoundSettleState.NormalRoundFinal;
        r = r || h;
        this.IgM = 0 < n && h;
        this.TgM = i && o >= e + n;
        this.GetItem(2).SetUIActive(!a);
        this.GetItem(5).SetUIActive(a);
        this.GetButton(18).RootUIComp.SetUIActive(a);
        this.GetItem(13).SetUIActive(this.IgM);
        this.GetItem(16).SetUIActive(!this.IgM);
        let l = "";
        r ? (l = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleRound; h = this.BuildBrawlProgressItemDataList(e, o, !1, i); this.HmM?.RefreshByData(h)) : a && (l = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAddRound; r = o - e; h = this.BuildBrawlProgressItemDataList(e, o, !1, !1); a = this.BuildBrawlProgressItemDataList(n, r, !0, i); this.$mM?.RefreshByData(h); this.jmM?.RefreshByData(a)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), l, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), l, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(24), DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAddRoundNum, n)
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
    _uM(t)
    {
        this.xQu?.SetEnableUiBlur(t)
    }
    async UgM(t = !1; e = !1)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = (e && i?.SetForceEnterFinalState(!0), await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestFightOver(t));
        e ? this.CloseMe() : i?.SetForceEnterFinalState(!1)
    }
}
exports.DangoBrawlRoundSettleView = DangoBrawlRoundSettleView;
//# sourceMappingURL=DangoBrawlRoundSettleView.js.map
