"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayAbilityVisionPresent = void 0;
const Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    GameplayAbilityVisionMisc_1 = require("./GameplayAbilityVisionMisc"),
    GameplayAbilityVisionMorph_1 = require("./GameplayAbilityVisionMorph");
class GameplayAbilityVisionPresent extends GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph {
    constructor() {
        super(...arguments), this.Yd1 = Vector_1.Vector.Create(), this.zd1 = Rotator_1.Rotator.Create(), this
            .jY1 = !1
    }
    SetVisionEnable(e, i = this.VisionEntity) {
        e ? (this.jY1 = !0, this.Yd1.DeepCopy(this.VisionActorComponent.ActorLocationProxy), this.zd1.DeepCopy(
                this.VisionActorComponent.ActorRotationProxy), ControllerHolder_1.ControllerHolder
            .CreatureController.SetEntityEnable(i.Entity, e, "GameplayAbilityVisionPresent.SetVisionEnable",
                !0)) : (this.VisionSkillComponent.StopGroup1Skill("驻场声骸技能结束"), this.jY1 && this
            .VisionActorComponent.SetActorLocationAndRotation(this.Yd1.ToUeVector(), this.zd1.ToUeRotator(),
                "驻场声骸消失时恢复原来的位置", !1), this.jY1 = !0, this.VisionBuffComponent.AddBuff(
                GameplayAbilityVisionMisc_1.VISION_APPEAR_BUFF_ID, {
                    InstigatorId: this.VisionBuffComponent.CreatureDataId,
                    Reason: "驻场声骸归位时的材质和粒子"
                })), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomEnableStateChange, e)
    }
    NeedNoAi() {
        return !1
    }
    NeedNoActive() {
        return !1
    }
    OnTeleportStart() {
        this.jY1 = !1
    }
}
exports.GameplayAbilityVisionPresent = GameplayAbilityVisionPresent;
//# sourceMappingURL=GameplayAbilityVisionPresent.js.map
