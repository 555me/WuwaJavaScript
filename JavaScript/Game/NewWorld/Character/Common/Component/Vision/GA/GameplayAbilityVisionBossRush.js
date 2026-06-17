"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayAbilityVisionBossRush = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    GameplayAbilityVisionMorph_1 = require("./GameplayAbilityVisionMorph");
class GameplayAbilityVisionBossRush extends GameplayAbilityVisionMorph_1.GameplayAbilityVisionMorph {
    PreInit() {
        var o = this.CreatureDataComponent.GetPlayerId(),
            o = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o),
            o = (this.VisionEntity = o ? this.VisionEntity = PhantomUtil_1.PhantomUtil.GetSummonedEntity(o,
                    Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantWeakVision) : void 0, this
                .VisionEntity?.Entity?.GetComponent(0)),
            o = (o?.SetSummonerId(this.CreatureDataComponent.GetCreatureDataId()), o?.ComponentDataMap.get(
                "lys")),
            o = o?.lys?.mIs;
        o && (this.VisionData = PhantomUtil_1.PhantomUtil.GetVisionData(o))
    }
    SetVisionEnable(o, i = this.VisionEntity) {
        ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, o,
            "GameplayAbilityVisionBossRush.SetVisionEnable", !0);
        i = this.VisionEntity?.Entity?.GetComponent(63);
        o ? i?.SetRelationship(this.EntityHandle) : i?.RemoveFromAttributeHolder()
    }
}
exports.GameplayAbilityVisionBossRush = GameplayAbilityVisionBossRush;
//# sourceMappingURL=GameplayAbilityVisionBossRush.js.map
