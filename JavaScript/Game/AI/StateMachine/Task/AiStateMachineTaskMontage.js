"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiStateMachineTaskMontage = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    AiStateMachine_1 = require("../AiStateMachine"),
    AiStateMachineTask_1 = require("./AiStateMachineTask");
class AiStateMachineTaskMontage extends AiStateMachineTask_1.AiStateMachineTask {
    constructor() {
        super(...arguments), this.ise = "", this.Ine = !1, this.ose = 0, this.Xpp = !1, this
            .ConfigReplaceTagId = 0, this.ConfigReplaceTagName = "", this.cL0 = void 0, this.Du0 = !1, this
            .Rne = void 0, this.rse = void 0, this.Dne = !1, this.Playing = !1, this.RemainedTrigger = -1, this
            .Ypp = -1, this.zpp = -1, this.Une = () => {
                this.Dne = !1, this.Node.Activated && (this.Ine && this.Rne && (this.Node.ActorComponent
                    .EnableActor(this.Rne), this.Rne = void 0), this.Node.MoveComponent.SetForceSpeed(
                    Vector_1.Vector.ZeroVectorProxy))
            }, this.nse = t => {
                this.Node.TaskFinished = !0, this.rse = void 0
            }, this.sbu = t => {
                CombatLog_1.CombatLog.Info("StateMachineNew", this.Node?.Entity, "Montage Task OnMontageRemain",
                    ["montage", this.GetNameByCurrentHandle()], ["remain time", t], ["remained trigger",
                        this.RemainedTrigger
                    ]), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName
                    .OnMontageRemain, t)
            }
    }
    get HasResource() {
        return !!this.rse || this.Node.TaskFinished
    }
    OnInit(t) {
        this.ise = t.TaskMontage.MontageName, this.Ine = t.TaskMontage.HideOnLoading, this.ose = .001 * t
            .TaskMontage.BlendInTime, this.Xpp = t.TaskMontage.ForcePush2Server, this.ConfigReplaceTagId = t
            .TaskMontage.ConfigReplaceTagId, this.ConfigReplaceTagName = t.TaskMontage.ConfigReplaceTagName,
            this.Du0 = !1, this.ConfigReplaceTagName && (this.cL0 = this.Node.FindStateRepPerfConfig(this
                    .ConfigReplaceTagName), "MontagePath" === this.cL0?.Type ? (t = this.cL0)
                .MontagePath && (i = UE.BlueprintPathsLibrary.GetBaseFilename(t.MontagePath)) && (s = this.ise,
                    this.ise = i, CombatLog_1.CombatLog.Info("StateMachineNew", this.Node?.Entity,
                        "MontageTask蒙太奇替换成功", ["原MontageName", s], ["新MontageName", i], ["Path", t.MontagePath])
                    ) : this.cL0 && CombatLog_1.CombatLog.Error("StateMachineNew", this.Node?.Entity,
                    "MontageTask替换配置错误，替换配置不生效", ["节点", this.Node.Name], ["ConfigReplaceTagName", this
                        .ConfigReplaceTagName
                    ], ["配置覆盖Type", this.cL0.Type]));
        var i, s = this.Node.MontageComponent.GetMontagePathByName(this.ise);
        return s ? this.Ypp = UE.GASBPLibrary.FnvHash(s) : (this.Ypp = -1, CombatLog_1.CombatLog.Warn(
                "StateMachineNew", this.Node?.Entity, "MontageTask获取蒙太奇HashID失败", ["MontageName", this.ise]
                )), !0
    }
    OnEnter(i) {
        if (this.Xpp && !this.Du0 && (this.Node.MontageComponent.AddForcePushMontage(this.ise), this.Du0 = !0,
                CombatLog_1.CombatLog.Info("StateMachineNew", this.Node?.Entity, "注册蒙太奇到ForcePushMontageSet", [
                    "MontageName", this.ise
                ])), this.Node.TagComponent.HasTag(1008164187)) this.Node.TaskFinished = !0;
        else {
            this.Node.SkillComponent.StopGroup1Skill("AiStateMachineTaskMontage.OnEnter"), this.Node
                .TaskFinished = !1, this.Dne = !0, this.Playing = !1, (this.zpp = -1) !== this.Ypp && (s = this
                    .Node.Owner)
                .HasValidMontagePredictEndParams() && s.GetMontagePredictEndHash() === this.Ypp && (CombatLog_1
                    .CombatLog.Info("StateMachineNew", this.Node?.Entity, "MontageTask OnEnter清除残留的先行结束参数", [
                        "montage", this.ise
                    ], ["MontageHash", this.Ypp]), s.ClearMontagePredictEndParams());
            var s = this.Node.MontageComponent;
            if (this.rse || (this.Ine && !this.Rne && (this.Rne = this.Node.ActorComponent.DisableActor(
                        "状态机加载动作")), this.rse = s.CreateTaskWithName(this.ise, this.Une, this.nse, this.ose),
                    this.rse && s.SetMontageTaskRemainCb(this.rse, this.sbu)), this.rse) {
                this.Playing = !0;
                let t = this.Node.ElapseTime * TimeUtil_1.TimeUtil.Millisecond;
                var h = s.GetMontageTimeLength(this.rse);
                0 < h && t > h && (t %= h), s.PlayMontageTaskWhenReady(this.rse, t, i, this.RemainedTrigger)
            } else this.Node.TaskFinished = !0
        }
    }
    OnExit(t) {
        var i;
        this.Ine && this.Dne && this.Rne && (this.Node.ActorComponent.EnableActor(this.Rne), this.Rne = void 0),
            -1 !== this.Ypp && (i = this.Node.Owner)
            .HasValidMontagePredictEndParams() && i.GetMontagePredictEndHash() === this.Ypp && (CombatLog_1
                .CombatLog.Info("StateMachineNew", this.Node?.Entity, "MontageTask OnExit清除残留的先行结束参数", [
                    "montage", this.ise
                ], ["MontageHash", this.Ypp]), i.ClearMontagePredictEndParams()), this.Node.MontageComponent
            .EndMontageTask(this.rse), this.rse = void 0, this.Node.TaskFinished = !1, this.Playing = !1
    }
    OnTick(t) {
        this.Node.MontageComponent.GetMontageTimeRemaining(this.rse), this.Zpp(t)
    }
    OnClear() {
        this.rse && this.Node.MontageComponent.EndMontageTask(this.rse), this.rse = void 0
    }
    GetTimeRemaining() {
        return this.Node.MontageComponent.GetMontageTimeRemaining(this.rse)
    }
    GetTimeElapsing() {
        return this.Node.MontageComponent.GetMontageTimeElapsing(this.rse)
    }
    GetTimeLength() {
        return this.Node.MontageComponent.GetMontageTimeLength(this.rse)
    }
    ToString(t, i = 0) {
        (0, AiStateMachine_1.appendDepthSpace)(t, i)
    }
    hbu(t) {
        return this.Node.MontageComponent.GetMontageTaskNameByHandle(t)
    }
    GetNameByCurrentHandle() {
        if (this.rse) return this.hbu(this.rse)
    }
    Zpp(t) {
        var i;
        this.Playing && !this.Dne && (-1 === this.zpp && -1 !== this.Ypp && (i = this.Node.Owner)
                .HasValidMontagePredictEndParams() && i.GetMontagePredictEndHash() === this.Ypp && (this.zpp = i
                    .GetMontagePredictEndDuration(), CombatLog_1.CombatLog.Info("StateMachineNew", this.Node
                        ?.Entity, "MontageTask先行结束时间应用", ["montage", this.ise], ["MontageHash", this.Ypp], [
                            "duration", this.zpp
                        ]), i.ClearMontagePredictEndParams()), 0 < this.zpp) && this.Node.ElapseTime >= this
            .zpp && (CombatLog_1.CombatLog.Info("StateMachineNew", this.Node?.Entity,
                "MontageTask先行结束时间到，结束蒙太奇", ["montage", this.ise], ["MontageHash", this.Ypp], ["elapsed",
                    this.Node.ElapseTime
                ], ["duration", this.zpp]), this.Ine && this.Dne && this.Rne && (this.Node.ActorComponent
                .EnableActor(this.Rne), this.Rne = void 0), this.Node.MontageComponent.EndMontageTask(this
                .rse), this.nse(!0))
    }
}
exports.AiStateMachineTaskMontage = AiStateMachineTaskMontage;
//# sourceMappingURL=AiStateMachineTaskMontage.js.map
