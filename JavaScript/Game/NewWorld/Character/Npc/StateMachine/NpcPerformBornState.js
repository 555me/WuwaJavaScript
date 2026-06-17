"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcPerformBornState = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    NpcPerformBaseState_1 = require("./NpcPerformBaseState"),
    DEFAULT_MAX_BORN_MAT_EFFECT_TIME = 30;
class NpcPerformBornState extends NpcPerformBaseState_1.NpcPerformBaseState {
    constructor() {
        super(...arguments), this.w21 = void 0, this.A21 = void 0, this.Amu = void 0, this.P21 = !1, this.x21 =
            void 0, this.D21 = void 0, this.U21 = !1, this.B21 = void 0, this.rbt = 0, this.XAl = void 0, this
            .OnBornMatEffectEnd = t => {
                t === this.B21?.Handle && (this.ClearState(), this.StateMachine.Switch(1))
            }
    }
    OnCreate(t) {
        super.OnCreate(t), this.w21 = t?.ShowOnAwake?.RegisteredMontageId, this.x21 = t?.ShowOnAwake?.MaterialDa
    }
    OnStart() {
        this.Owner.Entity.GetComponent(203)
            ?.PauseAi("NpcPerformBornState"), this.k21()
    }
    OnExit(t) {
        this.ClearState(), this.Owner.Entity.GetComponent(203)
            ?.ResumeAi("NpcPerformBornState")
    }
    OnDestroy() {
        this.ClearState()
    }
    k21() {
        this.pra()
    }
    pra() {
        this.O21(), this.q21()
    }
    O21() {
        let t = void 0;
        if (t = this.w21 ? this.w21.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(this.w21
                .MontageId) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(this.w21.MontageId) : t) {
            const i = {
                InitStateName: t?.InitState,
                EndStatename: t?.EndState
            };
            ResourceSystem_1.ResourceSystem.LoadAsync(t.ActionMontage, UE.AnimMontage, (t, e) => {
                this.P21 = !0, this.A21 = t, this.Amu = i, this._al()
            })
        } else this.P21 = !0, this._al()
    }
    q21() {
        this.x21 && "" !== this.x21 ? ResourceSystem_1.ResourceSystem.LoadAsync(this.x21, UE.PrimaryDataAsset, (
            t, e) => {
            this.U21 = !0, this.D21 = t, this._al()
        }) : (this.U21 = !0, this._al())
    }
    _al() {
        var t;
        this?.ActorComp?.Actor?.IsValid() && this.P21 && this.U21 && (this.A21?.IsValid() && (t = this.A21
            .SequenceLength * MathUtils_1.MathUtils.SecondToMillisecond, this.rbt = t, this.PerformComp
            ?.ClearAction(), this.PerformComp?.PlayPerformMontage(3, {
                MontageAsset: this.A21,
                AnimStateParam: this.Amu,
                IsLoop: !1
            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("NPC", 50, "播放出生Montage", ["PbDataId", this
            .ActorComp.CreatureData.GetPbDataId()
        ], ["Montage", this.A21.GetName()], ["Time", t]), this.D21?.IsValid() && (t = this.D21, t = this
            .PerformComp?.MaterialController?.ApplyMaterialEffectByAsset(t), this.B21 = this.PerformComp
            ?.MaterialController?.GetMaterialInfo(t), this.TryAddBornMaterialEffectEvents(), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("NPC", 50, "播放出生材质表现", ["PbDataId", this.ActorComp
            .CreatureData.GetPbDataId()
        ], ["Path", this.x21], ["Type", this.B21?.Type], ["Time", this.rbt]), this.G21())
    }
    G21() {
        0 === this.rbt ? this.StateMachine.Switch(1) : this.XAl = TimerSystem_1.TimerSystem.Delay(() => {
            this.StateMachine.Switch(1)
        }, this.rbt)
    }
    TryAddBornMaterialEffectEvents() {
        if (0 === this.rbt && this.ActorComp && this.B21) {
            var t = this.D21;
            switch (this.B21.Type) {
                case 1:
                    this.rbt = (t.Start + t.Loop) * MathUtils_1.MathUtils.SecondToMillisecond;
                    break;
                case 2:
                    this.rbt = DEFAULT_MAX_BORN_MAT_EFFECT_TIME * MathUtils_1.MathUtils.SecondToMillisecond,
                        EventSystem_1.EventSystem.AddWithTarget(this.ActorComp.Actor.CharacterActorComponent,
                            EventDefine_1.EEventName.OnRemoveMaterialController, this.OnBornMatEffectEnd);
                    break;
                case 3:
                    this.rbt = DEFAULT_MAX_BORN_MAT_EFFECT_TIME * MathUtils_1.MathUtils.SecondToMillisecond,
                        EventSystem_1.EventSystem.AddWithTarget(this.ActorComp.Actor.CharacterActorComponent,
                            EventDefine_1.EEventName.OnRemoveMaterialControllerGroup, this.OnBornMatEffectEnd)
            }
        }
    }
    TryRemoveBornMaterialEffectEvents() {
        var t;
        this.ActorComp?.Actor?.IsValid() && this.ActorComp.Actor.CharRenderingComponent && (t = this.ActorComp
                .Actor.CharRenderingComponent, EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1
                    .EEventName.OnRemoveMaterialController, this.OnBornMatEffectEnd) && EventSystem_1
                .EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnRemoveMaterialController, this
                    .OnBornMatEffectEnd), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                    .OnRemoveMaterialControllerGroup, this.OnBornMatEffectEnd)) && EventSystem_1.EventSystem
            .RemoveWithTarget(t, EventDefine_1.EEventName.OnRemoveMaterialControllerGroup, this
                .OnBornMatEffectEnd)
    }
    ClearState() {
        this.TryRemoveBornMaterialEffectEvents(), this.XAl && TimerSystem_1.TimerSystem.Remove(this.XAl), this
            .XAl = void 0, this.B21 = void 0
    }
}
exports.NpcPerformBornState = NpcPerformBornState;
//# sourceMappingURL=NpcPerformBornState.js.map
