"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotBlendController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    CustomMovementDefine_1 = require("../../NewWorld/Character/Common/Component/Move/CustomMovementDefine"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    SequenceDefine_1 = require("./Sequence/SequenceDefine"),
    BLEND_IN = .1,
    BLEND_OUT = .1,
    blendMonitorActions = [InputMappingsDefine_1.actionMappings.跳跃, InputMappingsDefine_1.actionMappings.攀爬,
        InputMappingsDefine_1.actionMappings.走跑切换, InputMappingsDefine_1.actionMappings.闪避, InputMappingsDefine_1
        .actionMappings.下降, InputMappingsDefine_1.actionMappings.攻击, InputMappingsDefine_1.actionMappings.技能1,
        InputMappingsDefine_1.actionMappings.幻象1, InputMappingsDefine_1.actionMappings.大招, InputMappingsDefine_1
        .actionMappings.幻象2, InputMappingsDefine_1.actionMappings.切换角色1, InputMappingsDefine_1.actionMappings.切换角色2,
        InputMappingsDefine_1.actionMappings.切换角色3, InputMappingsDefine_1.actionMappings.切换角色4, InputMappingsDefine_1
        .actionMappings.通用交互, InputMappingsDefine_1.actionMappings.切换交互, InputMappingsDefine_1.actionMappings.环境特性,
        InputMappingsDefine_1.actionMappings.锁定目标, InputMappingsDefine_1.actionMappings.瞄准
    ],
    blendMonitorAxes = [InputMappingsDefine_1.axisMappings.MoveForward, InputMappingsDefine_1.axisMappings.MoveRight];
