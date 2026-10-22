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
        this.J9M = new Set
    }
    iwy(e, r)
    {
        var t;
        return !!r.Valid && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t) === r.Entity)
    }
    ExecuteEnter(e, r)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && !this.J9M.has(r.Id) && this.iwy(e, r) && (t.RequestFireFieldBlock(); this.J9M.add(r.Id))
    }
    ExecuteLeave(e, r)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel;
        t && this.J9M.has(r.Id) && (t.ReleaseFireFieldBlock(); this.J9M.delete(r.Id))
    }
}
exports.ElementalFieldBlockReactionForFire = ElementalFieldBlockReactionForFire;
//# sourceMappingURL=ElementalFieldBlockReaction.js.map
