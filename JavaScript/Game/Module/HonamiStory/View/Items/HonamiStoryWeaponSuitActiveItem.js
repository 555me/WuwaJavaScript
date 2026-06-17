"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeaponSuitActiveItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    START_SHOW_MIN_COUNT = 2;
class HonamiStoryWeaponSuitActiveItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yvm = void 0, this.E0i = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnBeforeCreateImplement() {
        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.yvm)
    }
    Refresh(e) {
        var i, t = e.SuitId,
            e = e.EquipData?.IsSuitActivate(t),
            t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponSuitData(t),
            t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetPluginSubType(t.WeaponPluginType);
        let r = 0;
        e && (i = e.NeedCount - START_SHOW_MIN_COUNT, i = e.CurCount - i, (e = e.CurCount >= e.NeedCount) &&
            e !== this.E0i && this.yvm?.PlaySequence("Burst"), this.E0i = e, r = 2 <= i ? 2 : 1 <= i ? 1 : 0
            );
        e = {
            [0]: t.ActiveSpritePath,
            1: t.ActiveOneSpritePath,
            2: t.ActiveAllSpritePath
        } [r] || t.ActiveSpritePath;
        0 < e.length && this.SetSpriteByPath(e, this.GetSprite(0), !0)
    }
}
exports.HonamiStoryWeaponSuitActiveItem = HonamiStoryWeaponSuitActiveItem;
//# sourceMappingURL=HonamiStoryWeaponSuitActiveItem.js.map