class PlotBlendController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] PlotBlendController 初始化"), !0
    }
    static OnClear() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] PlotBlendController 清理"),
            ModelManager_1.ModelManager.PlotModel.IsBlendProcessing = !1, this._2g(), this.gZg(), this.u2g =
            void 0, this.iZg = void 0, this._Vg = !1, this.c2g.clear();
        for (var [e, t] of this.d2g) t.SetResult(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7,
            "[PlotBlend] 取消预加载Promise", ["path", e]);
        return this.d2g.clear(), !0
    }
    static OnTick(e) {
        ModelManager_1.ModelManager.PlotModel.IsBlendProcessing
    }
    static OnAfterTick(e) {}
    static OnLeaveLevel() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[PlotBlend] PlotBlendController 离开关卡"),
            ModelManager_1.ModelManager.PlotModel.IsBlendProcessing = !1, this._2g(), this.gZg(), this.u2g =
            void 0, this.iZg = void 0, this._Vg = !1, this.c2g.clear(), this.d2g.clear(), !0
    }
    static OnChangeMode() {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[PlotBlend] PlotBlendController 改变模式"), !0
    }
    static SetupInfo(e, t) {
        this.u2g = e, this.iZg = t, this._Vg = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                "[PlotBlend] 开始预加载Blend资源", ["target", e.Target.Type]), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Plot", 7, "[PlotBlend] Blend资源类型", ["blendType", e.BlendType.Type]);
        var o = e.BlendType;
        switch (o.Type) {
            case "SetStateMachine":
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 状态机Blend资源预加载完成");
                break;
            case "AnimSequence":
                this.m2g(o);
                break;
            default:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[PlotBlend] SetupInfo: 未知的BlendType")
        }
    }
    static m2g(e) {
        const t = e.AnimSequence;
        if (this.c2g.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 动画资源已在缓存中", [
            "path", t
        ]);
        else if (this.d2g.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 动画资源正在预加载中",
            ["path", t]);
        else {
            const o = new CustomPromise_1.CustomPromise;
            this.d2g.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 开始预加载动画资源", [
                "path", t
            ]), ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimSequence, e => {
                e ? (this.c2g.set(t, e), o.SetResult(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Plot", 7, "[PlotBlend] 动画资源预加载成功", ["path", t])) : (o.SetResult(!1), Log_1.Log
                    .CheckWarn() && Log_1.Log.Warn("Plot", 7, "[PlotBlend] 动画资源预加载失败", ["path", t]))
            })
        }
    }
    static f2g(e, t, o) {
        if (t) {
            var n, l, i = e.GetComponent(192);
            switch (o) {
                case "CombatIdle":
                    t.EnterBattleIdle(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                        "[PlotBlend] 执行动画状态机Blend为CombatIdle");
                    break;
                case "Fall":
                    i?.ActorComp && i.ActorComp.Actor.KuroSetMovementMode({
                        Mode: 3,
                        Context: "[PlotBlendController.ExecuteStateMachineBlend.Fall]"
                    }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                        "[PlotBlend] 执行动画状态机Blend为Fall");
                    break;
                case "Slide":
                    i?.ActorComp && (i.ActorComp.Actor.KuroSetMovementMode({
                                Mode: 6,
                                CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SLIDE,
                                Context: "[PlotBlendController.ExecuteStateMachineBlend.Slide]"
                            }), e.GetComponent(189)
                            ?.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Slide)), Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 执行动画状态机Blend为Slide");
                    break;
                case "Run":
                    i?.MoveController && i.ActorComp && (l = i.ActorComp.ActorLocationProxy, n = i.ActorComp
                            .ActorForwardProxy, l = {
                                Position: Vector_1.Vector.Create(l.X + 100 * n.X, l.Y + 100 * n.Y, l.Z + 100 * n
                                    .Z),
                                MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Run,
                                CallbackList: [() => {
                                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                                        "[PlotBlend] Run移动到达目标点")
                                }]
                            }, i.MoveController.NavigateMoveToLocation(l)), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Plot", 7, "[PlotBlend] 执行动画状态机Blend为Run");
                    break;
                case "Walk":
                    i?.MoveController && i.ActorComp && (n = i.ActorComp.ActorLocationProxy, l = i.ActorComp
                            .ActorForwardProxy, n = Vector_1.Vector.Create(n.X + 100 * l.X, n.Y + 100 * l.Y, n
                                .Z + 100 * l.Z), e.GetComponent(189)
                            ?.MarkWalkOrRun(!0, !1), l = {
                                Position: n,
                                MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
                                CallbackList: [() => {
                                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                                        "[PlotBlend] Walk移动到达目标点")
                                }]
                            }, i.MoveController.NavigateMoveToLocation(l)), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Plot", 7, "[PlotBlend] 执行动画状态机Blend为Walk");
                    break;
                default:
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
                        "[PlotBlend] ExecuteStateMachineBlend: 未知的状态", ["state", o])
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
            "[PlotBlend] ExecuteStateMachineBlend: animComp不存在")
    }
    static g2g(e, t) {
        var o = t.AnimSequence,
            n = this.c2g.get(o);
        n ? e ? (e?.PlaySlotAnimation(n, SequenceDefine_1.DEFAULT_SEQ_SLOT, BLEND_IN), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Plot", 7, "[PlotBlend] 执行动画序列Blend", ["animation", o]), n = (e = n
                    .SequenceLength) + BLEND_OUT, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                    "[PlotBlend] 动画时长", ["duration", e], ["totalDuration", n]), void 0 !== this.CZg &&
                TimerSystem_1.TimerSystem.Remove(this.CZg), this.CZg = TimerSystem_1.TimerSystem.Delay(() => {
                    this.EndBlendOutSwitchPose(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
                        "[PlotBlend] 动画播放完成，IsBlendProcessing已设置为false")
                }, 1e3 * n), t.ProtectTime && 0 < t.ProtectTime ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Plot", 7, "[PlotBlend] 动画保护时间设置", ["protectTime", t.ProtectTime]), this.C2g = !0, this
                    .p2g = TimerSystem_1.TimerSystem.Delay(() => {
                        this.C2g = !1, this.p2g = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot",
                            7, "[PlotBlend] 动画保护时间结束，可以开始被输入打断")
                    }, 1e3 * t.ProtectTime)) : this.C2g = !1, this.BindInputActions(), this.BindInputAxes()) :
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
                "[PlotBlend] ExecuteAnimSequenceBlend: AnimInstance不存在") : Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Plot", 7, "[PlotBlend] ExecuteAnimSequenceBlend: 动画资源未预加载", ["path", o])
    }
    static async TryExecuteBlend(e) {
        if (this.iZg !== e || !this.iZg) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
            "[PlotBlend] TryExecuteBlend: 来源标识不匹配，调用EndBlendOutSwitchPose", ["triggerSourceId", this
                .iZg], ["currentSourceId", e]), this.EndBlendOutSwitchPose(), !1;
        if (ModelManager_1.ModelManager.PlotModel.IsBlendProcessing) return Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Plot", 7, "[PlotBlend] Blend 已在进行中，跳过新请求"), !1;
        if (!this.u2g) return !1;
        this._Vg = !0;
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
            "[PlotBlend] TryExecuteBlend: 当前角色不存在"), !1;
        var o = t.GetComponent(191),
            n = o?.MainAnimInstance;
        if (!n) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
            "[PlotBlend] TryExecuteBlend: animInstance不存在"), !1;
        ModelManager_1.ModelManager.PlotModel.IsBlendProcessing = !0;
        var l = this.u2g.BlendType;
        try {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[PlotBlend] 开始执行Blend操作", ["type", l.Type]),
                "AnimSequence" === l.Type) {
                var i = l.AnimSequence,
                    r = this.d2g.get(i);
                if (r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 等待动画资源预加载完成", [
                        "path", i
                    ]), await r.Promise), !this.c2g.has(i)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Plot", 7, "[PlotBlend] 动画资源预加载失败", ["path", i]), !1
            }
            switch (l.Type) {
                case "SetStateMachine":
                    this.f2g(t, o, l.State);
                    break;
                case "AnimSequence":
                    this.g2g(n, l);
                    break;
                default:
                    return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
                        "[PlotBlend] TryExecuteBlend: 未知的BlendType"), !1
            }
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[PlotBlend] Blend操作执行完成"), this.rZg(), !0
        } catch (e) {
            return Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[PlotBlend] TryExecuteBlend 执行失败", [
                "error", e
            ]), this.rZg(), !1
        } finally {
            "SetStateMachine" === l.Type && (ModelManager_1.ModelManager.PlotModel.IsBlendProcessing = !1)
        }
    }
    static EndBlendOutSwitchPose() {
        var e;
        ModelManager_1.ModelManager.PlotModel.IsBlendProcessing ? (this.UnBindInputActions(), this
                .UnBindInputAxes(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7,
                    "[PlotBlend] 结束BlendOut姿势切换"), (e = ModelManager_1.ModelManager.SceneTeamModel
                    .GetCurrentEntity?.Entity) ? (e = e.GetComponent(191)
                    ?.MainAnimInstance) ? (e.StopSlotAnimation(BLEND_OUT, SequenceDefine_1.DEFAULT_SEQ_SLOT),
                    this._2g(), this.gZg(), ModelManager_1.ModelManager.PlotModel.IsBlendProcessing = !1) :
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7,
                    "[PlotBlend] EndBlendOutSwitchPose: animInstance不存在") : Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("Plot", 7, "[PlotBlend] EndBlendOutSwitchPose: 当前角色不存在")) : Log_1.Log.CheckWarn() && Log_1
            .Log.Warn("Plot", 7, "[PlotBlend] 没有正在进行的BlendOut操作")
    }
    static _2g() {
        void 0 !== this.p2g && (TimerSystem_1.TimerSystem.Remove(this.p2g), this.p2g = void 0), this.C2g = !1
    }
    static gZg() {
        void 0 !== this.CZg && (TimerSystem_1.TimerSystem.Remove(this.CZg), this.CZg = void 0)
    }
    static rZg() {
        this.u2g = void 0, this.iZg = void 0, this._Vg = !1, this.c2g.clear();
        for (var [, e] of this.d2g) e.SetResult(!1);
        this.d2g.clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
            "[PlotBlend] 清理Blend数据（保持动画播放和输入监听）")
    }
    static get HasBlendInfo() {
        return void 0 !== this.u2g
    }
    static get HasUnexecutedBlendInfo() {
        return this.HasBlendInfo && !this._Vg
    }
    static IsAnimationPreloaded(e) {
        return this.c2g.has(e)
    }
    static async WaitForAnimationPreload(e) {
        var t = this.d2g.get(e);
        return t ? t.Promise : this.c2g.has(e)
    }
    static GetCurrentBlendInfo() {
        return this.u2g
    }
    static ClearBlendInfo() {
        this.u2g = void 0, this.iZg = void 0, this._Vg = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7,
            "[PlotBlend] 手动清理Blend信息")
    }
    static BindInputActions(e) {
        e = e ?? blendMonitorActions;
        e && 0 !== e.length && (ControllerHolder_1.ControllerHolder.InputDistributeController.BindActions(e,
            this.bMe), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 绑定Blend输入Actions",
            ["count", e.length])
    }
    static UnBindInputActions(e) {
        e = e ?? blendMonitorActions;
        e && 0 !== e.length && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActions(e,
            this.bMe), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 解绑Blend输入Actions",
            ["count", e.length])
    }
    static BindInputAxes(e) {
        e = e ?? blendMonitorAxes;
        e && 0 !== e.length && (ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxes(e, this
            .BMe), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 绑定Blend输入Axes", [
            "count", e.length
        ])
    }
    static UnBindInputAxes(e) {
        e = e ?? blendMonitorAxes;
        e && 0 !== e.length && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxes(e, this
            .BMe), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[PlotBlend] 解绑Blend输入Axes", [
            "count", e.length
        ])
    }
}
exports.PlotBlendController = PlotBlendController, (_a = PlotBlendController)
    .u2g = void 0, PlotBlendController._Vg = !1, PlotBlendController.iZg = void 0, PlotBlendController.c2g = new Map,
    PlotBlendController.d2g = new Map, PlotBlendController.C2g = !1, PlotBlendController.p2g = void 0,
    PlotBlendController.CZg = void 0, PlotBlendController.bMe = (e, t, o) => {
        0 !== t || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7, "[PlotBlend] PlotBlendController 输入Action", [
            "actionName", e
        ], ["actionType", t], ["isInProtectTime", _a.C2g]), _a.C2g) || _a.EndBlendOutSwitchPose()
    }, PlotBlendController.BMe = (e, t, o) => {
        Math.abs(t) < .1 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 7,
            "[PlotBlend] PlotBlendController 输入Axis", ["axisName", e], ["axisValue", t], ["isInProtectTime", _a
                .C2g
            ]), _a.C2g) || _a.EndBlendOutSwitchPose()
    };
//# sourceMappingURL=PlotBlendController.js.map
