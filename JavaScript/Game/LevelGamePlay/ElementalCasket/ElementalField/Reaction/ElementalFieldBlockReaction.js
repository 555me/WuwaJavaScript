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
    USy(e, r)
    {
        var o;
        return !!r.Valid && (o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o) === r.Entity)
    }
    ExecuteEnter(e, r)
    {
        this.USy(e, r) && ModelManager_1.ModelManager.ElementalCasketModel?.RequestFireFieldBlock()
    }
    ExecuteLeave(e, r)
    {
        this.USy(e, r) && ModelManager_1.ModelManager.ElementalCasketModel?.ReleaseFireFieldBlock()
    }
}
exports.ElementalFieldBlockReactionForFire = ElementalFieldBlockReactionForFire;
//# sourceMappingURL=ElementalFieldBlockReaction.js.map
