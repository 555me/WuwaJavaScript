"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    RewardController_1 = require("../../../../../Module/Reward/RewardController");
class TsSceneInteractBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static GetSitDownState(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.GetSitDownState() ?? !1
    }
    static GetEnterSitDownIndex(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.EnterSitDownIndex
    }
    static GetLeaveSitDownIndex(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.LeaveSitDownIndex
    }
    static PreLeaveSitDownAction(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.PreLeaveSitDownAction()
    }
    static LeaveSitDownAction(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.LeaveSitDownAction()
    }
    static GetGiantActor(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.Giant
    }
    static EndCatapult(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.EndCatapult()
    }
    static EndBounce(t) {
        EntitySystem_1.EntitySystem.GetComponent(t, 31)
            ?.EndBounce()
    }
    static IsAiDriver(t) {
        return EntitySystem_1.EntitySystem.GetComponent(t, 52)
            ?.IsAiDriver ?? !1
    }
    static IsDropItem(t) {
        return void 0 !== EntitySystem_1.EntitySystem.GetComponent(t, 163)
    }
    static PickUpDropItem(t, e) {
        e = EntitySystem_1.EntitySystem.Get(e)
            .GetComponent(0);
        RewardController_1.RewardController.PickUpFightDrop(e.GetCreatureDataId(), e.GetPbDataId())
    }
    static InteractSceneItem(t, e) {
        EntitySystem_1.EntitySystem.GetComponent(e, 213)
            ?.ExecuteInteractFromVision(t)
    }
}
exports.default = TsSceneInteractBlueprintFunctionLibrary;
//# sourceMappingURL=TsSceneInteractBlueprintFunctionLibrary.js.map
