"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalDetectableAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../../ElementalCasketDefine");
class PlayerElementalDetectableAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j21 = 0
    }
    OnAddAbility(e)
    {
        return void 0 !== e.GetComponent(385)
    }
    ShouldActivate(e)
    {
        return ModelManager_1.ModelManager.GameModeModel.WorldDone
    }
    OnActivated(e)
    {
        var t = e.GetComponent(385).DetectableShapeComp;
        t?.IsValid() && ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterDetectable(e.Id, [t])
    }
    OnDeactivated(e)
    {
        this.j21 = 0, ControllerHolder_1.ControllerHolder.ElementalCasketController.UnregisterDetectable(e.Id)
    }
    OnTick(t, e)
    {
        var l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (l?.IsInit && l.Id !== this.j21)
        {
            var r = l.Entity.GetComponent(3)?.Actor?.CapsuleComponent;
            if (r?.IsValid())
            {
                var i = t.GetComponent(385);
                let e = i.DetectableShapeComp;
                if (!e?.IsValid())
                {
                    if (!(e = i.CreateShape())) return;
                    e.Kind = 2;
                    e.Channel = ElementalCasketDefine_1.playerDetectableChannel;
                    e.QueryMask = ElementalCasketDefine_1.PLAYER_DETECTABLE_QUERY_MASK;
                    e.CenterSource = 2;
                    e.RotationSource = 2;
                    i.DetectableShapeComp = e, ControllerHolder_1.ControllerHolder.ElementalCasketController.RegisterDetectable(t.Id, [e])
                }
                e.SceneComponent = r;
                this.j21 = l.Id
            }
        }
    }
}
exports.PlayerElementalDetectableAbility = PlayerElementalDetectableAbility;
//# sourceMappingURL=PlayerElementalDetectableAbility.js.map
