"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaController = void 0;
const UE = require("ue"),
    Time_1 = require("../../../Core/Common/Time"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    GameModeController_1 = require("../../World/Controller/GameModeController"),
    BattleQteContext_1 = require("../Qte/BattleQte/BattleQteContext"),
    QtaDefine_1 = require("./QtaDefine"),
    QtaLog_1 = require("./QtaLog"),
    QtaPromptPlayer_1 = require("./QtaPromptPlayer"),
    QtaCustomizationLimitedHoldItem_1 = require("./ViewItem/QtaCustomizationLimitedHoldItem"),
    EXTRA_EXPIRED_TIME = 5e3,
    MAX_EXPIRED_TIME = 6e4,
    defQtaItemClasses = new Map([
        ["UiItem_CircularLimitedLongPress", QtaCustomizationLimitedHoldItem_1.QtaCustomizationLimitedHoldItem]
    ]);
class QtaController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteStart, this.qsm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteStart, this.qsm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt), !0
    }
    static OnLeaveLevel() {
        return this.qFt(), !0
    }
    static OnChangeMode() {
        return this.qFt(), !0
    }
    static RecoverTimeDilationAfterTeleport() {
        this.IsInQta() && this.nx?.IsActive() && this.nx?.IsPending() && this.SetQtaTimeDilation(this.nx.Config
            .BaseConfig.TimeDilation)
    }
    static qFt() {
        this.IsInQta() && this.ResetQtaTimeDilation(), this.ClearQta()
    }
    static StartQta(t, e = void 0, i = 0, a = void 0) {
        let s = void 0;
        if (this.IsInQta() ? (r = ModelManager_1.ModelManager.QtaModel?.GetQtaConfig(t)
                ?.Priority ?? 0, (o = this.nx?.QtaPriority ?? 0) < r && this.nx ? this.StopCurrentQta() : s =
                r < o && this.nx ? "当前存在优先级更高的执行中的Qta, 无法开始新的Qta" : "当前存在执行中的Qta, 无法开始新的Qta") : this.qOC && (s =
                "Qta预加载中, 无法开始新的Qta"), !s) {
            if (ModelManager_1.ModelManager.GameModeModel.IsMulti)
                if ((ModelManager_1.ModelManager.QtaModel?.GetQtaConfig(t))
                    ?.AutonomousOnly) {
                    var r = a?.EntityHandle?.Entity?.GetComponent(3);
                    if (r && !r.IsMyRoleAndCtrlByMe()) return void QtaLog_1.QtaLog.Info(this.nx,
                        "Qta开始失败, 配置了仅主控端可执行", ["qtaId", t])
                } var o = a?.EntityHandle?.Entity?.GetComponent(44),
                r = (o && !a.FromSkill && (a.FromSkill = o.CurrentSkill?.SkillId ?? 0), ModelManager_1
                    .ModelManager.QtaModel?.CreateQtaContext(t, e, i, a));
            return r && this.OOC(r) ? r : void 0
        }
        QtaLog_1.QtaLog.Info(this.nx, s)
    }
    static OOC(a) {
        QtaLog_1.QtaLog.Info(a, "Qta开始"), ModelManager_1.ModelManager.QtaModel?.SetCurrentQta(a);
        const s = a.QtaId,
            r = (this.GOC = !0, this.nx = a, this.FOC.SetQtaContext(a), ModelManager_1.ModelManager.QtaModel
                ?.GetQtaItemName(s));
        this.V3C([s], a.HandleId)
            .then(t => {
                var e = this.GOC && this.nx?.HandleId === a.HandleId;
                if (e) {
                    if (t) {
                        var i = this.NOC.get(s);
                        if (i) return a.Resource = ModelManager_1.ModelManager.QtaModel?.GetQtaPromptObj(s),
                            a.UiActor = i.GetRootActor(), a.OnResourceReady(), i.SetQtaContext(a), i
                            .PlayQtaStart(), a.OnQtaReady(), void this.FOC.PlayEffect(0, a.HandleId);
                        if (a.IsQtaView()) return a.Resource = ModelManager_1.ModelManager.QtaModel
                            ?.GetQtaPromptObj(s), a.OnResourceReady(), a.OnQtaReady(), void this.FOC
                            .PlayEffect(0, a.HandleId);
                        if (a.IsNoUi()) return a.Resource = ModelManager_1.ModelManager.QtaModel
                            ?.GetQtaPromptObj(s), a.OnResourceReady(), a.OnQtaReady(), void this.FOC
                            .PlayEffect(0, a.HandleId)
                    }
                    QtaLog_1.QtaLog.Info(a, "Qta加载失败, 停止当前Qta", ["ItemName", r], ["Success", t]), this.VOC()
                } else QtaLog_1.QtaLog.Info(a, "Qta预加载完成后, Qta已结束或已过期", ["IsInQta", this.GOC], [
                        "isQtaValid", e
                    ], ["itemName", r]), (i = this.NOC.get(s)) && !i.IsDestroyOrDestroying && i.Destroy(),
                    this.NOC.delete(s), ModelManager_1.ModelManager.QtaModel?.ClearPreloadCache(s)
            });
        var t = a.Config;
        return t && (t.BaseConfig.IsBlockFightInput && this.kfc("QtaView"), this.FOC.PlayEffect(0, a.HandleId),
                this.FOC.StartUiEffect(t.BaseConfig), this.SetQtaTimeDilation(t.BaseConfig.TimeDilation)),
            InputManager_1.InputManager.PauseImmersiveMouseMode("Qta"), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.QtaStart, this.nx.HandleId), !0
    }
    static SetExpiredTimer(t) {
        this.Md_();
        var e = t.IsPermanent ? MAX_EXPIRED_TIME : t.Duration + EXTRA_EXPIRED_TIME;
        this.Ed_ = TimerSystem_1.TimerSystem.Delay(() => {
            t.IsSuccess() ? t.SetQtaResult(2) : this.VOC()
        }, MathUtils_1.MathUtils.Clamp(e, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME))
    }
    static EnableExternalConditionMet(t, e) {
        t === this.nx?.HandleId && this.nx?.EnableExternalConditionMet(e)
    }
    static OnExternalConditionMet(t, e) {
        t === this.nx?.HandleId && this.nx?.OnExternalConditionMet(e)
    }
    static GetCurrentQtaHandleId() {
        return void 0 !== this.nx ? this.nx.HandleId : -1
    }
    static ResolveQta(t) {
        t === this.nx?.HandleId && (this.nx?.OnPreEndQta(), this.nx) && this.VOC()
    }
    static StopQta(t, e = !1) {
        t === this.nx?.HandleId && this.VOC(e)
    }
    static StopQtaByResult(t) {
        this.nx && (this.nx.SetQtaResult(t), this.VOC())
    }
    static StopCurrentQta() {
        void 0 !== this.nx && this.VOC()
    }
    static VOC(t = !1) {
        QtaLog_1.QtaLog.Info(this.nx, "Qta结束", ["ig", t]), this.ResetQtaTimeDilation(), this.nx?.QtaViewName &&
            (e = this.nx.QtaViewName, UiManager_1.UiManager.IsViewShow(e)) && UiManager_1.UiManager.CloseView(
            e);
        var e = this.nx?.GetConfig(),
            i = (e && this.nx.IsEnd() && !t && (e = this.nx.ResultType, this.FOC.PlayEffectByResult(e, this.nx
                    .HandleId), t = this.nx.ExtraParams, !0 === this.nx.Config?.EndActiveSkill && 0 !== t
                ?.FromSkill && (i = t.EntityHandle?.Entity?.GetComponent(44)) && i.EndSkill(t.FromSkill,
                    "Qta:结束掉激活Qta时的技能"), i = this.nx.GetResultActions(e)) && t?.EntityHandle?.Entity && (
                QtaLog_1.QtaLog.Info(this.nx, "Qta结束动作", ["ret", e]), e =
                `Qta结束时执行的动作 qtaId:${this.nx?.QtaId} ret:` + this.nx?.ResultType, BattleQteContext_1
                .BattleQteContext.HandleActionTest(i, t.EntityHandle.Entity, t.MessageId, e)), this.nx);
        InputManager_1.InputManager.ResumeImmersiveMouseMode("Qta"), ModelManager_1.ModelManager.QtaModel
            ?.ClearQtaHandleId(), this.ClearQta(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .QtaEnd, i?.HandleId)
    }
    static PauseQta(t) {
        this.nx && t === this.nx.HandleId && this.Ed_ && !this.Ed_.IsPause() && this.Ed_.Pause()
    }
    static ResumeQta(t) {
        this.nx && t === this.nx.HandleId && (this.Ed_ && this.Ed_.IsPause() && this.Ed_.Resume(), this
            .SetQtaTimeDilation(this.nx.Config.BaseConfig.TimeDilation), this.QY1())
    }
    static IsInQta() {
        return this.GOC
    }
    static IsPreloading() {
        return this.qOC
    }
    static PlayEffect(t, e) {
        this.FOC.PlayEffect(t, e)
    }
    static StopEffect(t) {
        this.FOC.StopEffect(t)
    }
    static OnQtaMoment(t, e) {
        this.nx && t === this.nx.HandleId && (t = this.NOC.get(this.nx.QtaId)) && t.OnQtaMoment(e)
    }
    static ClearQta() {
        this.Dfc(), this.Md_(), this.FOC.RemoveEffect(), this.GOC = !1, this.qOC = !1, this.HOC = !1, this.nx
            ?.Clear(), this.nx = void 0, this.ClearPreloadQtaRes()
    }
    static Md_() {
        this.Ed_ && TimerSystem_1.TimerSystem.Remove(this.Ed_), this.Ed_ = void 0
    }
    static SetQtaTimeDilation(t) {
        !this.IsInQta() || ModelManager_1.ModelManager.GameModeModel?.IsMulti || 0 === t || ModelManager_1
            .ModelManager.TeleportModel?.IsTeleport || 0 !== Time_1.Time.TimeDilation && (this.HOC = !0,
                GameModeController_1.GameModeController.SetTimeDilation(t))
    }
    static ResetQtaTimeDilation() {
        this.HOC && (this.HOC = !1, GameModeController_1.GameModeController.SetTimeDilation(1))
    }
    static async V3C(t, e = -1, i) {
        var a = this.nx;
        if (0 !== t.length) {
            if (a && e !== a.HandleId) return !1;
            this.qOC = !0;
            var s = [],
                r = [];
            for (const M of t) ModelManager_1.ModelManager.QtaModel?.GetQtaDa(M, r);
            if (0 < r.length)
                for (const Q of r) {
                    var o = new Promise(i => {
                        ResourceSystem_1.ResourceSystem.LoadAsync(Q, UE.PrimaryDataAsset, (t, e) => {
                            i(void 0 !== t)
                        }, 103)
                    });
                    s.push(o)
                }
            await Promise.allSettled(s);
            var n = [];
            for (const d of t) {
                var h, _ = ModelManager_1.ModelManager.QtaModel?.GetQtaItemName(d);
                _ ? (h = defQtaItemClasses.get(_)) ? (h = new h) && (h.SetPreloadQta(d), this.NOC.set(d, h), n
                    .push(h.CreateByResourceIdAsync(_))) : QtaLog_1.QtaLog.Error(a, "Qta预加载 缺少界面Class", [
                    "itemName", _
                ]) : (h = ModelManager_1.ModelManager.QtaModel?.GetQtaViewName(d)) && (a.QtaViewName = h ??
                    "", _ = {
                        QtaHandleId: a.HandleId,
                        FinishCallback: (t, e) => {
                            QtaController.StopQtaByResult(e)
                        }
                    }, UiManager_1.UiManager.IsViewShow(h) ? UiManager_1.UiManager.GetViewByName(h)
                    ?.SetQtaParam(_) : await UiManager_1.UiManager.OpenViewAsync(h, _))
            }
            await Promise.allSettled(n);
            var l = [];
            for (const m of t)
                for (const v of ModelManager_1.ModelManager.QtaModel.LoadQtaResource(m)) l.push(v);
            await Promise.all(l), QtaLog_1.QtaLog.Info(a, "Qta预加载 全部完成", ["qtaIdList", t]), this.qOC = !1
        }
        return !0
    }
    static ClearPreloadQtaRes() {
        for (const t of this.NOC.values()) t.IsDestroyOrDestroying || t.Destroy();
        this.NOC.clear(), ModelManager_1.ModelManager.QtaModel?.ClearPreloadCache()
    }
    static kfc(t) {
        this.fk1 || (this.fk1 = t, ModelManager_1.ModelManager.InputDistributeModel
            ?.PreventIgnoredActionRelease(!0, t), ModelManager_1.ModelManager.InputDistributeModel
            ?.AddNotAllowFightInputViewName(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnAddNotAllowFightInputViewName))
    }
    static Dfc() {
        this.fk1 && (ModelManager_1.ModelManager.InputDistributeModel?.PreventIgnoredActionRelease(!1, this
            .fk1), ModelManager_1.ModelManager.InputDistributeModel?.RemoveNotAllowFightInputViewName(this
                .fk1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRemoveNotAllowFightInputViewName), this.fk1 = void 0)
    }
    static QY1() {
        !this.fk1 || ModelManager_1.ModelManager.InputDistributeModel?.HasNotAllowFightInputViewIsOpen(this
            .fk1) || (ModelManager_1.ModelManager.InputDistributeModel?.AddNotAllowFightInputViewName(this.fk1),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddNotAllowFightInputViewName))
    }
}
exports.QtaController = QtaController, (_a = QtaController)
    .nx = void 0, QtaController.GOC = !1, QtaController.Ed_ = void 0, QtaController.qOC = !1, QtaController.NOC =
    new Map, QtaController.fk1 = void 0, QtaController.HOC = !1, QtaController.FOC = new QtaPromptPlayer_1
    .QtaPromptPlayer, QtaController.qsm = () => {
        _a.IsInQta() && _a.StopCurrentQta()
    }, QtaController.Ilt = () => {
        _a.IsInQta() && _a.nx?.IsActive() && _a.nx?.IsPending() && _a.SetQtaTimeDilation(_a.nx.Config.BaseConfig
            .TimeDilation)
    };
//# sourceMappingURL=QtaController.js.map
