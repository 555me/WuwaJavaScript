"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
ModelManager_1 = require("../../../Manager/ModelManager");
class TsDecoratorCheckInInteraction extends UE.BTDecorator_BlueprintBase
{
    Constructor()
    {}
    PerformConditionCheckAI(e, r)
    {
        var t, o;
        n = ModelManager_1.ModelManager.InteractionModel?.CurrentInteractEntityId;
        return !!n && (t = (o = EntitySystem_1.EntitySystem.Get(n)?.GetComponent(0))?.GetEntityType(); o = o?.GetBaseInfo()?.Category?.MainType, !!(e = e.AiController)) && (e = e.CharAiDesignComp.Entity.Id; t === Protocol_1.Aki.Protocol.kks.oVS || "Npc" === o) && n !== e
    }
}
exports.default = TsDecoratorCheckInInteraction;
//# sourceMappingURL=TsDecoratorCheckInInteraction.js.map
