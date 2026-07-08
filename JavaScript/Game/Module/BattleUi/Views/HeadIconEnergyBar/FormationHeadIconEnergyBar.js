"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationHeadIconEnergyBar = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
HeadIconEnergyBarCommon_1 = require("./HeadIconEnergyBarCommon");
HeadIconEnergyBarDaniya_1 = require("./HeadIconEnergyBarDaniya");
HeadIconEnergyBarFuLuoLuo_1 = require("./HeadIconEnergyBarFuLuoLuo");
HeadIconEnergyBarJiaBeiLiNa_1 = require("./HeadIconEnergyBarJiaBeiLiNa");
HeadIconEnergyBarRuibeika_1 = require("./HeadIconEnergyBarRuibeika");
HeadIconEnergyBarXigelika_1 = require("./HeadIconEnergyBarXigelika");
HeadIconEnergyBarSuisui_1 = require("./HeadIconEnergyBarSuisui");
energyBarClassMap = new Map([[0, HeadIconEnergyBarCommon_1.HeadIconEnergyBarCommon], [1, HeadIconEnergyBarFuLuoLuo_1.HeadIconEnergyBarFuLuoLuo], [2, HeadIconEnergyBarJiaBeiLiNa_1.HeadIconEnergyBarJiaBeiLiNa], [3, HeadIconEnergyBarDaniya_1.HeadIconEnergyBarDaniya], [4, HeadIconEnergyBarXigelika_1.HeadIconEnergyBarXigelika], [5, HeadIconEnergyBarRuibeika_1.HeadIconEnergyBarRuibeika], [6, HeadIconEnergyBarSuisui_1.HeadIconEnergyBarSuisui]]);
class FormationHeadIconEnergyBar
{
    constructor()
    {
        this.Wn1 = [];
        this.hdt = new Map;
        this.Qn1 = new Set
    }
    InitParentItem(e, a)
    {
        this.Wn1[e] = a
    }
    RemoveEntity(e)
    {
        var a = this.hdt.get(e);
        a ? (this.hdt.delete(e), a.Destroy()) : this.Qn1.delete(e)
    }
    InitData(e, a, r, n)
    {
        var i;
        o = r?.EntityHandle?.Id;
        o && !this.Qn1.has(o) && (this.hdt.has(o) ? this.RefreshVisible(o, r.IsCurEntity, n) : (i = r.HeadIconEnergyBarConfig) && (a = a.PlayerId === ModelManager_1.ModelManager.PlayerInfoModel.GetId(), i.FormationVisible || a) ? (a = 0 <= n ? this.Wn1[n] : this.Wn1[0]; this.cdt(a, r, o, i); this.RefreshVisible(o, r.IsCurEntity)) : this.Qn1.add(o))
    }
    RefreshVisible(e, a; r = -1)
    {
        e && (e = this.hdt.get(e)) && (a ? e.SetVisible(!1, 1) : (e.SetVisible(!0, 1), 0 <= r && (a = this.Wn1[r]) && e.ChangeParent(a)))
    }
    Destroy()
    {
        for (const e of this.hdt.values()) e.Destroy();
        this.hdt.clear();
        this.Qn1.clear()
    }
    Tick(e)
    {
        for (const a of this.hdt.values()) a.Tick(e)
    }
    cdt(e, a, r, n)
    {
        var i = new(energyBarClassMap.get(n.Type) ?? HeadIconEnergyBarCommon_1.HeadIconEnergyBarCommon);
        i.InitData(a, n);
        this.hdt.set(r, i), i.InitByPath(e, n.PrefabPath);
        i.SetVisible(!0, 0)
    }
}
exports.FormationHeadIconEnergyBar = FormationHeadIconEnergyBar;
//# sourceMappingURL=FormationHeadIconEnergyBar.js.map
