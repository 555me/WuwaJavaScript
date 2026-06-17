"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteController = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    InputManager_1 = require("../../../Ui/Input/InputManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GameModeController_1 = require("../../../World/Controller/GameModeController"),
    CommonQteGroupContext_1 = require("./CommonQteGroupContext"),
    EXTRA_EXPIRED_TIME = 5e3,
    MAX_EXPIRED_TIME = 6e4;
class CommonQteController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt), !0
    }
    static OnLeaveLevel() {
        return this.qFt(), !0
    }
    static OnChangeMode() {
        return this.qFt(), !0
    }
    static RecoverTimeDilationAfterTeleport() {
        this.IsInQte() && this.nx?.IsActive() && this.nx?.IsPending() && (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("CommonQte", 67, "传送状态结束, 尝试恢复Qte时停", ["QteId", this.nx.QteId]), this.SetQteTimeDilation(
                this.nx.Config.BaseConfig.TimeDilation))
    }
    static qFt() {
        this.IsInQte() && this.ResetQteTimeDilation(), this.ClearQte()
    }
    static StartQte(t, e = void 0, i = void 0, o = 0, s = void 0) {
        let r = void 0;
        if (this.IsInQte() ? r = "当前存在执行中的Qte, 无法开始新的Qte" : this.wfc && (r = "Qte预加载中, 无法开始新的Qte"), r) Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, r, ["HandleId", this.nx?.HandleId], ["QteId", t],
                ["Source", o]);
        else {
            e = ModelManager_1.ModelManager.CommonQteModel?.CreateQteContext(t, e, i, o, s);
            if (e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte开始", ["HandleId", e
                .HandleId
            ], ["QteId", t], ["Source", o]), this.elc(e) ? e : void 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte开始失败, 获取context为空", ["QteId", t])
        }
    }
    static elc(o) {
        ModelManager_1.ModelManager.CommonQteModel?.SetCurrentCommonQte(o);
        const s = o.QteId,
            r = (this.zEl = !0, this.nx = o, ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteViewName(
                s));
        let a = void 0;
        r || (a = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteItemName(s)), this.PreloadQteRes([s],
                o.HandleId)
            .then(t => {
                var e = this.zEl && this.nx?.HandleId === o.HandleId;
                if (e) {
                    if (t)
                        if (a) {
                            var i = this.NXu.get(s);
                            if (i) return o.Resource = ModelManager_1.ModelManager.CommonQteModel
                                ?.GetQteResource(s), o.UiActor = i.GetRootActor(), i.SetQteContext(o),
                                void this.NXu?.delete(s)
                        } else if (r) {
                        var i = this.sS1.get(r);
                        if (i) return o.Resource = ModelManager_1.ModelManager.CommonQteModel
                            ?.GetQteResource(s), i.SetQteContext(o), void this.sS1?.delete(r)
                    }
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "Qte加载失败, 停止当前Qte", [
                        "HandleId", o.HandleId
                    ], ["QteId", o.QteId], ["ViewName", r], ["ItemName", a], ["Success", t]), this.JEl()
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "Qte预加载完成后, Qte已结束或已过期", [
                        "HandleId", o.HandleId
                    ], ["CurrentQteHandleId", this.nx?.HandleId], ["QteId", o.QteId], ["CurrentQteId",
                        this.nx?.QteId
                    ], ["IsInQte", this.zEl], ["IsQteValid", e], ["ViewName", r], ["ItemName", a]), a && ((
                            i = this.NXu.get(s)) && !i.IsDestroyOrDestroying && i.Destroy(), this.NXu
                        .delete(s)), r && (UiManager_1.UiManager.CloseView(r), this.sS1.delete(r)),
                    ModelManager_1.ModelManager.CommonQteModel?.ClearPreloadCache(s)
            });
        var t = o.Config;
        return t && (t.ExtraConfig.IsBlockFightInput && this.kfc("CommonQteView"), this.PlayQteAudio(t
                .AudioConfig.AudioEventStart), this.AddExtraEffect(t.ExtraConfig), this.SetQteTimeDilation(t
                .BaseConfig.TimeDilation)), InputManager_1.InputManager.PauseImmersiveMouseMode("Qte"),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CommonQteStart, this.nx.HandleId), !0
    }
    static StartQteGroup(t, e = void 0, i = void 0, o = 0, s = void 0) {
        let r = void 0;
        if (this.IsInQte() ? r = "当前存在执行中的Qte, 无法开始新的Qte" : this.wfc && (r = "Qte预加载中, 无法开始新的Qte"), r) Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, r, ["HandleId", this.nx?.HandleId], ["QteGroupId",
                t
            ], ["Source", o]);
        else {
            e = ModelManager_1.ModelManager.CommonQteModel?.CreateQteGroupContext(t, e, i, o, s);
            if (e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QteGroup开始", [
                "HandleId", e.HandleId
            ], ["QteGroupId", e.QteGroupId], ["Source", o]), this.Had(e) ? e : void 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QteGroup开始失败, 获取context为空", [
                "QteGroupId", t
            ])
        }
    }
    static Had(r) {
        const a = r.ContextMap;
        if (!a || 0 === a.size) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
            "QteGroup中不存在Context", ["HandleId", r.HandleId], ["QteGroupId", r.QteId]), !1;
        ModelManager_1.ModelManager.CommonQteModel?.SetCurrentCommonQte(r), this.zEl = !0, this.nx = r, this
            .PreloadQteRes([...a.keys()], r.HandleId, !0)
            .then(t => {
                let e = !0;
                if (t)
                    for (var [i, o] of a.entries()) {
                        var s;
                        ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteItemName(i) ? (s = this.NXu
                            ?.get(i)) ? (o.Resource = ModelManager_1.ModelManager.CommonQteModel
                            ?.GetQteResource(i), o.UiActor = s.GetRootActor(), s.SetQteContext(o), this
                            .NXu?.delete(i)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte",
                            67, "找不到对应的Item UI", ["QteId", i]), e = !1) : (Log_1.Log.CheckDebug() &&
                            Log_1.Log.Debug("CommonQte", 67, "找不到对应的ItemName", ["QteId", i]), e = !1)
                    } else e = !1;
                e || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte组预加载失败, 停止当前Qte", [
                    "HandleId", r.HandleId
                ], ["QteGroupId", r.QteId], ["Success", t]), this.JEl())
            });
        var t = r.GetConfig();
        return t && (t.ExtraConfig.IsBlockFightInput && this.kfc("CommonQteView"), this.PlayQteAudio(t
                .AudioConfig.AudioEventStart), this.AddExtraEffect(t.ExtraConfig)), this.SetQteTimeDilation(r
                .GroupConfig.TimeDilation), InputManager_1.InputManager.PauseImmersiveMouseMode("Qte"),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CommonQteStart, this.nx.HandleId), !0
    }
    static SetExpiredTimer(t) {
        var e;
        2 !== t.Source && 3 !== t.Source && (this.Md_(), e = t.IsPermanent ? MAX_EXPIRED_TIME : t.Duration +
            EXTRA_EXPIRED_TIME, this.Ed_ = TimerSystem_1.TimerSystem.Delay(() => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte超时, 强制结束", ["HandleId",
                    t.HandleId
                ], ["QteId", t.QteId]), t.IsFail() ? this.JEl() : t.QteFail()
            }, MathUtils_1.MathUtils.Clamp(e, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))
    }
    static StopQte(t) {
        t === this.nx?.HandleId && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "停止QTE", [
            "HandleId", this.nx?.HandleId
        ], ["QteId", this.nx?.QteId]), this.JEl())
    }
    static StopCurrentQte() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "停止当前QTE", ["HandleId", this.nx?.HandleId], [
            "QteId", this.nx?.QteId
        ]), this.JEl()
    }
    static WaitQteEnd(t) {
        t === this.nx?.HandleId && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "等待结束QTE", [
            "HandleId", this.nx?.HandleId
        ], ["QteId", this.nx?.QteId]), this.ilu())
    }
    static ilu() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 39, "通用Qte等待结束", ["HandleId", this.nx?.HandleId],
                ["QteId", this.nx?.QteId], ["State", this.nx?.State]), this.nx?.Config && this.nx
            .IsPendingSuccess() && this.PlayQteAudio(this.nx.Config.AudioConfig.AudioEventPendingSuccess)
    }
    static JEl() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte结束", ["HandleId", this.nx?.HandleId], [
            "QteId", this.nx?.QteId
        ], ["State", this.nx?.State]), this.ResetQteTimeDilation();
        var t = this.nx?.GetConfig();
        if (t && (this.nx?.IsSuccess() ? this.PlayQteAudio(t.AudioConfig.AudioEventSuccess) : this.nx
            ?.IsFail() && this.PlayQteAudio(t.AudioConfig.AudioEventFail)), InputManager_1.InputManager
            .ResumeImmersiveMouseMode("Qte"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .CommonQteEnd, this.nx?.HandleId), ModelManager_1.ModelManager.CommonQteModel
            ?.ClearQteHandleId(), this.nx instanceof CommonQteGroupContext_1.CommonQteGroupContext) {
            t = this.nx.ContextMap;
            if (t)
                for (const e of t.values()) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .CommonQteEnd, e.HandleId), ModelManager_1.ModelManager.CommonQteModel
                    ?.ClearQteHandleId(e.HandleId)
        }
        this.ClearQte()
    }
    static PauseQte(t) {
        this.nx && t === this.nx.HandleId && this.Ed_ && !this.Ed_.IsPause() && this.Ed_.Pause()
    }
    static ResumeQte(t) {
        this.nx && t === this.nx.HandleId && (this.Ed_ && this.Ed_.IsPause() && this.Ed_.Resume(), this
            .SetQteTimeDilation(this.nx.Config.BaseConfig.TimeDilation), this.QY1())
    }
    static IsInQte() {
        return this.zEl
    }
    static IsPreloading() {
        return this.wfc
    }
    static ClearQte() {
        this.Dfc(), this.RemoveExtraEffect(), this.Md_(), this.zEl = !1, this.wfc = !1, this.yVu = !1, this.nx
            ?.Clear(), this.nx = void 0, this.ClearPreloadQteRes()
    }
    static Md_() {
        this.Ed_ && TimerSystem_1.TimerSystem.Remove(this.Ed_), this.Ed_ = void 0
    }
    static SetQteTimeDilation(t) {
        !this.IsInQte() || ModelManager_1.ModelManager.GameModeModel?.IsMulti || (0 === t ? Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte时停系数不能为0") : ModelManager_1.ModelManager
            .TeleportModel?.IsTeleport ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                "当前处于传送状态, 无法设置Qte时停") : 0 !== Time_1.Time.TimeDilation && (this.yVu = !0,
                GameModeController_1.GameModeController.SetTimeDilation(t)))
    }
    static ResetQteTimeDilation() {
        this.yVu && (this.yVu = !1, GameModeController_1.GameModeController.SetTimeDilation(1))
    }
    static AddExtraEffect(e) {
        if (e.HideAllBattleUi) this.SIl = !0, ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .HideBattleView(6, [20]);
        else {
            this.SIl = !1;
            var i = e.HideUIElement.Num();
            if (0 < i) {
                var o = [];
                for (let t = 0; t < i; t++) o.push(e.HideUIElement.Get(t));
                ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(6, o, !1), this.yIl =
                    o
            } else this.yIl = void 0
        }
    }
    static RemoveExtraEffect() {
        var t;
        this.SIl ? (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(6), this.SIl = !1) :
            (t = this.yIl) && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(6, t,
                !0), this.yIl = void 0), this.Tod(), this.bod()
    }
    static Tod() {
        this.Rod && (TimerSystem_1.TimerSystem.Remove(this.Rod), this.Rod = void 0), this.wod && (
            ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
            .EndScreenEffect(this.wod), this.wod = void 0), -1 !== this.Lod && (EffectSystem_1.EffectSystem
            .StopEffectById(this.Lod, "[CommonQteController.RemoveScreenEffect]", !0), this.Lod = -1)
    }
    static bod(t = !0) {
        this.Pod && (TimerSystem_1.TimerSystem.Remove(this.Pod), this.Pod = void 0), this.pYi && (Global_1
            .Global.CharacterCameraManager.StopCameraShake(this.pYi, t), this.pYi = void 0)
    }
    static PlayScreenEffect() {
        if (this.nx && !this.IsPlayingScreenEffect()) {
            const i = this.nx.Resource?.ScreenEffect1;
            var t, e;
            i ? (this.Aod = 1, this.wod = i, ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
                .PlayScreenEffect(i), 0 === i.Loop && (t = (i.Start + i.End) * TimeUtil_1.TimeUtil
                    .InverseMillisecond, this.Rod = TimerSystem_1.TimerSystem.Delay(() => {
                        ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
                            .EndScreenEffect(i), this.wod = void 0, this.Rod = void 0
                    }, MathUtils_1.MathUtils.Clamp(t, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))) : (
                t = this.nx.Resource?.ScreenEffect2) && (e = ModelManager_1.ModelManager.CommonQteModel
                ?.GetQteScreenEffectPath(this.nx.QteId, 2)) && (this.Aod = 2, this.Lod = EffectSystem_1
                .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Transform_1.Transform.Create()
                    .ToUeTransform(), e, "[CommonQteController.PlayScreenEffect]", void 0, 3, void 0), 0 ===
                t.LoopTime) && (e = (t.StartTime + t.EndTime) * TimeUtil_1.TimeUtil.InverseMillisecond, this
                .Rod = TimerSystem_1.TimerSystem.Delay(() => {
                    EffectSystem_1.EffectSystem.StopEffectById(this.Lod,
                            "[CommonQteController.ScreenEffectTimer]", !0), this.Lod = -1, this.Rod =
                        void 0
                }, MathUtils_1.MathUtils.Clamp(e, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))
        }
    }
    static IsPlayingScreenEffect() {
        return 1 === this.Aod ? void 0 !== this.wod : 2 === this.Aod && -1 !== this.Lod
    }
    static PlayCameraShake() {
        var t;
        this.nx && !this.pYi && (t = this.nx.Resource?.CameraShake) && (this.pYi = Global_1.Global
            .CharacterCameraManager.StartMatineeCameraShake(t), this.pYi) && (t = this.pYi
            .OscillatorTimeRemaining * TimeUtil_1.TimeUtil.InverseMillisecond, this.Pod = TimerSystem_1
            .TimerSystem.Delay(() => {
                Global_1.Global.CharacterCameraManager.StopCameraShake(this.pYi, !1), this.pYi = void 0,
                    this.Pod = void 0
            }, MathUtils_1.MathUtils.Clamp(t, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))
    }
    static PlayGamepadShake() {
        var t;
        this.nx && (t = this.nx.Resource?.GamepadShake) && this.nx.Type && ControllerHolder_1.ControllerHolder
            .GamepadController.TriggerGamepadShakeByQte(this.nx.Type, t)
    }
    static StopGamepadShake() {
        var t;
        this.nx && (t = this.nx.Resource?.GamepadShake) && this.nx.Type && ControllerHolder_1.ControllerHolder
            .GamepadController.StopQteGamepadShake(this.nx.Type, t)
    }
    static PlayExtraEffect(t) {
        this.nx && t === this.nx.HandleId && (this.PlayScreenEffect(), this.PlayCameraShake(), this
            .PlayGamepadShake())
    }
    static StopExtraEffect(t) {
        this.nx && t === this.nx.HandleId && (this.Tod(), this.bod(!1), this.StopGamepadShake())
    }
    static PlayQteAudio(t, e) {
        return (t = t && (0, AudioSystem_1.parseAudioEventPath)(t.ToAssetPathName())) ? e ? AudioSystem_1
            .AudioSystem.PostEvent(t, e) : AudioSystem_1.AudioSystem.PostEvent(t) : AudioSystem_1
            .INVALID_AUDIO_EVENT_VALUE
    }
    static SeekAudio(t, e, i, o) {
        e && (e = (0, AudioSystem_1.parseAudioEventPath)(e.ToAssetPathName())) && AudioSystem_1.AudioSystem
            .SeekOnEvent(e, t, {
                Actor: i,
                Handle: o
            })
    }
    static StopQteAudio(t, e) {
        t !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && AudioSystem_1.AudioSystem.ExecuteAction(t, 0, {
            TransitionDuration: e
        })
    }
    static async PreloadQteRes(t, e = -1, i = !1) {
        if (0 === t.length) Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte预加载列表为空, 不需要预加载");
        else {
            if (this.nx && e !== this.nx.HandleId) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte",
                67, "通用Qte预加载失败, 当前有正在进行的Qte", ["HandleId", this.nx.HandleId], ["PreloadHandleId", e], [
                    "qteIdList", t
                ]), !1;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "通用Qte预加载开始", ["HandleId", this.nx
                ?.HandleId
            ], ["qteIdList", t]), this.wfc = !0;
            var o = new Set,
                s = new Map;
            for (const c of t) {
                var r = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteViewName(c);
                let t = void 0;
                r || (t = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteItemName(c)), r && !i ? o.add(
                    r) : t && s.set(c, t)
            }
            var a = Array.from(o),
                n = [];
            for (const M of a)(UiManager_1.UiManager.IsViewOpen(M) || UiManager_1.UiManager.IsViewHide(M)) && n
                .push(UiManager_1.UiManager.CloseViewAsync(M));
            await Promise.allSettled(n);
            var h = Info_1.Info.IsBuildDevelopmentOrDebug,
                m = [];
            for (const u of a) m.push(UiManager_1.UiManager.OpenViewAsync(u));
            var _ = await Promise.allSettled(m);
            for (let t = 0; t < _.length; t++) {
                var l = a[t],
                    d = _[t];
                "fulfilled" === d.status && void 0 !== d.value && void 0 !== l && (d = d.value, this.sS1.set(l,
                    UiManager_1.UiManager.GetView(d)), h) && (this.CommonQteViewMapDebug || (this
                    .CommonQteViewMapDebug = new Map), this.CommonQteViewMapDebug.set(l, UiManager_1
                    .UiManager.GetView(d)))
            }
            var Q, C, v = [];
            for ([Q, C] of s.entries()) {
                var f = ModelManager_1.ModelManager.CommonQteModel?.CreateCommonQteItem(C);
                f && (f.SetPreloadQte(Q), this.NXu.set(Q, f), v.push(f.CreateByResourceIdAsync(C)), h) && (this
                    .CommonQteItemMapDebug || (this.CommonQteItemMapDebug = new Map), this
                    .CommonQteItemMapDebug.set(Q, f))
            }
            await Promise.allSettled(v), Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67,
                "通用Qte预加载界面完成", ["HandleId", this.nx?.HandleId], ["qteIdList", t]);
            var g = [];
            for (const S of t)
                for (const I of ModelManager_1.ModelManager.CommonQteModel.LoadQteResource(S)) g.push(I);
            await Promise.all(g), Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "通用Qte预加载全部完成", [
                "HandleId", this.nx?.HandleId
            ], ["qteIdList", t]), this.wfc = !1
        }
        return !0
    }
    static ClearPreloadQteRes() {
        if (this.sS1)
            for (var [t] of this.sS1) UiManager_1.UiManager.CloseView(t);
        if (this.sS1.clear(), this.NXu)
            for (const e of this.NXu.values()) e.IsDestroyOrDestroying || e.Destroy();
        this.NXu.clear(), ModelManager_1.ModelManager.CommonQteModel?.ClearPreloadCache(), this
            .CommonQteItemMapDebug?.clear(), this.CommonQteViewMapDebug?.clear()
    }
    static kfc(t) {
        this.fk1 || (this.fk1 = t, ModelManager_1.ModelManager.InputDistributeModel
            ?.AddNotAllowFightInputViewName(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnAddNotAllowFightInputViewName))
    }
    static Dfc() {
        this.fk1 && (ModelManager_1.ModelManager.InputDistributeModel?.RemoveNotAllowFightInputViewName(this
            .fk1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnRemoveNotAllowFightInputViewName), this.fk1 = void 0)
    }
    static QY1() {
        !this.fk1 || ModelManager_1.ModelManager.InputDistributeModel?.HasNotAllowFightInputViewIsOpen(this
            .fk1) || (ModelManager_1.ModelManager.InputDistributeModel?.AddNotAllowFightInputViewName(this.fk1),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddNotAllowFightInputViewName))
    }
}
exports.CommonQteController = CommonQteController, (_a = CommonQteController)
    .nx = void 0, CommonQteController.zEl = !1, CommonQteController.SIl = !1, CommonQteController.yIl = void 0,
    CommonQteController.Ed_ = void 0, CommonQteController.wfc = !1, CommonQteController.sS1 = new Map,
    CommonQteController.NXu = new Map, CommonQteController.fk1 = void 0, CommonQteController.yVu = !1,
    CommonQteController.Aod = 0, CommonQteController.wod = void 0, CommonQteController.Lod = -1, CommonQteController
    .Rod = void 0, CommonQteController.pYi = void 0, CommonQteController.Pod = void 0, CommonQteController
    .CommonQteViewMapDebug = void 0, CommonQteController.CommonQteItemMapDebug = void 0, CommonQteController.Ilt =
() => {
        _a.IsInQte() && _a.nx?.IsActive() && _a.nx?.IsPending() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "CommonQte", 67, "传送状态结束, 尝试恢复Qte时停", ["QteId", _a.nx.QteId]), _a.SetQteTimeDilation(_a.nx.Config
            .BaseConfig.TimeDilation))
    };
//# sourceMappingURL=CommonQteController.js.map
