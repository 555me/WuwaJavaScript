"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryWeaponToggleItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryWeaponSuitActiveItem_1 = require("./HonamiStoryWeaponSuitActiveItem"),
    SUIT_ITEM_COUNT = 3;
class HonamiStoryWeaponToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.jRh = 0, this.Yam = 0, this.zYd = void 0, this.aam = [], this.$Yd = void 0,
            this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this.Cke = () => {
                var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .HonamiStoryWeaponUnlockSet) ?? new Set;
                e.delete(this.jRh), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.HonamiStoryWeaponUnlockSet, e), this.zYd?.(this), this
                    .SetNewItemShow()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UISprite]
        ], this.BtnBindInfo = [
            [5, this.Cke]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.aam = [];
        for (let e = 0; e < SUIT_ITEM_COUNT; e++) {
            var i = new HonamiStoryWeaponSuitActiveItem_1.HonamiStoryWeaponSuitActiveItem;
            this.aam.push(i), t.push(i.CreateThenShowByActorAsync(this.GetItem(1 + e)
                .GetOwner()))
        }
        await Promise.all(t), this.GetExtendToggle(5)
            ?.OnUndeterminedClicked.Add(this.Cke)
    }
    Refresh(e, t, i) {
        this.jRh = e.WeaponId, this.Yam = e.UseWay, e.EquipData && (this.$Yd = e.EquipData), this.RefreshItem()
    }
    RefreshItem() {
        this.GetItem(9)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1);
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(this.jRh);
        if (this.jRh <= 0 || void 0 === t) {
            this.GetItem(8)
                ?.SetUIActive(!1);
            var e = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? "SP_EquipBozaiLock" :
                "SP_EquipBozaiNor",
                e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            const s = this.GetSprite(13);
            this.SetSpriteByPath(e, s, !1, void 0, () => {
                s.GetOwner()
                    .GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())
                    .SetAllStateSprite(s.GetSprite())
            }), void s.SetUIActive(!0)
        } else {
            e = t.Config, t = t.IsUnlock;
            if (this.GetItem(7)
                ?.SetUIActive(!t), this.GetItem(6)
                ?.SetUIActive(t), t) {
                var i, t = e.SuitId;
                if (this.ham(t), 1 === this.Yam) {
                    let e = this.$Yd;
                    (e = e || ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(this.jRh)) && (
                        0 < (t = e.GetRoleId()) ? (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(
                            t), this.SetRoleIcon(i.RoleHeadIcon, this.GetTexture(10), t), this.GetItem(9)) : (
                            i = e.GetPosition(), this.GetText(12)
                            .SetText((i + 1)
                                .toString()), this.GetItem(11)))
                    ?.SetUIActive(!0)
                }
            }
            this.SetNewItemShow(!1), this.SetTextureByPath(e.IconToggle, this.GetTexture(0)), this.GetItem(8)
                ?.SetUIActive(!0), this.GetSprite(13)
                .SetUIActive(!1)
        }
    }
    RefreshCurSelectLightSprite(t) {
        if (this.GetSprite(14)
            .SetUIActive(!1), this.GetSprite(15)
            .SetUIActive(!1), 1 === this.Yam) {
            let e = this.$Yd;
            (e = e || ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(this.jRh)) && e
                .GetPosition() === t.GetPosition() && (this.GetSprite(14)
                    .SetUIActive(!0), this.GetSprite(15)
                    .SetUIActive(!0))
        }
    }
    ham(t) {
        let i = this.$Yd;
        i = i || ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(this.jRh);
        var s = Math.min(t.length, SUIT_ITEM_COUNT);
        for (let e = 0; e < s; e++) {
            var a = t[e];
            this.aam[e].Refresh({
                SuitId: a,
                EquipData: i
            }), this.aam[e].SetUiActive(!0)
        }
        for (let e = s; e < SUIT_ITEM_COUNT; e++) this.aam[e].SetUiActive(!1)
    }
    get WeaponId() {
        return this.jRh
    }
    GetEquipData() {
        return this.$Yd
    }
    BindWeaponToggleClick(e) {
        this.zYd = e
    }
    OnSelected() {
        this.GetExtendToggle(5)
            .SetToggleStateForce(1)
    }
    OnDeselected() {
        this.GetExtendToggle(5)
            .SetToggleStateForce(0)
    }
    Clear() {}
    GetKey(e, t) {
        return this.GridIndex
    }
    SetIsEnable(e) {
        this.RootItem?.SetAlpha(e ? 1 : .4), this.GetExtendToggle(5)
            ?.SetSelfInteractive(e)
    }
    SetNewItemShow(e = !0) {
        var t, i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStoryWeaponUnlockSet) ?? new Set;
        0 === this.Yam ? (t = 0 < i.size, this.GetItem(4)
            ?.SetUIActive(t)) : (t = i.has(this.jRh), this.GetItem(4)
            ?.SetUIActive(t)), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnHonamiStoryBackpackClickWeapon)
    }
    ResetToggleState() {
        this.GetExtendToggle(5)
            .SetToggleStateForce(0)
    }
}
exports.HonamiStoryWeaponToggleItem = HonamiStoryWeaponToggleItem;
//# sourceMappingURL=HonamiStoryWeaponToggleItem.js.map
