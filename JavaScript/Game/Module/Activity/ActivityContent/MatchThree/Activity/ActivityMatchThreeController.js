"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMatchThreeController = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
LogReportDefine_1 = require("../../../../LogReport/LogReportDefine");
ActivityControllerBase_1 = require("../../../ActivityControllerBase");
MatchThreeGameplayDefine_1 = require("../Gameplay/MatchThreeGameplayDefine");
ActivityMatchThreeConfig_1 = require("./ActivityMatchThreeConfig");
ActivityMatchThreeData_1 = require("./ActivityMatchThreeData");
ActivityMatchThreeSubView_1 = require("./ActivityMatchThreeSubView");
MatchThreeViewModel_1 = require("./MatchThreeViewModel");
class ActivityMatchThreeController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityId = 0;
        this.rcM = !1;
        this.EvM = 0;
        this.Gto = () =>
        {
            this.IvM(), void 0 === ControllerHolder_1.ControllerHolder.MatchThreeController.CurrentPresenter && void 0 === ControllerHolder_1.ControllerHolder.MatchThreeController.Context || ControllerHolder_1.ControllerHolder.MatchThreeController.End(!1)
        };
        this.g3e = e =>
        {
            for (const r of e)
            {
                var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r);
                if (t?.Type === Protocol_1.Aki.Protocol.uks.Proto_MatchThreeActivity) return void this.IvM()
            }
        }
    }
    OnOpenView(e)
    {}
    OnRegisterNetEvent()
    {}
    OnUnRegisterNetEvent()
    {}
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnResetToBattleView; this.Gto)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnResetToBattleView; this.Gto)
    }
    OnGetActivityResource(e)
    {
        return "UiItem_Match3GameActivityMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivityMatchThreeSubView_1.ActivityMatchThreeSubView
    }
    OnCreateActivityData(e)
    {
        return this.ActivityId = e.s5n, new ActivityMatchThreeData_1.ActivityMatchThreeData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return UiManager_1.UiManager.IsViewOpen("MatchThreeSelectLevelView") || UiManager_1.UiManager.IsViewOpen("MatchThreeLevelDetailView") || UiManager_1.UiManager.IsViewOpen("MatchThreeRoleSelectView") || UiManager_1.UiManager.IsViewOpen("MatchThreePopupInfoView") || UiManager_1.UiManager.IsViewOpen("MatchThreeGameplayView") || UiManager_1.UiManager.IsViewOpen("MatchThreeTargetPopView") || UiManager_1.UiManager.IsViewOpen("MatchThreeSuccessPopView") || UiManager_1.UiManager.IsViewOpen("MatchThreeFailPopView") || UiManager_1.UiManager.IsViewOpen("MatchThreeConfirmBoxView")
    }
    async OnOpenSubView(e; t = 0)
    {
        return "MatchThreeSelectLevelView" === e && void 0 !== await UiManager_1.UiManager.OpenViewAsync("MatchThreeSelectLevelView")
    }
    GetMatchThreeData()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(116)[0]
    }
    GetAllLevelSelectData()
    {
        return this.GetMatchThreeData()?.GetChapterSelectDataList() ?? []
    }
    OpenLevelDetail(e)
    {
        var t;
        r = this.GetMatchThreeData();
        r && ((t = new MatchThreeViewModel_1.MatchThreeLevelDetailViewModel).ChapterData = e; t.DifficultyIndex = this.ResolveDefaultDifficultyIndex(e, r), UiManager_1.UiManager.OpenView("MatchThreeLevelDetailView", t))
    }
    ResolveDefaultDifficultyIndex(e, t)
    {
        return e.IsEndless || e.HardLevelId <= 0 || e.NormalLevelId <= 0 || !t.CheckChallengeComplete(e.NormalLevelId) || t.CheckChallengeComplete(e.HardLevelId) ? 0 : 1
    }
    OpenPopupInfo(e = new MatchThreeViewModel_1.MatchThreePopupInfoViewParams)
    {
        UiManager_1.UiManager.OpenView("MatchThreePopupInfoView", e)
    }
    OpenPopupInfoByLevel(e; t = 0; r = !0; i = 0; o = 0)
    {
        e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.BuildPopupInfoParams(e, t, r, i, o);
        e.HasAny && this.OpenPopupInfo(e)
    }
    OpenRoleSelect(e)
    {
        UiManager_1.UiManager.OpenView("MatchThreeRoleSelectView", e)
    }
    OpenRoleInfo(e, t)
    {
        var r;
        e <= 0 || ((r = new MatchThreeViewModel_1.MatchThreeRoleSelectViewParams).Mode = 2; r.FocusRoleId = e; r.OnClosed = t; this.OpenRoleSelect(r))
    }
    OpenRoleUnlock(e, t)
    {
        var r;
        e <= 0 || ((r = new MatchThreeViewModel_1.MatchThreeRoleSelectViewParams).Mode = 1; r.FocusRoleId = e; r.OnClosed = t; this.OpenRoleSelect(r))
    }
    TryShowPendingRoleUnlockTips(e)
    {
        var t = this.GetMatchThreeData();
        r = t?.GetPendingUnlockTipRoleIds() ?? [];
        t && 0 !== r.length ? this.$VS(t, r, 0, e) : e?.()
    }
    $VS(e, t, r, i)
    {
        if (r < 0 || r >= t.length) i?.();
        else
        {
            const o = t[r];
            this.OpenRoleUnlock(o, () =>
            {
                e.MarkRoleUnlockTipShown(o);
                this.$VS(e, t, r + 1, i)
            })
        }
    }
    TryEnterLevel(t, r, i)
    {
        if (t <= 0 || this.rcM || void 0 !== ControllerHolder_1.ControllerHolder.MatchThreeController.CurrentPresenter) i?.(!1);
        else
        {
            const o = this.EvM;
            this.rcM = !0;
            this.SendStartRequest(t, r; e =>
            {
                o === this.EvM && (this.rcM = !1, e ? (ControllerHolder_1.ControllerHolder.MatchThreeController.Start(new MatchThreeGameplayDefine_1.MatchThreeGameplayContext(t, e, r)), i?.(!0)) : i?.(!1))
            })
        }
    }
    SendStartRequest(t, r, i)
    {
        const o = this.EvM;
        var e = Protocol_1.Aki.Protocol.xby.create(
        {
            gG_: t,
            Fby: r
        });
        Net_1.Net.Call(21794, e; e =>
        {
            o === this.EvM && e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19999), i(void 0)) : (i(e.g7n); this.GcM(t, r, e.g7n)) : i(void 0)
        })
    }
    IvM()
    {
        this.EvM++;
        this.rcM = !1
    }
    GcM(e, t, r)
    {
        var i;
        r && ((i = new LogReportDefine_1.MatchThreeLevelEnterLogData).i_activity_id = this.ActivityId; i.i_activity_type = Protocol_1.Aki.Protocol.uks.Proto_MatchThreeActivity; i.i_level_id = e; i.i_inst_diff = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetReportDifficulty(e); i.s_trace_id = r; i.i_role_id = t; i.i_i_first_pass = !0 === this.GetMatchThreeData()?.CheckChallengeComplete(e) ? 1 : 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i))
    }
    SendCompleteRequest(t, e, r, i)
    {
        var o, n;
        a = Protocol_1.Aki.Protocol.kby.create(
        {
            gG_: t,
            g7n: e,
            OlC:
            {}
        });
        for ([o, n] of r) a.OlC[o] = n;
        Net_1.Net.Call(24146, a; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28958), i?.(!1)) : (e.KRs && this.WVS(t, r), i?.(e.KRs)) : i?.(!1)
        })
    }
    WVS(e, t)
    {
        var r, i;
        o = this.GetMatchThreeData();
        o && (o.UpdateChallengeFirstPass(e, !0); r = o.GetLevelConfig(e); t = t.get(1); i = o.GetLevelInfo(e)?.SMs, r?.EndLess && void 0 !== t && (void 0 === i || i < t) && o.UpdateEndlessScore(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, o.Id))
    }
}
exports.ActivityMatchThreeController = ActivityMatchThreeController;
//# sourceMappingURL=ActivityMatchThreeController.js.map
