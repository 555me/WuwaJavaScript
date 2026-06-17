"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureScrollItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FurnitureScrollItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnItemSelectedDelegate = void 0, this
            .OnItemUnSelectedDelegate = void 0, this.CanToggleChangedDelegate = void 0, this
            .OnPointUpCallBackDelegate = void 0, this.OnPointerEnterDelegate = void 0, this.Yai = t => {
                1 === t ? this.OnItemSelectedDelegate?.(this.GridIndex) : this.OnItemUnSelectedDelegate?.(this
                    .GridIndex)
            }, this.MUt = () => !this.CanToggleChangedDelegate || this.CanToggleChangedDelegate(this.GridIndex),
            this.fKc = () => {
                this.OnPointUpCallBackDelegate?.(this.GridIndex)
            }, this.Rqg = () => {
                this.OnPointerEnterDelegate?.(this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    OnStart() {
        var t = this.GetExtendToggle(0);
        t.CanExecuteChange.Bind(this.MUt), t.OnPointUpCallBack.Bind(this.fKc), t.OnPointEnterCallBack.Bind(this
            .Rqg)
    }
    Refresh(t, s, i) {
        this.Pe = t, this.RefreshItemToggle(!0), this.RefreshCheckItem(), this.RefreshFurnitureIcon(), this
            .RefreshCount(), this.RefreshAtmosphere(), this.RefreshLock(), this.RefreshBan(), this
            .RefreshRoleIcon(), this.RefreshRedDot(), this.RefreshQuality()
    }
    RefreshItemToggle(t = !1) {
        var s = this.Pe?.IsSelected ?? !1 ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleStateForce(s, !1, !1, t)
    }
    RefreshCheckItem() {
        var t = this.Pe?.IsCheck ?? !1;
        this.GetItem(4)
            .SetUIActive(t)
    }
    RefreshFurnitureIcon() {
        var t = this.Pe?.FurnitureConfig;
        this.SetTextureByPath(t?.Icon ?? "", this.GetTexture(2))
    }
    RefreshCount() {
        var t = this.Pe?.IsLock ?? !1,
            s = this.Pe?.LeftCount ?? 0,
            i = this.Pe?.FurnitureConfig?.LimitCount ?? 0;
        this.GetItem(6)
            .SetUIActive(!t && 0 < i), t || this.GetText(7)
            .SetText(s + "/" + i)
    }
    RefreshBan() {
        var t = this.Pe?.FurnitureConfig?.LimitCount ?? 0,
            s = this.Pe?.LeftCount ?? 0,
            i = this.Pe?.IsLock ?? !1,
            h = this.Pe?.IsSelected ?? !1;
        this.GetItem(3)
            .SetUIActive(!i && !h && 0 < t && s <= 0)
    }
    RefreshRoleIcon() {
        var t = this.Pe?.FurnitureConfig,
            s = 2 === t?.SourceType;
        this.GetItem(12)
            .SetUIActive(s), s && this.SetTextureShowUntilLoaded(t?.RoleIconPath ?? "", this.GetTexture(5))
    }
    RefreshAtmosphere() {
        var t = this.Pe?.FurnitureConfig;
        this.GetText(9)
            .SetText(t?.Atmosphere.toString() ?? "")
    }
    RefreshLock() {
        this.GetItem(10)
            .SetUIActive(this.Pe?.IsLock ?? !1)
    }
    RefreshRedDot() {
        this.GetItem(11)
            .SetUIActive(this.Pe?.RedDotShowState ?? !1)
    }
    RefreshQuality() {
        var t = this.Pe?.FurnitureConfig?.QualityId ?? 0,
            t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureQualityConfig(t),
            t = UE.Color.FromHex(t?.ScrollItemColor ?? "");
        this.GetSprite(1)
            .SetColor(t)
    }
}
exports.FurnitureScrollItem = FurnitureScrollItem;
//# sourceMappingURL=FurnitureScrollItem.js.map
