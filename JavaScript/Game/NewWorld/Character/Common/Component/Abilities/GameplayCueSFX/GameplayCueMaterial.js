"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMaterial = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    GameplayCueController_1 = require("./Controller/GameplayCueController"),
    GameplayCueMagnitude_1 = require("./GameplayCueMagnitude");
class GameplayCueMaterial extends GameplayCueMagnitude_1.GameplayCueMagnitude {
    constructor() {
        super(...arguments), this.rKt = -1, this.aYo = 0, this.Mgc = void 0, this.$rd = !1, this.hYo = e => {
            e === this.rKt && this.EndCallback && !this.$rd && (this.EAl(), e = this.EndCallback, this
                .EndCallback = void 0, e())
        }
    }
    OnInit() {
        super.OnInit(), this.Mgc = void 0
    }
    OnTick(e) {
        super.OnTick(e)
    }
    OnCreate() {
        ResourceSystem_1.ResourceSystem.LoadAsync(this.GetPath(), UE.Object, e => {
            this.IsActive && (this.BeginCallback?.(), this.Mgc = e, this.Wrd(), this.I$o(), super
                .OnCreate())
        })
    }
    OnDestroy() {
        this.Mgc = void 0, super.OnDestroy(), this.Qrd(), this.hYo(this.rKt)
    }
    OnSetMagnitude(e) {
        this.ActorInternal.CharRenderingComponent.SetEffectProgress(e, this.rKt)
    }
    OnChangeRole(e) {
        this.$rd = !0, this.Mgc && -1 !== this.rKt && this.Qrd(), this.$rd = !1, super.OnChangeRole(e), this
            .Wrd()
    }
    Wrd() {
        if (this.ActorInternal?.IsValid() && void 0 !== this.Mgc) {
            var e = this.Mgc;
            switch (GameplayCueController_1.GameplayCueController.GetMaterialType(e)) {
                case 1:
                    this.aYo = 1, this.rKt = this.ActorInternal.CharRenderingComponent
                        .AddMaterialControllerData(e);
                    break;
                case 2:
                    this.aYo = 2, this.rKt = this.ActorInternal.CharRenderingComponent
                        .AddMaterialControllerDataGroup(e);
                    break;
                case 0:
                    this.aYo = 0, Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28, "附加材质类型错误:", [
                        "Buff特效Id", this.CueConfig.Id
                    ], ["材质路径", this.CueConfig.Path])
            }
            0 <= this.rKt && this.UseMagnitude() && this.ActorInternal.CharRenderingComponent.SetEffectPause(
                this.rKt, !0)
        }
    }
    Qrd() {
        if (!(this.rKt < 0)) {
            if (this.ActorInternal.CharRenderingComponent) switch (this.ActorInternal.CharRenderingComponent
                .SetEffectPause(this.rKt, !1), this.aYo) {
                case 1:
                    this.ActorInternal.CharRenderingComponent.RemoveMaterialControllerDataWithEnding(this
                        .rKt);
                    break;
                case 2:
                    this.ActorInternal.CharRenderingComponent.RemoveMaterialControllerDataGroupWithEnding(
                        this.rKt)
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 67,
                "RemoveMaterialController CharRenderingComponent为空", ["Id", this.CueConfig.Id]);
            this.rKt = -1
        }
    }
    I$o() {
        if (this.EndCallback && !this.IsInstant) switch (this.aYo) {
            case 1:
                EventSystem_1.EventSystem.AddWithTarget(this.ActorInternal.CharRenderingComponent,
                    EventDefine_1.EEventName.OnRemoveMaterialController, this.hYo);
                break;
            case 2:
                EventSystem_1.EventSystem.AddWithTarget(this.ActorInternal.CharRenderingComponent,
                    EventDefine_1.EEventName.OnRemoveMaterialControllerGroup, this.hYo)
        }
    }
    EAl() {
        switch (this.aYo) {
            case 1:
                EventSystem_1.EventSystem.HasWithTarget(this.ActorInternal.CharRenderingComponent, EventDefine_1
                        .EEventName.OnRemoveMaterialController, this.hYo) && EventSystem_1.EventSystem
                    .RemoveWithTarget(this.ActorInternal.CharRenderingComponent, EventDefine_1.EEventName
                        .OnRemoveMaterialController, this.hYo);
                break;
            case 2:
                EventSystem_1.EventSystem.HasWithTarget(this.ActorInternal.CharRenderingComponent, EventDefine_1
                        .EEventName.OnRemoveMaterialControllerGroup, this.hYo) && EventSystem_1.EventSystem
                    .RemoveWithTarget(this.ActorInternal.CharRenderingComponent, EventDefine_1.EEventName
                        .OnRemoveMaterialControllerGroup, this.hYo)
        }
    }
}
exports.GameplayCueMaterial = GameplayCueMaterial;
//# sourceMappingURL=GameplayCueMaterial.js.map
