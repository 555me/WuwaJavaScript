"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldBlockReactionForFire = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
class ElementalFieldBlockReactionForFire
{
    constructor()
    {
        this.pRM = new Set
    }
    USy(e, r)
    {
        var t;
        return !!r.Valid && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t) === r.Entity)
    }
    ExecuteEnter(e, r)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && !this.pRM.has(r.Id) && this.USy(e, r) && (t.RequestFireFieldBlock(); this.pRM.add(r.Id))
    }
    ExecuteLeave(e, r)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && this.pRM.has(r.Id) && (t.ReleaseFireFieldBlock(); this.pRM.delete(r.Id))
    }
}
exports.ElementalFieldBlockReactionForFire = ElementalFieldBlockReactionForFire;
//# sourceMappingURL=ElementalFieldBlockReaction.js.map
