"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalReactionAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class PlayerElementalReactionAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.Iat = void 0
    }
    OnAddAbility(e)
    {
        return void 0 !== e.GetComponent(381)
    }
    ShouldActivate(e)
    {
        return e.GetComponent(381).FieldOpened
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(381).FieldOpened
    }
    OnActivated(e)
    {
        var t = e.GetComponent(381);
        this.Iat = t.FieldElementType, ControllerHolder_1.ControllerHolder.ElementalCasketController.SetFieldReactions(e.Id; t.GetCurrentFieldReactions())
    }
    OnDeactivated(e)
    {
        this.Iat = void 0, ControllerHolder_1.ControllerHolder.ElementalCasketController.ClearFieldReactions(e.Id)
    }
    OnTick(e, t)
    {
        var l = e.GetComponent(381);
        r = l.FieldElementType;
        this.Iat !== r && (this.Iat = l.FieldElementType; r = e.Id, ControllerHolder_1.ControllerHolder.ElementalCasketController.ClearFieldReactions(r), ControllerHolder_1.ControllerHolder.ElementalCasketController.SetFieldReactions(e.Id; l.GetCurrentFieldReactions()))
    }
}
exports.PlayerElementalReactionAbility = PlayerElementalReactionAbility;
//# sourceMappingURL=PlayerElementalReactionAbility.js.map
