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
        this.nSS = 0;
        this.sSS = void 0;
        this.aSS = !1;
        this.hSS = 0;
        this.lSS = void 0;
        this.nlt = 0;
        this._SS = void 0;
        this.uSS = !1;
        this.cSS = !1;
        this.B3S = !1;
        this.dSS = (t, i) =>
        {
            this.uSS = i
        }
    }
    ShouldActivate(t)
    {
        return !t.GetComponent(383).IsBlockElemental
    }
    ShouldDeactivate(t)
    {
        return t.GetComponent(383).IsBlockElemental
    }
    OnActivated(t)
    {
        this.vhf.Init(8);
        this.vhf.AddInputLayer();
        var i = t.GetComponent(383);
        this.sSS = i.FieldElementType;
        this.aSS = i.FieldOpened;
        this.mSS(t; this.sSS; this.aSS);
        this.gSS(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.fSS();
        this.k3S(t)
    }
    OnTick(t, i)
    {
        var e = t.GetComponent(383);
        s = e.FieldOpened;
        e = e.FieldElementType;
        e === this.sSS && s === this.aSS || (this.sSS = e; this.aSS = s; this.mSS(t, e, s));
        this.gSS(t, void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType);
        this.fSS();
        this.k3S(t)
    }
    OnDeactivated(t)
    {
        this.vhf.Clear();
        this.mSS(t, void 0, !1);
        this.sSS = void 0;
        this.aSS = !1, 0 !== this.hSS && (t.GetComponent(227)?.RemoveTag(this.hSS); this.hSS = 0);
        this.lSS = void 0;
        this._SS?.EndTask();
        this._SS = void 0;
        this.nlt = 0;
        this.uSS = !1;
        t = t.GetComponent(227);
        this.cSS && (t?.RemoveTag(1625828053); this.cSS = !1);
        this.B3S && (t?.RemoveTag(-855906961); this.B3S = !1)
    }
    mSS(t, i, e)
    {
        i = void 0 === i ? 0 : this.ySS(i, e);
        this.nSS !== i && (e = t.GetComponent(227)) && (0 !== this.nSS && e.RemoveTag(this.nSS), 0 !== i && e.AddTag(i); this.nSS = i)
    }
    ySS(t, i)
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
    gSS(t, i)
    {
        var e;
        this.lSS !== i && (i = (this.lSS = i) ? 1737808833 : -1127848891; this.hSS !== i) && (e = t.GetComponent(227)) && (0 !== this.hSS && e.RemoveTag(this.hSS), e.AddTag(i); this.hSS = i)
    }
    fSS()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        i = t?.Id ?? 0;
        this.nlt !== i && (this._SS?.EndTask(); this._SS = void 0; this.nlt = i; i = t?.GetComponent(227); this.uSS = i?.HasTag(t = -1942665030) ?? !1; this._SS = i?.ListenForTagAddOrRemove(t; this.dSS))
    }
    k3S(i)
    {
        i = i.GetComponent(227);
        if (i)
        {
            var e = !this.uSS;
            this.cSS !== e && (e ? i.AddTag(1625828053) : i.RemoveTag(1625828053); this.cSS = e);
            let t = !1;
            this.uSS && void 0 !== ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData && (e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(75)?.GetCurrentTarget?.Entity; t = e?.GetComponent(391)?.HasElementalCore() ?? !1);
            this.B3S !== t && (t ? i.AddTag(-855906961) : i.RemoveTag(-855906961); this.B3S = t)
        }
    }
}
exports.PlayerElementalFieldToggleAbility = PlayerElementalFieldToggleAbility;
//# sourceMappingURL=PlayerElementalFieldToggleAbility.js.map
