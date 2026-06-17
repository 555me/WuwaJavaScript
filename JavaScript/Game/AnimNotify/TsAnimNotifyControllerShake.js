"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Info_1 = require("../../Core/Common/Info"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    Global_1 = require("../Global"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils");
class TsAnimNotifyControllerShake extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Effect = void 0, this.Name = void 0, this.IsLooping = !1, this
            .IsIgnoreTimeDilation = !1, this.IsPlayWhilePaused = !1
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(r, e) {
        if (Info_1.Info.IsInGamepad()) {
            r = r.GetOwner();
            if (r instanceof TsBaseCharacter_1.default && r.CharacterActorComponent?.IsAutonomousProxy &&
                Global_1.Global.CharacterController) {
                r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.GetEntityIdNoBlueprint());
                if (!r?.Valid) return !1;
                if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(r)) return !1;
                ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(this.Effect, this
                    .Name, this.IsLooping, this.IsIgnoreTimeDilation, this.IsPlayWhilePaused,
                    "TsAnimNotifyControllerShake")
            }
        }
        return !0
    }
    GetNotifyName() {
        return "手柄震动"
    }
}
exports.default = TsAnimNotifyControllerShake;
//# sourceMappingURL=TsAnimNotifyControllerShake.js.map
