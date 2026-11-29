"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaCooperationHandler = void 0;
const FormationDataController_1 = require("../../../../Module/Abilities/FormationDataController");
MechaController_1 = require("../../../../NewWorld/Character/Role/Mecha/Controller/MechaController");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
class MechaCooperationHandler
{
    Trigger(r, e, o)
    {
        var l;
        return !(!r.IsMyRole() || !r.IsMecha() || !e.IsMyRole() || (l = FormationDataController_1.FormationDataController.GlobalIsInFight; 0 === o?.Source) || l) && this.u9S(r, e)
    }
    u9S(r, e)
    {
        return e.EntityHandle.Entity.CheckGetComponent(106).IsChangeRoleCoolDown() ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamInCD") : MechaController_1.MechaController.RequestChangeMechDriver(e.GetCreatureDataId()), !0
    }
    Clear()
    {}
}
exports.MechaCooperationHandler = MechaCooperationHandler;
//# sourceMappingURL=MechaCooperationHandler.js.map
