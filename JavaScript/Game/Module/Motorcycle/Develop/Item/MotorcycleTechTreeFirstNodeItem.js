"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeFirstNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeLevelItem_1 = require("./MotorcycleTechTreeLevelItem");
class MotorcycleTechTreeFirstNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Node = void 0, this.GLl = void 0, this.OnClickToggleBack = void 0, this.j1a =
            () => new MotorcycleTechTreeLevelItem_1.MotorcycleTechTreeLevelItem, this.vmf = () => {
                this.OnClickToggleBack?.(this.Node, this.GetExtendToggle(0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.vmf]
        ]
    }
    OnStart() {
        this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.j1a)
    }
    async RefreshNodeAsync() {
        await this.RefreshNodeAsyncByData(this.Node)
    }
    async RefreshNodeAsyncByData(e) {
        if (e) {
            this.Node = e;
            var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId),
                i = this.Node.Status,
                r = 1 === i,
                i = 0 === i,
                s = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsPreNodeActivated(e),
                a = (this.GetItem(4)
                    .SetUIActive(!1), ModelManager_1.ModelManager.MotorcycleDevelopModel.CanUpgradeNode(e)),
                o = (i ? this.GetItem(4)
                    .SetUIActive(s && a) : r && (i = e.NodeLevel >= t.TechLv.length, this.GetItem(4)
                        .SetUIActive(!i && a)), e.NodeLevel),
                h = [];
            for (let e = 0; e < t.TechLv.length; e++) {
                var n = {
                    TargetLevel: e + 1,
                    CurLevel: o
                };
                h.push(n)
            }
            s = [this.SetTextureAsync(t.Icon, this.GetTexture(1)), this.GLl.RefreshByDataAsync(h)];
            await Promise.all(s)
        }
    }
    SelectNode() {
        this.vmf()
    }
}
exports.MotorcycleTechTreeFirstNodeItem = MotorcycleTechTreeFirstNodeItem;
//# sourceMappingURL=MotorcycleTechTreeFirstNodeItem.js.map
