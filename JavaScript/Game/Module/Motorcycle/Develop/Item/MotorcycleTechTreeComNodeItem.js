"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeComNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeLevelItem_1 = require("./MotorcycleTechTreeLevelItem");
class MotorcycleTechTreeComNodeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Node = void 0, this.GLl = void 0, this.OnClickToggleBack = void 0, this.j1a =
            () => new MotorcycleTechTreeLevelItem_1.MotorcycleTechTreeLevelItem, this.vmf = () => {
                this.OnClickToggleBack?.(this.Node, this.GetExtendToggle(0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [9, UE.UISprite],
            [3, UE.UIItem],
            [2, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.vmf]
        ]
    }
    OnStart() {
        this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.j1a)
    }
    Refresh(e, t, r) {
        this.RefreshNodeAsyncByData(e)
    }
    async RefreshNodeAsyncByData(e) {
        if (e) {
            this.Node = e;
            var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId),
                r = e.Status,
                i = -1 === r,
                s = 1 === r,
                r = 0 === r,
                o = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsPreNodeActivated(e),
                a = this.GetItem(8),
                h = this.GetSprite(9),
                c = this.GetTexture(2),
                n = this.GetItem(6),
                i = (a.SetUIActive(!1), h.SetUIActive(!1), c.SetChangeColor(!1, c.changeColor), n.SetUIActive(!
                        1), this.GetItem(10)
                    .SetUIActive(i), this.GetItem(5)
                    .SetUIActive(i), ModelManager_1.ModelManager.MotorcycleDevelopModel.CanUpgradeNode(e)),
                l = (r ? (a.SetUIActive(!0), h.SetUIActive(!1), n.SetUIActive(o && i)) : s && (r = e
                    .NodeLevel >= t.TechLv.length, a.SetUIActive(!0), h.SetUIActive(!0), c.SetChangeColor(!
                        0, c.changeColor), n.SetUIActive(!r && i)), e.NodeLevel),
                M = [];
            for (let e = 0; e < t.TechLv.length; e++) {
                var d = {
                    TargetLevel: e + 1,
                    CurLevel: l
                };
                M.push(d)
            }
            o = [this.SetTextureAsync(t.Icon, this.GetTexture(2)), this.SetTextureAsync(t.Icon, this.GetTexture(
                4)), this.GLl.RefreshByDataAsync(M)];
            await Promise.all(o)
        }
    }
    SelectNode() {
        this.vmf()
    }
}
exports.MotorcycleTechTreeComNodeItem = MotorcycleTechTreeComNodeItem;
//# sourceMappingURL=MotorcycleTechTreeComNodeItem.js.map
