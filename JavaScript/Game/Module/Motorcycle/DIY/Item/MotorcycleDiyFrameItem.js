"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyFrameItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyFrameItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.iEg = 0, this.OnClickToggleBack = void 0, this.jbe = () => {
            this.iEg && this.OnClickToggleBack?.(this.iEg, this.GetExtendToggle(0), this.GetItem(6))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(e, t, s) {
        this.iEg = e.ItemId;
        var r = this.GetTexture(1),
            i = this.GetTexture(2),
            a = this.GetTexture(3),
            h = this.GetItem(4),
            o = this.GetItem(5),
            n = this.GetItem(6),
            c = this.GetItem(7),
            M = this.GetItem(8),
            g = (h.SetUIActive(!1), o.SetUIActive(!1), n.SetUIActive(!1), c.SetUIActive(!1), M.SetUIActive(!1), ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId()),
            d = g === e.ItemId;
        switch (ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e.ItemId)) {
            case 2:
            case 0:
                break;
            case 3:
                o.SetUIActive(!0), M.SetUIActive(d);
                break;
            case 4:
                c.SetUIActive(!0);
                break;
            case 1:
                h.SetUIActive(!0)
        }
        n.SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e.ItemId));
        g = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e.ItemId), n = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(g.QualityId), this.SetTextureByPath(g.ModelIconPath, r), this.SetTextureByPath(n.FramePath, i), this.SetTextureByPath(n.FrameShinePath, a), e = d ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(e, !1)
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyFrameItem = MotorcycleDiyFrameItem;
//# sourceMappingURL=MotorcycleDiyFrameItem.js.map