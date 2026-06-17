"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMotorcycleAssemble = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueMotorcycleAssemble extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.Mgc = void 0
    }
    OnInit() {
        super.OnInit(), this.Mgc = void 0
    }
    OnTick(e) {
        super.OnTick(e)
    }
    OnCreate() {
        super.OnCreate(), ResourceSystem_1.ResourceSystem.LoadAsync(this.GetPath(), UE.Object, e => {
            this.IsActive && (this.Mgc = e, this.Dip())
        })
    }
    OnDestroy() {
        super.OnDestroy(), this.Mgc = void 0, this.xip()
    }
    Dip() {
        var e;
        this.ActorInternal?.IsValid() && void 0 !== this.Mgc && ((e = this.Mgc) instanceof UE
            .PD_MotorExtraComponentData_C ? this.ActorInternal.CharRenderingComponent.AddMotorExtraComp(e) :
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102, "摩托车拼装传入DA类型错误:", ["Buff特效Id", this
                .CueConfig.Id
            ], ["DA路径", this.CueConfig.Path]))
    }
    xip() {
        this.ActorInternal.CharRenderingComponent ? this.ActorInternal.CharRenderingComponent
            .RemoveMotorExtraComp() : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 102,
                "RemoveMaterialController CharRenderingComponent为空", ["Id", this.CueConfig.Id])
    }
}
exports.GameplayCueMotorcycleAssemble = GameplayCueMotorcycleAssemble;
//# sourceMappingURL=GameplauCueMotorcycleAssemble.js.map
