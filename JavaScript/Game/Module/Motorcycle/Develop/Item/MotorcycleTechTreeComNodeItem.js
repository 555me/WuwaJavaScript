"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeComNodeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeLevelItem_1 = require("./MotorcycleTechTreeLevelItem");
class MotorcycleTechTreeComNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Node = void 0, this.GLl = void 0, this.OnClickToggleBack = void 0, this.j1a = () => new MotorcycleTechTreeLevelItem_1.MotorcycleTechTreeLevelItem, this.vmf = () => {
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
    async RefreshNodeAsync() {
        await this.RefreshNodeAsyncByData(this.Node)
    }
    async RefreshNodeAsyncByData(e) {
        if (e) {
            this.Node = e;
            var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId),
                i = e.Status,
                s = -1 === i,
                r = 1 === i,
                i = 0 === i,
                a = ModelManager_1.ModelManager.MotorcycleDevelopModel.IsPreNodeActivated(e),
                o = this.GetItem(8),
                h = this.GetSprite(9),
                n = this.GetTexture(2),
                c = this.GetItem(6),
                s = (o.SetUIActive(!1), h.SetUIActive(!1), n.SetChangeColor(!1, n.changeColor), c.SetUIActive(!1), this.GetItem(10).SetUIActive(s), this.GetItem(5).SetUIActive(s), ModelManager_1.ModelManager.MotorcycleDevelopModel.CanUpgradeNode(e)),
                l = (i ? (o.SetUIActive(!0), h.SetUIActive(!1), c.SetUIActive(a && s)) : r && (i = e.NodeLevel >= t.TechLv.length, o.SetUIActive(!0), h.SetUIActive(!0), n.SetChangeColor(!0, n.changeColor), c.SetUIActive(!i && s)), e.NodeLevel),
                M = [];
            for (let e = 0; e < t.TechLv.length; e++) {
                var u = {
                    TargetLevel: e + 1,
                    CurLevel: l
                };
                M.push(u)
            }
            a = [this.SetTextureAsync(t.Icon, this.GetTexture(2)), this.SetTextureAsync(t.Icon, this.GetTexture(4)), this.GLl.RefreshByDataAsync(M)];
            await Promise.all(a)
        }
    }
    SelectNode() {
        this.vmf()
    }
}
exports.MotorcycleTechTreeComNodeItem = MotorcycleTechTreeComNodeItem;
//# sourceMappingURL=MotorcycleTechTreeComNodeItem.js.map