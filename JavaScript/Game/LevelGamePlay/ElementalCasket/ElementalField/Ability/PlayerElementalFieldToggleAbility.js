"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalFieldToggleAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputLayerHelper_1 = require("../../../../NewWorld/Character/Common/Component/Input/InputLayerHelper/InputLayerHelper");
class PlayerElementalFieldToggleAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.vhf = new InputLayerHelper_1.InputLayerHelper;
        this.YRS = 0;
        this.zRS = void 0;
        this.JRS = !1;
        this.ZRS = 0;
        this.eLS = void 0;
        this.nlt = 0;
        this.tLS = void 0;
        this.iLS = !1;
        this.rLS = !1;
        this.hYS = !1;
        this.oLS = (t, i) =>
        {
            this.iLS = i
        }
    }
    ShouldActivate(t)
    {
        return !t.GetComponent(385).IsBlockElemental
    }
    ShouldDeactivate(t)
    {
        return t.GetComponent(385).IsBlockElemental
    }
    OnActivated(t)
    {
        this.vhf.Init(8);
        this.vhf.AddInputLayer();
        var i = t.GetComponent(385);
        this.zRS = i.FieldElementType;
        this.JRS = i.FieldOpened;
        this.nLS(t; this.zRS; this.JRS);
        this.sLS(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.aLS();
        this.lYS(t)
    }
    OnTick(t, i)
    {
        var e = t.GetComponent(385);
        s = e.FieldOpened;
        e = e.FieldElementType;
        e === this.zRS && s === this.JRS || (this.zRS = e; this.JRS = s; this.nLS(t, e, s));
        this.sLS(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.aLS();
        this.lYS(t)
    }
    OnDeactivated(t)
    {
        this.vhf.Clear();
        this.nLS(t, void 0, !1);
        this.zRS = void 0;
        this.JRS = !1, 0 !== this.ZRS && (t.GetComponent(229)?.RemoveTag(this.ZRS); this.ZRS = 0);
        this.eLS = void 0;
        this.tLS?.EndTask();
        this.tLS = void 0;
        this.nlt = 0;
        this.iLS = !1;
        t = t.GetComponent(229);
        this.rLS && (t?.RemoveTag(1625828053); this.rLS = !1);
        this.hYS && (t?.RemoveTag(-855906961); this.hYS = !1)
    }
    nLS(t, i, e)
    {
        i = void 0 === i ? 0 : this._LS(i, e);
        this.YRS !== i && (e = t.GetComponent(229)) && (0 !== this.YRS && e.RemoveTag(this.YRS), 0 !== i && e.AddTag(i); this.YRS = i)
    }
    _LS(t, i)
    {
        switch (t)
        {
            case "关卡.Common.匣子元素.火":
                return i ? 251349755 : -909698358;
            case "关卡.Common.匣子元素.水":
                return i ? 1662941167 : -1236942402;
            case "关卡.Common.匣子元素.木":
                return i ? 77146966 : -60006249;
            default:
                return 0
        }
    }
    sLS(t, i)
    {
        var e;
        this.eLS !== i && (i = (this.eLS = i) ? 1737808833 : -1127848891; this.ZRS !== i) && (e = t.GetComponent(229)) && (0 !== this.ZRS && e.RemoveTag(this.ZRS), e.AddTag(i); this.ZRS = i)
    }
    aLS()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i = t?.Id ?? 0;
        this.nlt !== i && (this.tLS?.EndTask(); this.tLS = void 0; this.nlt = i; i = t?.GetComponent(229); this.iLS = i?.HasTag(t = -1942665030) ?? !1; this.tLS = i?.ListenForTagAddOrRemove(t; this.oLS))
    }
    lYS(i)
    {
        i = i.GetComponent(229);
        if (i)
        {
            var e = !this.iLS;
            this.rLS !== e && (e ? i.AddTag(1625828053) : i.RemoveTag(1625828053); this.rLS = e);
            let t = !1;
            this.iLS && void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData && (e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(75)?.GetCurrentTarget?.Entity; t = e?.GetComponent(394)?.HasElementalCore() ?? !1);
            this.hYS !== t && (t ? i.AddTag(-855906961) : i.RemoveTag(-855906961); this.hYS = t)
        }
    }
}
exports.PlayerElementalFieldToggleAbility = PlayerElementalFieldToggleAbility;
//# sourceMappingURL=PlayerElementalFieldToggleAbility.js.map
