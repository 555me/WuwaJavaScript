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
        this.G_S = 0;
        this.O_S = void 0;
        this.q_S = !1;
        this.F_S = 0;
        this.N_S = void 0;
        this.nlt = 0;
        this.V_S = void 0;
        this.H_S = !1;
        this.j_S = !1;
        this.FTS = !1;
        this.$_S = (t, i) =>
        {
            this.H_S = i
        }
    }
    ShouldActivate(t)
    {
        return !t.GetComponent(381).IsBlockElemental
    }
    ShouldDeactivate(t)
    {
        return t.GetComponent(381).IsBlockElemental
    }
    OnActivated(t)
    {
        this.vhf.Init(8);
        this.vhf.AddInputLayer();
        var i = t.GetComponent(381);
        this.O_S = i.FieldElementType;
        this.q_S = i.FieldOpened;
        this.W_S(t; this.O_S; this.q_S);
        this.K_S(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.Q_S();
        this.NTS(t)
    }
    OnTick(t, i)
    {
        var e = t.GetComponent(381);
        s = e.FieldOpened;
        e = e.FieldElementType;
        e === this.O_S && s === this.q_S || (this.O_S = e; this.q_S = s; this.W_S(t, e, s));
        this.K_S(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.Q_S();
        this.NTS(t)
    }
    OnDeactivated(t)
    {
        this.vhf.Clear();
        this.W_S(t, void 0, !1);
        this.O_S = void 0;
        this.q_S = !1, 0 !== this.F_S && (t.GetComponent(225)?.RemoveTag(this.F_S); this.F_S = 0);
        this.N_S = void 0;
        this.V_S?.EndTask();
        this.V_S = void 0;
        this.nlt = 0;
        this.H_S = !1;
        t = t.GetComponent(225);
        this.j_S && (t?.RemoveTag(1625828053); this.j_S = !1);
        this.FTS && (t?.RemoveTag(-855906961); this.FTS = !1)
    }
    W_S(t, i, e)
    {
        i = void 0 === i ? 0 : this.z_S(i, e);
        this.G_S !== i && (e = t.GetComponent(225)) && (0 !== this.G_S && e.RemoveTag(this.G_S), 0 !== i && e.AddTag(i); this.G_S = i)
    }
    z_S(t, i)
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
    K_S(t, i)
    {
        var e;
        this.N_S !== i && (i = (this.N_S = i) ? 1737808833 : -1127848891; this.F_S !== i) && (e = t.GetComponent(225)) && (0 !== this.F_S && e.RemoveTag(this.F_S), e.AddTag(i); this.F_S = i)
    }
    Q_S()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i = t?.Id ?? 0;
        this.nlt !== i && (this.V_S?.EndTask(); this.V_S = void 0; this.nlt = i; i = t?.GetComponent(225); this.H_S = i?.HasTag(t = -1942665030) ?? !1; this.V_S = i?.ListenForTagAddOrRemove(t; this.$_S))
    }
    NTS(i)
    {
        i = i.GetComponent(225);
        if (i)
        {
            var e = !this.H_S;
            this.j_S !== e && (e ? i.AddTag(1625828053) : i.RemoveTag(1625828053); this.j_S = e);
            let t = !1;
            this.H_S && void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData && (e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(74)?.GetCurrentTarget?.Entity; t = e?.GetComponent(389)?.HasElementalCore() ?? !1);
            this.FTS !== t && (t ? i.AddTag(-855906961) : i.RemoveTag(-855906961); this.FTS = t)
        }
    }
}
exports.PlayerElementalFieldToggleAbility = PlayerElementalFieldToggleAbility;
//# sourceMappingURL=PlayerElementalFieldToggleAbility.js.map
