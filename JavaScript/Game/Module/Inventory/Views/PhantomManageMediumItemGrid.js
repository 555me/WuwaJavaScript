"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageMediumItemGrid = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    RED_TICK_HEX = "bf5c5c",
    TICK_COLOR_HEX = "663738",
    RED_TICK_ALPHA = .9;
class PhantomManageMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
        constructor() {
            super(...arguments), this.VJu = () => {
                this.Data && PhantomManageMediumItemGrid.CallbackListenerFocus && PhantomManageMediumItemGrid
                    .CallbackListenerFocus(this.Data)
            }
        }
        OnStart() {
            super.OnStart(), this.GetItemGridExtendToggle()
                .FocusListenerDelegate.Bind(this.VJu)
        }
        OnBeforeDestroy() {
            super.OnBeforeDestroy(), this.GetItemGridExtendToggle()
                .FocusListenerDelegate.Unbind()
        }
        OnRefresh(e, t, r) {
            this.Data = e, this.MRu(e)
        }
        MRu(e) {
            var t = e.GetConfig(),
                r = e.GetUniqueId(),
                t = t.QualityId,
                i = ModelManager_1.ModelManager.InventoryModel,
                a = this.Oqu(e),
                o = this.Y3u(e),
                d = {
                    Type: 4,
                    Data: e,
                    StarLevel: t,
                    IsNewVisible: i.IsNewAttributeItem(r),
                    IsLockVisible: e.GetIsLock(),
                    IsDeprecate: e.GetIsDeprecated(),
                    IsRedDotVisible: i.IsAttributeItemHasRedDot(r),
                    IsGreenSelected: a
                },
                e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r),
                i = e.GetCurrentSlotData();
            if (d.ItemConfigId = e.GetConfigId(!0), d.QualityId = t, d.Level = e.GetCost(), d
                .IsLevelTextUseChangeColor = !0, d.BottomText = "+" + e.GetPhantomLevel()
                .toString(), d.IsOmitBottomText = !0, 0 < i.length) {
                var s = i[0]?.SlotState ?? 0,
                    n = i[1]?.SlotState ?? 0,
                    m = i[2]?.SlotState ?? 0;
                switch (t) {
                    case 3:
                        d.VisionSlotStateList = [s];
                        break;
                    case 4:
                        d.VisionSlotStateList = [s, n];
                        break;
                    case 5:
                        d.VisionSlotStateList = [s, n, m]
                }
            }!a && ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(r) && (i = e
                    .GetUniqueId(), t = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(i),
                    r = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(i), d
                    .VisionRoleHeadInfo = {
                        RoleConfigId: t,
                        VisionUniqueId: i
                    }, d.IsMainVisionVisible = r), d.VisionFetterGroupId = e.GetFetterGroupId(), this.Apply(d), this
                .SetCheckTickPerformance(a, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX), this.SetSelected(o, !0)
        }
        RefreshByView(e) {
            this.MRu(e)
        }
        Y3u(e) {
            return !!PhantomManageMediumItemGrid.CallbackCheckTips && PhantomManageMediumItemGrid.CallbackCheckTips(
                e)
        }
        Oqu(e) {
            return !!PhantomManageMediumItemGrid.CallbackCheckSelect && PhantomManageMediumItemGrid
                .CallbackCheckSelect(e)
        }
        GetKey(e, t) {
            return e.GetUniqueId()
        }
    }(exports.PhantomManageMediumItemGrid = PhantomManageMediumItemGrid)
    .CallbackCheckSelect = void 0, PhantomManageMediumItemGrid.CallbackCheckTips = void 0, PhantomManageMediumItemGrid
    .CallbackListenerFocus = void 0;
//# sourceMappingURL=PhantomManageMediumItemGrid.js.map
