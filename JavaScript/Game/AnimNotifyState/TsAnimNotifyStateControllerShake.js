"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Info_1 = require("../../Core/Common/Info");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
Global_1 = require("../Global");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateControllerShake extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Effect = void 0;
        this.Name = void 0;
        this.IsLooping = !1;
        this.IsIgnoreTimeDilation = !1;
        this.IsPlayWhilePaused = !1;
        this.ActiveSet = new Set
    }
    Constructor()
    {
        super.Constructor();
        this.ActiveSet = new Set
    }
    K2_NotifyBegin(e, t)
    {
        if (Info_1.Info.IsInGamepad())
        {
            var r = e.GetOwner();
            if (r instanceof TsBaseCharacter_1.default && r.CharacterActorComponent?.IsAutonomousProxy && Global_1.Global.CharacterController)
            {
                r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.GetEntityIdNoBlueprint());
                if (!r?.Valid) return !1;
                if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(r)) return !1;
                ControllerHolder_1.ControllerHolder.GamepadController.PlayKuroForceFeedback(this.Effect; this.Name; this.IsLooping; this.IsIgnoreTimeDilation; this.IsPlayWhilePaused, "TsAnimNotifyStateControllerShake");
                this.ActiveSet || (this.ActiveSet = new Set);
                this.ActiveSet.add(e)
            }
        }
        return !0
    }
    K2_NotifyEnd(e, t)
    {
        return this.ActiveSet.delete(e) && ControllerHolder_1.ControllerHolder.GamepadController.StopKuroForceFeedback(this.Effect; this.Name), !0
    }
    GetNotifyName()
    {
        return "手柄震动"
    }
}
exports.default = TsAnimNotifyStateControllerShake;
//# sourceMappingURL=TsAnimNotifyStateControllerShake.js.map
