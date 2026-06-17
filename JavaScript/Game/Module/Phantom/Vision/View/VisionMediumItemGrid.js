"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class VisionMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.$8i = void 0, this.NOe = 0, this.Source = 0, this.RoleId = 0, this.Nji =
            void 0, this.Oji = void 0, this.kji = void 0, this.Fji = void 0, this.Vji = () => {
                this.kji?.(this, this.$8i)
            }, this.Hji = () => {
                this.Fji?.(this, this.$8i)
            }, this.RFe = () => {
                this.Nji?.(this.$8i, this.NOe)
            }
    }
    OnStart() {
        this.BindOnExtendToggleStateChanged(this.RFe), this.BindOnExtendTogglePress(this.Vji), this
            .BindOnExtendToggleRelease(this.Hji)
    }
    SetOnPointDownCallBack(e) {
        this.kji = e
    }
    SetOnPointUpCallBack(e) {
        this.Fji = e
    }
    SetClickToggleEvent(e) {
        this.Nji = e
    }
    OnSelected(e) {
        1 !== this.GetItemGridExtendToggle()
            .ToggleState && this.SetSelected(!0, !1), this.SetNewVisible(!1), this.SetRedDotVisible(
                ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListHasNew(this.$8i.GetConfigId())
                ), ModelManager_1.ModelManager.InventoryModel.RemoveNewAttributeItem(this.$8i.GetUniqueId()),
            ModelManager_1.ModelManager.InventoryModel.SaveNewAttributeItemUniqueIdList()
    }
    OnDeselected(e) {
        0 !== this.GetItemGridExtendToggle()
            .ToggleState && this.SetSelected(!1, !0)
    }
    SetOnRefreshEvent(e) {
        this.Oji = e
    }
    CheckSelectedState(e) {
        return e === this.$8i
    }
    OnRefresh(e, i, t) {
        this.$8i = e, this.NOe = t;
        var t = ModelManager_1.ModelManager.InventoryModel,
            s = e.GetUniqueId(),
            r = t.IsNewAttributeItem(s),
            t = t.GetPhantomItemData(s),
            o = e.GetCurrentSlotData(),
            a = e.GetQuality(),
            n = !r && ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListHasNew(e.GetConfigId()),
            h = this.xvC(e),
            l = {
                Type: 3,
                Data: e,
                ItemConfigId: e.GetConfigId(!0),
                BottomText: "+" + e.GetPhantomLevel()
                    .toString(),
                StarLevel: a,
                QualityId: a,
                IsLockVisible: t.GetIsLock(),
                IsDeprecate: t.GetIsDeprecated(),
                IsRedDotVisible: n,
                IsNewVisible: r,
                Level: e.GetCost(),
                IsLevelTextUseChangeColor: !0,
                FetterGroupId: e.GetFetterGroupId(),
                WarningPanelInfo: h
            };
        if (0 < o.length) {
            var d = o[0]?.SlotState ?? 1,
                M = o[1]?.SlotState ?? 1,
                g = o[2]?.SlotState ?? 1;
            switch (a) {
                case 3:
                    l.VisionSlotStateList = [d];
                    break;
                case 4:
                    l.VisionSlotStateList = [d, M];
                    break;
                case 5:
                    l.VisionSlotStateList = [d, M, g]
            }
        }
        ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(s) && (t = ControllerHolder_1
                .ControllerHolder.PhantomBattleController.GetEquipRole(s), n = ModelManager_1.ModelManager
                .PhantomBattleModel.CheckPhantomIsMain(s), l.VisionRoleHeadInfo = {
                    RoleConfigId: t,
                    VisionUniqueId: s
                }, l.IsMainVisionVisible = n), this.Apply(l), 0 !== this.GetItemGridExtendToggle()
            .ToggleState && this.SetSelected(!1, !0), this.Oji?.(this)
    }
    xvC(e) {
        if (1 === this.Source) {
            var e = e.GetIncrId(),
                i = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo;
            if (!i.GetPhantomCanUse(e, this.RoleId)) return i = i.GetPhantomOccupyRoleId(e, this.RoleId), e =
                ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i), {
                    TipText: ConfigManager_1.ConfigManager.TextConfig.GetMultiText("WheelTower_Occupy_Tip"),
                    IconPath: e.Card
                }
        }
    }
}
exports.VisionMediumItemGrid = VisionMediumItemGrid;
//# sourceMappingURL=VisionMediumItemGrid.js.map
