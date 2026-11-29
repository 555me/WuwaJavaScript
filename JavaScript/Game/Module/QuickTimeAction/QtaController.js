"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QtaController = void 0;
const UE = require("ue");
Time_1 = require("../../../Core/Common/Time");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
InputManager_1 = require("../../Ui/Input/InputManager");
UiManager_1 = require("../../Ui/UiManager");
GameModeController_1 = require("../../World/Controller/GameModeController");
BattleQteContext_1 = require("../Qte/BattleQte/BattleQteContext");
QtaDefine_1 = require("./QtaDefine");
QtaLog_1 = require("./QtaLog");
QtaPromptPlayer_1 = require("./QtaPromptPlayer");
QtaCustomizationLimitedHoldItem_1 = require("./ViewItem/QtaCustomizationLimitedHoldItem");
EXTRA_EXPIRED_TIME = 5e3;
MAX_EXPIRED_TIME = 6e4;
defQtaItemClasses = new Map([["UiItem_CircularLimitedLongPress", QtaCustomizationLimitedHoldItem_1.QtaCustomizationLimitedHoldItem]]);
class QtaController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteStart; this.qsm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteStart; this.qsm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt), !0
    }
    static OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    static OnChangeMode()
    {
        return this.qFt(), !0
    }
    static RecoverTimeDilationAfterTeleport()
    {
        this.IsInQta() && this.nx?.IsActive() && this.nx?.IsPending() && (QtaLog_1.QtaLog.Debug(this.nx, "传送状态结束, 尝试恢复Qta时停"); this.SetQtaTimeDilation(this.nx.Config.BaseConfig.TimeDilation))
    }
    static qFt()
    {
        this.IsInQta() && this.ResetQtaTimeDilation();
        this.ClearQta()
    }
    static StartQta(t; e = void 0; a = 0; i = void 0)
    {
        let s = void 0;
        if (this.IsInQta() ? (r = ModelManager_1.ModelManager.QtaModel?.GetQtaConfig(t)?.Priority ?? 0, (o = this.nx?.QtaPriority ?? 0) < r && this.nx ? (QtaLog_1.QtaLog.Debug(this.nx, "将执行优先级更高的Qta", ["newQtaId", t]); this.StopCurrentQta()) : s = r < o && this.nx ? "当前存在优先级更高的执行中的Qta, 无法开始新的Qta" : "当前存在执行中的Qta, 无法开始新的Qta") : this.qOC && (s = "Qta预加载中, 无法开始新的Qta"), s) QtaLog_1.QtaLog.Info(this.nx, s);
        else
        {
            if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
                if ((ModelManager_1.ModelManager.QtaModel?.GetQtaConfig(t))?.AutonomousOnly)
                {
                    var r = i?.EntityHandle?.Entity?.GetComponent(3);
                    if (r && !r.IsMyRoleAndCtrlByMe()) return void QtaLog_1.QtaLog.Info(this.nx, "Qta开始失败, 配置了仅主控端可执行", ["qtaId", t])
                } var o = i?.EntityHandle?.Entity?.GetComponent(45);
            r = (o && !i.FromSkill && (i.FromSkill = o.CurrentSkill?.SkillId ?? 0), ModelManager_1.ModelManager.QtaModel?.CreateQtaContext(t, e, a, i));
            if (r) return this.OOC(r) ? r : void 0;
            QtaLog_1.QtaLog.Debug(this.nx, "Qta开始失败, 获取context为空", ["qtaId", t])
        }
    }
    static OOC(i)
    {
        QtaLog_1.QtaLog.Info(i, "Qta开始"), ModelManager_1.ModelManager.QtaModel?.SetCurrentQta(i);
        const s = i.QtaId;
        r = (this.GOC = !0; this.nx = i; this.FOC.SetQtaContext(i), ModelManager_1.ModelManager.QtaModel?.GetQtaItemName(s));
        this.V3C([s], i.HandleId).then(t =>
        {
            var e = this.GOC && this.nx?.HandleId === i.HandleId;
            if (e)
            {
                if (t)
                {
                    var a = this.NOC.get(s);
                    if (a) return i.Resource = ModelManager_1.ModelManager.QtaModel?.GetQtaPromptObj(s);
                    i.UiActor = a.GetRootActor(), i.OnResourceReady();
                    a.SetQtaContext(i), a.PlayQtaStart(), i.OnQtaReady(), void this.FOC.PlayEffect(0, i.HandleId);
                    if (i.IsQtaView()) return i.Resource = ModelManager_1.ModelManager.QtaModel?.GetQtaPromptObj(s), i.OnResourceReady(), i.OnQtaReady(), void this.FOC.PlayEffect(0, i.HandleId);
                    if (i.IsNoUi()) return QtaLog_1.QtaLog.Debug(i, "无界面的Qta");
                    i.Resource = ModelManager_1.ModelManager.QtaModel?.GetQtaPromptObj(s), i.OnResourceReady(), i.OnQtaReady(), void this.FOC.PlayEffect(0, i.HandleId)
                }
                QtaLog_1.QtaLog.Info(i, "Qta加载失败, 停止当前Qta", ["ItemName", r], ["Success", t]);
                this.VOC()
            }
            else QtaLog_1.QtaLog.Info(i, "Qta预加载完成后, Qta已结束或已过期", ["IsInQta";
this.GOC], ["isQtaValid", e], ["itemName", r]), (a = this.NOC.get(s)) && !a.IsDestroyOrDestroying && a.Destroy();
            this.NOC.delete(s), ModelManager_1.ModelManager.QtaModel?.ClearPreloadCache(s)
        });
        var t = i.Config;
        return t && (t.BaseConfig.IsBlockFightInput && this.kfc("QtaView"); this.FOC.PlayEffect(0, i.HandleId); this.FOC.StartUiEffect(t.BaseConfig); this.SetQtaTimeDilation(t.BaseConfig.TimeDilation)), InputManager_1.InputManager.PauseImmersiveMouseMode("Qta"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QtaStart; this.nx.HandleId), !0
    }
    static SetExpiredTimer(t)
    {
        this.Md_();
        var e = t.IsPermanent ? MAX_EXPIRED_TIME : t.Duration + EXTRA_EXPIRED_TIME;
        this.Ed_ = TimerSystem_1.TimerSystem.Delay(() =>
        {
            QtaLog_1.QtaLog.Debug(t, "Qta超时, 强制结束"), t.IsSuccess() ? t.SetQtaResult(2) : this.VOC()
        }, MathUtils_1.MathUtils.Clamp(e, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME))
    }
    static EnableExternalConditionMet(t, e)
    {
        t === this.nx?.HandleId && this.nx?.EnableExternalConditionMet(e)
    }
    static OnExternalConditionMet(t, e)
    {
        t !== this.nx?.HandleId ? QtaLog_1.QtaLog.Debug(this.nx, "OnExternalConditionMet", ["inHdId", t], ["reason", e]) : this.nx?.OnExternalConditionMet(e)
    }
    static GetCurrentQtaHandleId()
    {
        return void 0 !== this.nx ? this.nx.HandleId : -1
    }
    static ResolveQta(t)
    {
        t === this.nx?.HandleId && (QtaLog_1.QtaLog.Debug(this.nx, "结算并停止Qta"); this.nx?.OnPreEndQta(); this.nx) && this.VOC()
    }
    static StopQta(t; e = !1)
    {
        t === this.nx?.HandleId && (QtaLog_1.QtaLog.Debug(this.nx, "停止Qta"); this.VOC(e))
    }
    static StopQtaByResult(t)
    {
        this.nx && (QtaLog_1.QtaLog.Debug(this.nx, "停止QtaByResult", ["", QtaDefine_1.descQtaResult.get(t) ?? 0]); this.nx.SetQtaResult(t); this.VOC())
    }
    static StopCurrentQta()
    {
        void 0 !== this.nx && (QtaLog_1.QtaLog.Debug(this.nx, "停止当前Qta"); this.VOC())
    }
    static VOC(t = !1)
    {
        QtaLog_1.QtaLog.Info(this.nx, "Qta结束", ["ig", t], ["state";
this.nx?.State], ["result";
this.nx?.ResultType], ["pendingResult";
this.nx?.PendingResultType]);
        this.ResetQtaTimeDilation();
        this.nx?.QtaViewName && (a = this.nx.QtaViewName, UiManager_1.UiManager.IsViewShow(a)) && UiManager_1.UiManager.CloseView(a);
        var e;
        a = this.nx?.GetConfig();
        t = (a?.HandleFailWhenInvalidStop && this.nx && !this.nx.IsEnd() && this.nx.ForceEnd(), a?.EndSkillWhenDeactive && 4 === this.nx?.ResultType && (e = this.nx?.ExtraParams)?.FromSkill && e.EntityHandle?.Entity?.GetComponent(45)?.EndSkill(e.FromSkill, "Qta:结束源技能, 原因是失活"), a && this.nx.IsEnd() && !t && (e = this.nx.ResultType; this.FOC.PlayEffectByResult(e; this.nx.HandleId); a = this.nx.ExtraParams, !0 === this.nx.Config?.EndActiveSkill && 0 !== a?.FromSkill && (t = a.EntityHandle?.Entity?.GetComponent(45)) && t.EndSkill(a.FromSkill, "Qta:结束掉激活Qta时的技能"); t = this.nx.GetResultActions(e)) && a?.EntityHandle?.Entity && (QtaLog_1.QtaLog.Info(this.nx, "Qta结束动作", ["ret", e]); e = `Qta结束时执行的动作 qtaId:${this.nx?.QtaId} ret:` + this.nx?.ResultType, BattleQteContext_1.BattleQteContext.HandleActionTest(t, a.EntityHandle.Entity, a.MessageId, e)); this.nx);
        InputManager_1.InputManager.ResumeImmersiveMouseMode("Qta"), ModelManager_1.ModelManager.QtaModel?.ClearQtaHandleId();
        this.ClearQta(), QtaLog_1.QtaLog.Debug(t, "Qta清理"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QtaEnd, t?.HandleId)
    }
    static PauseQta(t)
    {
        this.nx && t === this.nx.HandleId && this.Ed_ && !this.Ed_.IsPause() && this.Ed_.Pause()
    }
    static ResumeQta(t)
    {
        this.nx && t === this.nx.HandleId && (this.Ed_ && this.Ed_.IsPause() && this.Ed_.Resume(); this.SetQtaTimeDilation(this.nx.Config.BaseConfig.TimeDilation); this.QY1())
    }
    static IsInQta()
    {
        return this.GOC
    }
    static IsPreloading()
    {
        return this.qOC
    }
    static PlayEffect(t, e)
    {
        this.FOC.PlayEffect(t, e)
    }
    static StopEffect(t)
    {
        this.FOC.StopEffect(t)
    }
    static OnQtaMoment(t, e)
    {
        this.nx && t === this.nx.HandleId && (t = this.NOC.get(this.nx.QtaId)) && t.OnQtaMoment(e)
    }
    static ClearQta()
    {
        this.Dfc();
        this.Md_();
        this.FOC.RemoveEffect();
        this.GOC = !1;
        this.qOC = !1;
        this.HOC = !1;
        this.nx?.Clear();
        this.nx = void 0;
        this.ClearPreloadQtaRes()
    }
    static Md_()
    {
        this.Ed_ && TimerSystem_1.TimerSystem.Remove(this.Ed_);
        this.Ed_ = void 0
    }
    static SetQtaTimeDilation(t)
    {
        !this.IsInQta() || ModelManager_1.ModelManager.GameModeModel?.IsMulti || (0 === t ? QtaLog_1.QtaLog.Debug(this.nx, "Qta时停系数不能为0") : ModelManager_1.ModelManager.TeleportModel?.IsTeleport ? QtaLog_1.QtaLog.Debug(this.nx, "当前处于传送状态, 无法设置Qta时停") : 0 !== Time_1.Time.TimeDilation && (this.HOC = !0, GameModeController_1.GameModeController.SetTimeDilation(t)))
    }
    static ResetQtaTimeDilation()
    {
        this.HOC && (this.HOC = !1, GameModeController_1.GameModeController.SetTimeDilation(1))
    }
    static async V3C(t; e = -1, a)
    {
        var i = this.nx;
        if (0 === t.length) QtaLog_1.QtaLog.Debug(i, "Qta预加载 列表为空, 不需要预加载");
        else
        {
            if (i && e !== i.HandleId) return QtaLog_1.QtaLog.Debug(i, "Qta预加载 失败, 当前有正在进行的Qta", ["qtaIdList", t]), !1;
            QtaLog_1.QtaLog.Debug(i, "Qta预加载 开始", ["qtaIdList", t]);
            this.qOC = !0;
            var s = [];
            r = [];
            for (const l of t) ModelManager_1.ModelManager.QtaModel?.GetQtaDa(l, r);
            if (0 < r.length)
                for (const d of r)
                {
                    var o = new Promise(a =>
                    {
                        ResourceSystem_1.ResourceSystem.LoadAsync(d, UE.PrimaryDataAsset, (t, e) =>
                        {
                            a(void 0 !== t)
                        }, 103)
                    });
                    s.push(o)
                }
            await Promise.allSettled(s);
            var n = [];
            for (const M of t)
            {
                var h;
                _ = ModelManager_1.ModelManager.QtaModel?.GetQtaItemName(M);
                QtaLog_1.QtaLog.Debug(i, "Qta预加载 准备界面", ["itemName", _]), _ ? (h = defQtaItemClasses.get(_)) ? (h = new h) && (h.SetPreloadQta(M); this.NOC.set(M, h), n.push(h.CreateByResourceIdAsync(_))) : QtaLog_1.QtaLog.Error(i, "Qta预加载 缺少界面Class", ["itemName", _]) : (h = ModelManager_1.ModelManager.QtaModel?.GetQtaViewName(M), QtaLog_1.QtaLog.Debug(i, "Qta预加载 界面配置", ["viewName", h]), h ? (i.QtaViewName = h ?? ""; _ = {
                    QtaHandleId: i.HandleId,
                    FinishCallback: (t, e) =>
                    {
                        QtaController.StopQtaByResult(e)
                    }
                }, UiManager_1.UiManager.IsViewShow(h) ? UiManager_1.UiManager.GetViewByName(h)?.SetQtaParam(_) : await UiManager_1.UiManager.OpenViewAsync(h, _)) : QtaLog_1.QtaLog.Debug(i, "Qta预加载 无界面的Qta"))
            }
            await Promise.allSettled(n), QtaLog_1.QtaLog.Debug(i, "Qta预加载 界面完成", ["qtaIdList", t]);
            var Q = [];
            for (const m of t)
                for (const g of ModelManager_1.ModelManager.QtaModel.LoadQtaResource(m)) Q.push(g);
            await Promise.all(Q), QtaLog_1.QtaLog.Info(i, "Qta预加载 全部完成", ["qtaIdList", t]);
            this.qOC = !1
        }
        return !0
    }
    static ClearPreloadQtaRes()
    {
        for (const t of this.NOC.values()) t.IsDestroyOrDestroying || t.Destroy();
        this.NOC.clear(), ModelManager_1.ModelManager.QtaModel?.ClearPreloadCache()
    }
    static kfc(t)
    {
        this.fk1 || (this.fk1 = t, ModelManager_1.ModelManager.InputDistributeModel?.PreventIgnoredActionRelease(!0, t), ModelManager_1.ModelManager.InputDistributeModel?.AddNotAllowFightInputViewName(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddNotAllowFightInputViewName))
    }
    static Dfc()
    {
        this.fk1 && (ModelManager_1.ModelManager.InputDistributeModel?.PreventIgnoredActionRelease(!1; this.fk1), ModelManager_1.ModelManager.InputDistributeModel?.RemoveNotAllowFightInputViewName(this.fk1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveNotAllowFightInputViewName); this.fk1 = void 0)
    }
    static QY1()
    {
        !this.fk1 || ModelManager_1.ModelManager.InputDistributeModel?.HasNotAllowFightInputViewIsOpen(this.fk1) || (ModelManager_1.ModelManager.InputDistributeModel?.AddNotAllowFightInputViewName(this.fk1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddNotAllowFightInputViewName))
    }
}
exports.QtaController = QtaController, (_a = QtaController).nx = void 0;
QtaController.GOC = !1;
QtaController.Ed_ = void 0;
QtaController.qOC = !1;
QtaController.NOC = new Map;
QtaController.fk1 = void 0;
QtaController.HOC = !1;
QtaController.FOC = new QtaPromptPlayer_1.QtaPromptPlayer;
QtaController.qsm = () =>
{
    _a.IsInQta() && (QtaLog_1.QtaLog.Debug(_a.nx, "开始QTE时 结束Qta"), _a.StopCurrentQta())
};
QtaController.Ilt = () =>
{
    _a.IsInQta() && _a.nx?.IsActive() && _a.nx?.IsPending() && (QtaLog_1.QtaLog.Debug(_a.nx, "传送状态结束, 尝试恢复Qta时停"); _a.SetQtaTimeDilation(_a.nx.Config.BaseConfig.TimeDilation))
};
//# sourceMappingURL=QtaController.js.map
