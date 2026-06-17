"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorParkourTaskTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MultiMotorParkourTaskTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = 0, this.ActivityData = void 0, this.OnToggleCallback = t => {}, this
            .N8e = () => {
                this.OnToggleCallback?.(this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIExtendToggleSpriteTransition],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .bLockStateOnSelect = !0
    }
    Refresh(t, i, s) {
        0 === (this.Pe = t) ? this.Dl0() : this.xl0(t)
    }
    Dl0() {
        this.GetSprite(1)
            ?.SetUIActive(!0);
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComRomeText_05"),
            t = (this.SetSpriteByPath(t, this.GetSprite(1), !1, void 0, () => {
                    this.GetUiExtendToggleSpriteTransition(3)
                        .SetAllStateSprite(this.GetSprite(1)
                            .GetSprite())
                }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "MultiMotorGlobalTask"), this
                .ActivityData?.HasGlobalRewardRedDot ?? !1);
        this.GetItem(4)
            ?.SetUIActive(t)
    }
    xl0(t) {
        this.GetSprite(1)
            ?.SetUIActive(!0);
        var t = this.ActivityData?.LevelDataMap.get(t),
            i = t?.Config;
        i && (this.SetSpriteByPath(i.LevelRomanSprite, this.GetSprite(1), !1, void 0, () => {
                this.GetUiExtendToggleSpriteTransition(3)
                    .SetAllStateSprite(this.GetSprite(1)
                        .GetSprite())
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name), this.GetItem(4)
            ?.SetUIActive(t?.HasRewardRedDot ?? !1))
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0)
    }
    GetKey(t, i) {
        return t
    }
}
exports.MultiMotorParkourTaskTabItem = MultiMotorParkourTaskTabItem;
//# sourceMappingURL=MultiMotorParkourTaskTabItem.js.map
