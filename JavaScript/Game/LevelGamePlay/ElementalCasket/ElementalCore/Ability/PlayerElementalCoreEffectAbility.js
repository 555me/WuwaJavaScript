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
        this.qRS = void 0;
        this.FRS = void 0;
        this.NRS = 0;
        this.VRS = !1
    }
    ShouldActivate(e)
    {
        return e.GetComponent(385).ElementalCoreVisible
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(385).ElementalCoreVisible
    }
    OnActivated(e)
    {
        this.HRS(e)
    }
    OnDeactivated(e)
    {
        this.qRS = void 0;
        this.FRS = void 0;
        this.VRS = !1, 0 !== this.NRS && (0 < (e = e.GetComponent(385).ElementalCoreHandleId) && this.KRS(e; this.NRS); this.NRS = 0)
    }
    OnTick(e, t)
    {
        this.HRS(e)
    }
    HRS(e)
    {
        var t;
        i = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        !i || (t = (e = e.GetComponent(385)).ElementalCoreHandleId) <= 0 || (this.jRS(t, i); this.$RS(t, e.ElementalCoreState, e.FieldOpened))
    }
    $RS(e, t, i)
    {
        this.VRS !== i && (this.VRS = i, 4 !== t) && 5 !== t && 6 !== t && i && this.WRS(e, -1003580132)
    }
    jRS(e, t)
    {
        var i = t.ElementalType;
        t = t.CoreState;
        this.qRS === i && this.FRS === t || (this.qRS = i; this.FRS = t, 0 !== this.NRS && this.KRS(e; this.NRS); i = ElementalCasketHelper_1.ElementalCasketHelper.GetElementalCorePerformTag(i, t); this.NRS = i; this.WRS(e, i))
    }
    WRS(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(e, t, !1)
    }
    KRS(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().StopExtraEffectByTag(e, t)
    }
}
exports.PlayerElementalCoreEffectAbility = PlayerElementalCoreEffectAbility;
//# sourceMappingURL=PlayerElementalCoreEffectAbility.js.map
