"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisDaysItem = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ArtemisActivityController_1 = require("./ArtemisActivityController");
class ArtemisDaysItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.hma = 0, this.Dxt = !1, this.NTt = () => {}, this.Nkf = UE.Color.FromHex(
                "838383"), this.Vkf = UE.Color.FromHex("FFFFFF"), this.Hkf = UE.Color.FromHex("212224"), this
            .jkf = UE.Color.FromHex("838383"), this.jYe = () => {
                this.Dxt && this.GetExtendToggle(0)
                    ?.SetToggleState(0), this.NTt(this.hma)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIArtText],
            [4, UE.UIItem],
            [5, UE.UIArtText]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    Refresh(t, i, s) {
        var e;
        t && (this.hma = t.Index, e = "0" + (t.Index + 1), this.GetArtText(3)
            ?.SetText(e), this.GetArtText(5)
            ?.SetText(e), this.UpdateState(t.State))
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    UpdateState(t) {
        this.Dxt = 0 === t;
        var i = !this.Dxt && this.hma === ArtemisActivityController_1.ArtemisActivityController.CurrentDayIndex;
        this.GetExtendToggle(0)
            .bLockStateOnSelect = !this.Dxt, this.GetItem(4)
            .SetUIActive(this.Dxt), this.$kf(i, t ?? 0), this.GetExtendToggle(0)
            ?.SetToggleState(i ? 1 : 0), this.LoadMaterial(1 === t)
    }
    $kf(t, i) {
        var s = 2 === i,
            e = t && 1 === i;
        this.GetArtText(3)
            ?.SetUIActive(!e), this.GetArtText(5)
            ?.SetUIActive(e), this.GetTexture(2)
            .SetUIActive(s);
        let r = this.Vkf;
        t ? r = this.Hkf : s ? r = this.Nkf : 0 === i && (r = this.jkf), this.GetArtText(3)
            .SetColor(r), this.GetArtText(5)
            .SetColor(r), s && this.GetTexture(2)
            .SetColor(r)
    }
    LoadMaterial(t) {
        t ? (t = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MI_GlitchAimis")) &&
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.MaterialInterface, t => {
                this.GetArtText(3)
                    ?.SetCustomUIMaterial(t), this.GetArtText(5)
                    ?.SetCustomUIMaterial(t)
            }, 102, this.MemoryTag) : (this.GetArtText(3)
                ?.SetCustomUIMaterial(void 0), this.GetArtText(5)
                ?.SetCustomUIMaterial(void 0))
    }
}
exports.ArtemisDaysItem = ArtemisDaysItem;
//# sourceMappingURL=ArtemisDaysItem.js.map
