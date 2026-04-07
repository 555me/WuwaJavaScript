"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsPackItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class WuWuLogisticsPackItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AQo = 0, this.NTt = () => {}, this.jYe = () => {
            this.NTt?.(this.AQo)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    Refresh(t, e, i) {
        this.AQo = t, this.SetToggleSelect(e);
        t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetTaskPackageById(this.AQo), t && this.GetText(5)?.ShowTextNew(t.Title), e = "SP_TurntableNormal_Index0" + this.AQo, t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetSpriteByPath(t, this.GetSprite(4), !1), this.gJC()
    }
    gJC() {
        var t = this.GetItem(1),
            e = this.GetItem(2),
            i = this.GetItem(3),
            r = this.GetTexture(8),
            s = this.GetSprite(7),
            o = this.GetItem(6),
            a = (t?.SetUIActive(!1), e?.SetUIActive(!1), i?.SetUIActive(!1), r?.SetUIActive(!1), s?.SetUIActive(!1), o?.SetUIActive(!1), ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController.ActivityId),
            a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(a);
        a && (a = a.GetTaskPackById(this.AQo)) && (a.HadReward ? (i?.SetUIActive(!0), o?.SetUIActive(!0), s?.SetUIActive(!0)) : a.IsUnlock ? (e?.SetUIActive(!0), o?.SetUIActive(!1)) : (o?.SetUIActive(!0), t?.SetUIActive(!0), r?.SetUIActive(!0)))
    }
    OnSelected(t) {
        this.SetToggleSelect(!0)
    }
    OnDeselected(t) {
        this.SetToggleSelect(!1)
    }
    SetToggleSelect(t) {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, !1)
    }
}
exports.WuWuLogisticsPackItem = WuWuLogisticsPackItem;
//# sourceMappingURL=WuWuLogisticsPackItem.js.map