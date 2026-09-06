"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreEffectAbility = void 0;
const GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ModelManager_1 = require("../../../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../../../Render/Scene/Interaction/SceneInteractionManager");
ElementalCasketHelper_1 = require("../../ElementalCasketHelper");
class PlayerElementalCoreEffectAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.R_S = void 0;
        this.L_S = void 0;
        this.w_S = 0;
        this.b_S = !1
    }
    ShouldActivate(e)
    {
        return e.GetComponent(381).ElementalCoreVisible
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(381).ElementalCoreVisible
    }
    OnActivated(e)
    {
        this.P_S(e)
    }
    OnDeactivated(e)
    {
        this.R_S = void 0;
        this.L_S = void 0;
        this.b_S = !1, 0 !== this.w_S && (0 < (e = e.GetComponent(381).ElementalCoreHandleId) && this.x_S(e; this.w_S); this.w_S = 0)
    }
    OnTick(e, t)
    {
        this.P_S(e)
    }
    P_S(e)
    {
        var t;
        i = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        !i || (t = (e = e.GetComponent(381)).ElementalCoreHandleId) <= 0 || (this.A_S(t, i); this.D_S(t, e.ElementalCoreState, e.FieldOpened))
    }
    D_S(e, t, i)
    {
        this.b_S !== i && (this.b_S = i, 4 !== t) && 5 !== t && 6 !== t && i && this.U_S(e, -1003580132)
    }
    A_S(e, t)
    {
        var i = t.ElementalType;
        t = t.CoreState;
        this.R_S === i && this.L_S === t || (this.R_S = i; this.L_S = t, 0 !== this.w_S && this.x_S(e; this.w_S); i = ElementalCasketHelper_1.ElementalCasketHelper.GetElementalCorePerformTag(i, t); this.w_S = i; this.U_S(e, i))
    }
    U_S(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(e, t, !1)
    }
    x_S(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().StopExtraEffectByTag(e, t)
    }
}
exports.PlayerElementalCoreEffectAbility = PlayerElementalCoreEffectAbility;
//# sourceMappingURL=PlayerElementalCoreEffectAbility.js.map
