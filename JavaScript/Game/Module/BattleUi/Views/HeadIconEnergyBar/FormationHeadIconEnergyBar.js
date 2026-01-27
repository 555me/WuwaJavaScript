"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationHeadIconEnergyBar = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    HeadIconEnergyBarCommon_1 = require("./HeadIconEnergyBarCommon"),
    HeadIconEnergyBarFuLuoLuo_1 = require("./HeadIconEnergyBarFuLuoLuo"),
    HeadIconEnergyBarJiaBeiLiNa_1 = require("./HeadIconEnergyBarJiaBeiLiNa"),
    energyBarClassMap = new Map([
        [0, HeadIconEnergyBarCommon_1.HeadIconEnergyBarCommon],
        [1, HeadIconEnergyBarFuLuoLuo_1.HeadIconEnergyBarFuLuoLuo],
        [2, HeadIconEnergyBarJiaBeiLiNa_1.HeadIconEnergyBarJiaBeiLiNa]
    ]);
class FormationHeadIconEnergyBar {
    constructor() {
        this.Wn1 = [], this.hdt = new Map, this.Qn1 = new Set
    }
    InitParentItem(e, a) {
        this.Wn1[e] = a
    }
    RemoveEntity(e) {
        var a = this.hdt.get(e);
        a ? (this.hdt.delete(e), a.Destroy()) : this.Qn1.delete(e)
    }
    InitData(e, a, r, o) {
        var n, i = r?.EntityHandle?.Id;
        i && !this.Qn1.has(i) && (this.hdt.has(i) ? this.RefreshVisible(i, r.IsCurEntity, o) : (n = r.HeadIconEnergyBarConfig) && (a = a.PlayerId === ModelManager_1.ModelManager.PlayerInfoModel.GetId(), n.FormationVisible || a) ? (a = 0 <= o ? this.Wn1[o] : this.Wn1[0], this.cdt(a, r, i, n), this.RefreshVisible(i, r.IsCurEntity)) : this.Qn1.add(i))
    }
    RefreshVisible(e, a, r = -1) {
        e && (e = this.hdt.get(e)) && (a ? e.SetVisible(!1, 1) : (e.SetVisible(!0, 1), 0 <= r && (a = this.Wn1[r]) && e.ChangeParent(a)))
    }
    Destroy() {
        for (const e of this.hdt.values()) e.Destroy();
        this.hdt.clear(), this.Qn1.clear()
    }
    Tick(e) {
        for (const a of this.hdt.values()) a.Tick(e)
    }
    cdt(e, a, r, o) {
        var n = new(energyBarClassMap.get(o.Type) ?? HeadIconEnergyBarCommon_1.HeadIconEnergyBarCommon);
        n.InitData(a, o), this.hdt.set(r, n), n.InitByPath(e, o.PrefabPath), n.SetVisible(!0, 0)
    }
}
exports.FormationHeadIconEnergyBar = FormationHeadIconEnergyBar;
//# sourceMappingURL=FormationHeadIconEnergyBar.js.map