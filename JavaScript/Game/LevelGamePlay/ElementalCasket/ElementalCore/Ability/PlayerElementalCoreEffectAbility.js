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
        this.QyS = void 0;
        this.XyS = void 0;
        this.YyS = 0;
        this.zyS = !1
    }
    ShouldActivate(e)
    {
        return e.GetComponent(383).ElementalCoreVisible
    }
    ShouldDeactivate(e)
    {
        return !e.GetComponent(383).ElementalCoreVisible
    }
    OnActivated(e)
    {
        this.JyS(e)
    }
    OnDeactivated(e)
    {
        this.QyS = void 0;
        this.XyS = void 0;
        this.zyS = !1, 0 !== this.YyS && (0 < (e = e.GetComponent(383).ElementalCoreHandleId) && this.iSS(e; this.YyS); this.YyS = 0)
    }
    OnTick(e, t)
    {
        this.JyS(e)
    }
    JyS(e)
    {
        var t;
        i = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        !i || (t = (e = e.GetComponent(383)).ElementalCoreHandleId) <= 0 || (this.ZyS(t, i); this.eSS(t, e.ElementalCoreState, e.FieldOpened))
    }
    eSS(e, t, i)
    {
        this.zyS !== i && (this.zyS = i, 4 !== t) && 5 !== t && 6 !== t && i && this.tSS(e, -1003580132)
    }
    ZyS(e, t)
    {
        var i = t.ElementalType;
        t = t.CoreState;
        this.QyS === i && this.XyS === t || (this.QyS = i; this.XyS = t, 0 !== this.YyS && this.iSS(e; this.YyS); i = ElementalCasketHelper_1.ElementalCasketHelper.GetElementalCorePerformTag(i, t); this.YyS = i; this.tSS(e, i))
    }
    tSS(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(e, t, !1)
    }
    iSS(e, t)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t);
        t && SceneInteractionManager_1.SceneInteractionManager.Get().StopExtraEffectByTag(e, t)
    }
}
exports.PlayerElementalCoreEffectAbility = PlayerElementalCoreEffectAbility;
//# sourceMappingURL=PlayerElementalCoreEffectAbility.js.map
