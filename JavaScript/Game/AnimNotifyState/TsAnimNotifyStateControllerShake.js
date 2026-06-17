"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Info_1 = require("../../Core/Common/Info"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    Global_1 = require("../Global"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils");
class TsAnimNotifyStateControllerShake extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Effect = void 0, this.Name = void 0, this.IsLooping = !1, this
            .IsIgnoreTimeDilation = !1, this.IsPlayWhilePaused = !1, this.ActiveSet = new Set
    }
    Constructor() {
        this.ActiveSet = new Set
    }
    K2_NotifyBegin(e, r) {
        if (Info_1.Info.IsInGamepad()) {
            var t = e.GetOwner();
            if (t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent?.IsAutonomousProxy &&
                Global_1.Global.CharacterController) {
                t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.GetEntityIdNoBlueprint());
                if (!t?.Valid) return !1;
                if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(t)) return !1;
                ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(this.Effect, this
                        .Name, this.IsLooping, this.IsIgnoreTimeDilation, this.IsPlayWhilePaused,
                        "TsAnimNotifyStateControllerShake"), this.ActiveSet || (this.ActiveSet = new Set), this
                    .ActiveSet.add(e)
            }
        }
        return !0
    }
    K2_NotifyEnd(e, r) {
        return this.ActiveSet.delete(e) && ControllerHolder_1.ControllerHolder.GamepadController
            .StopKuroForceFeedback(this.Effect, this.Name), !0
    }
    GetNotifyName() {
        return "手柄震动"
    }
}
exports.default = TsAnimNotifyStateControllerShake;
//# sourceMappingURL=TsAnimNotifyStateControllerShake.js.map
