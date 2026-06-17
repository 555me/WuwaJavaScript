"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BuildingGridModel = exports.BuildingGridCellModel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Pool_1 = require("../../../Core/Container/Pool"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TowerDefenseEventEntityModel_1 = require("../TowerDefenseEvent/Model/TowerDefenseEventEntityModel");
class BuildingGridCellModel {
    constructor() {
        this.GridId = "", this.X = 0, this.Y = 0, this.CreatureId = 0
    }
}
exports.BuildingGridCellModel = BuildingGridCellModel;
class BuildingGridModel extends ModelBase_1.ModelBase {
        constructor() {
            super(...arguments), this.WKu = new Map
        }
        UpdateGridCell(e) {
            var i = e.lEu?.jfu;
            if (!i) return !1;
            var r = i.bPu,
                l = i.iPs,
                i = i.rPs,
                d = UE.KuroBuildingGridSubsystem.K2_FindBuildingGrid(GlobalData_1.GlobalData.World, r);
            if (!d) return !1;
            if (BuildingGridModel.QKu.X = l, BuildingGridModel.QKu.Y = i, !d.GetCellIndex(BuildingGridModel.QKu,
                    BuildingGridModel.KKu)) return !1;
            d = (0, puerts_1.$unref)(BuildingGridModel.KKu);
            let t = this.WKu.get(r);
            if (!t) {
                if (!e.lWn) return !1;
                t = new Map, this.WKu.set(r, t)
            }
            let o = t.get(d);
            if (!o) {
                if (!e.lWn) return !1;
                o = (o = BuildingGridModel.XKu.Get()) || BuildingGridModel.XKu.Create(), t.set(d, o)
            }
            return e.lWn ? (o.GridId = r, o.X = l, o.Y = i, o.CreatureId = 0, e.lEu?.uEu ? o.CreatureId = -1 : e.lEu
                ?._Eu && (o.CreatureId = MathUtils_1.MathUtils.LongToNumber(e.lEu._Eu.s5n))) : (t.delete(d),
                0 === t.size && this.WKu.delete(r), BuildingGridModel.XKu.Put(o)), !0
        }
        IsCellPolluted(e, i) {
            e = this.WKu.get(e);
            if (e) {
                e = e.get(i);
                if (e) {
                    i = ModelManager_1.ModelManager.TowerDefenseEventModel.GetEntity(e.CreatureId);
                    if (i && (0, TowerDefenseEventEntityModel_1.isTypeOfSpecialCellBaseInfo)(i))
                        if (2 === i.CellType) return i.Uid
                }
            }
            return -1
        }
        OnLeaveLevel() {
            for (const e of this.WKu.values()) {
                for (const i of e.values()) BuildingGridModel.XKu.Put(i);
                e.clear()
            }
            return this.WKu.clear(), BuildingGridModel.XKu.Clear(), super.OnLeaveLevel()
        }
    }(exports.BuildingGridModel = BuildingGridModel)
    .XKu = new Pool_1.Pool(100, () => new BuildingGridCellModel), BuildingGridModel.QKu = new UE
    .KuroBuildingGridCellVector, BuildingGridModel.KKu = (0, puerts_1.$ref)(0);
//# sourceMappingURL=BuildingGridModel.js.map
