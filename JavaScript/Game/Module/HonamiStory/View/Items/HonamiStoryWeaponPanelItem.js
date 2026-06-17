"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeaponPanelItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryWeaponToggleItem_1 = require("./HonamiStoryWeaponToggleItem"),
    BARSPRITE_MAP = new Map([
        [1, "SP_Offensive"],
        [2, "SP_Exploration"],
        [3, "SP_Survivability"]
    ]);
class HonamiStoryWeaponPanelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this
            .izd = void 0, this.rzd = void 0, this.oam = [], this.ozd = () => {
                var e = new HonamiStoryWeaponToggleItem_1.HonamiStoryWeaponToggleItem;
                return e.BindWeaponToggleClick(this.izd), this.oam.push(e), e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.rzd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.ozd)
    }
    async RefreshAsync(e, t, i) {
        var a = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponDataListByType(e),
            o = [],
            n = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(BARSPRITE_MAP.get(e)) ?? "",
            n = (this.SetSpriteByPath(n, this.GetSprite(3), !1), "HonamiStory_Weapon_Type_" + e),
            r = (this.GetText(2)
                ?.ShowTextNew(n), HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon());
        a.sort((e, t) => e.WeaponId - t.WeaponId);
        for (const s of a)(!r || void 0 !== ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(s
            .WeaponId)) && o.push({
            WeaponId: s.WeaponId,
            UseWay: 1
        });
        await this.rzd.RefreshByDataAsync(o)
    }
    BindWeaponToggleClick(e) {
        this.izd = e
    }
    GetWeaponToggleList() {
        return this.oam
    }
    Clear() {}
    OnSelected(e) {}
    OnDeselected(e) {}
    GetKey(e, t) {
        return this.GridIndex
    }
}
exports.HonamiStoryWeaponPanelItem = HonamiStoryWeaponPanelItem;
//# sourceMappingURL=HonamiStoryWeaponPanelItem.js.map
