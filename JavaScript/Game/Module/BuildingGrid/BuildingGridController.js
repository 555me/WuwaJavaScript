"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BuildingGridController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager");
class BuildingGridController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return Net_1.Net.Register(28412, BuildingGridController.HKu), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(28412), !0
        }
        static Kod(e, r, t, o, l) {
            UE.KuroBuildingGridSubsystem.K2_ForEachIntersectingCell(GlobalData_1.GlobalData.World, e.ToUeVector(),
                r, t, o, (0, puerts_1.toManualReleaseDelegate)(l)), (0, puerts_1.releaseManualReleaseDelegate)(
                l)
        }
        static LandFireGrids(e, r, o, l) {
            this.Kod(e, r, !0, 1, (e, r, t) => {
                o && 0 < ModelManager_1.ModelManager.BuildingGridModel.IsCellPolluted(e, t) || l(e, r)
            })
        }
        static PolluteGrids(e, r) {
            const o = [];
            return this.Kod(e, r, !0, 7, (e, r, t) => {
                0 < ModelManager_1.ModelManager.BuildingGridModel.IsCellPolluted(e, t) || ((t = Protocol_1
                        .Aki.Protocol.jfu.create())
                    .bPu = e, t.iPs = r.X, t.rPs = r.Y, t.Nfu = 0, o.push(t))
            }), o
        }
    }(exports.BuildingGridController = BuildingGridController)
    .HKu = e => {
        ModelManager_1.ModelManager.BuildingGridModel.UpdateGridCell(e)
    };
//# sourceMappingURL=BuildingGridController.js.map
