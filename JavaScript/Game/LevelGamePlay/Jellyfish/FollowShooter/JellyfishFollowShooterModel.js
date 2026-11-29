"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishFollowShooterModel = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
FollowUtils_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
class JellyfishFollowShooterModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.IsS = void 0;
        this.BpS = new Map
    }
    SetCurrentInteractingPointId(e)
    {
        this.IsS = e
    }
    GetCurrentInteractingPointId()
    {
        return this.IsS
    }
    SetJellyfishFollowShooterAbility(e, o)
    {
        var t = new Set;
        for (const r of o) r === Protocol_1.Aki.Protocol.Summon.XfS.Proto_Shine && t.add(0);
        this.BpS.set(e, t);
        o = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager.CreatureModel.GetPlayerId());
        o && o.Entity?.Id === e && EventSystem_1.EventSystem.EmitWithTarget(o.Entity, EventDefine_1.EEventName.JellyfishFollowShooterAbilityChanged)
    }
    GetAbilitySetByEntityId(e)
    {
        return this.BpS.get(e) ?? new Set
    }
}
exports.JellyfishFollowShooterModel = JellyfishFollowShooterModel;
//# sourceMappingURL=JellyfishFollowShooterModel.js.map
