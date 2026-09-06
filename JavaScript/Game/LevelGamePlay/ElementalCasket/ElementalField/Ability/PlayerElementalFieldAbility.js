"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalFieldAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
class PlayerElementalFieldAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j21 = 0
    }
    OnAddAbility(e)
    {
        return void 0 !== e.GetComponent(381)
    }
    ShouldActivate(e)
    {
        return e.GetComponent(381).FieldOpened && ModelManager_1.ModelManager.GameModeModel.WorldDone
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(381).FieldOpened
    }
    OnActivated(e)
    {
        var t = e.GetComponent(381).FieldShapeComp;
        t?.IsValid() && ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterField(e.Id, t)
    }
    OnDeactivated(e)
    {
        this.j21 = 0, ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterField(e.Id)
    }
    OnTick(t, e)
    {
        var l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (l?.IsInit && l.Id !== this.j21)
        {
            var r = l.Entity.GetComponent(3)?.SkeletalMesh;
            if (r?.IsValid())
            {
                var i = t.GetComponent(381);
                let e = i.FieldShapeComp;
                if (!e?.IsValid())
                {
                    if (!(e = i.CreateShape())) return;
                    e.Kind = 0;
                    e.Channel = ElementalCasketDefine_1.playerFieldChannel;
                    e.QueryMask = ElementalCasketDefine_1.PLAYER_FIELD_QUERY_MASK;
                    e.Radius = i.Config.FieldRadius;
                    e.CenterSource = 2;
                    e.RotationSource = 2;
                    i.FieldShapeComp = e, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterField(t.Id, e)
                }
                e.SceneComponent = r;
                this.j21 = l.Id
            }
        }
    }
}
exports.PlayerElementalFieldAbility = PlayerElementalFieldAbility;
//# sourceMappingURL=PlayerElementalFieldAbility.js.map
