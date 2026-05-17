"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InventoryMediumItemGrid = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    RED_TICK_HEX = "bf5c5c",
    TICK_COLOR_HEX = "663738",
    RED_TICK_ALPHA = .9;
class InventoryMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.rdi = void 0, this.ndi = void 0
    }
    OnStart() {
        this.SetUseFixedAsync(!0)
    }
    OnRefresh(e, t, i) {
        var r = (this.rdi = e).GetItemViewInfo(),
            o = r.ItemDataType,
            s = r.QualityId,
            l = 1 === e.GetItemOperationType(),
            a = {
                Type: 4,
                Data: e,
                ItemConfigId: e.GetConfigId(),
                StarLevel: s,
                IsNewVisible: r.IsNewItem,
                IsLockVisible: r.IsLock,
                IsDeprecate: r.IsDeprecate,
                CoolDown: this.GetRemainingCoolDownTime(),
                TotalCoolDown: this.GetTotalCoolDownTime(),
                IsRedDotVisible: r.HasRedDot,
                IsDisable: l && !e.IsItemCanDestroy(),
                IsCheckTick: r.IsSelectOn
            };
        switch (o) {
            case 0:
                this.N8p(a, e, r);
                break;
            case 2:
                this.V8p(a);
                break;
            case 3:
                this.H8p(a, s);
                break;
            default:
                a.BottomText = e.GetCount().toString()
        }
        this.Apply(a), this.SetCheckTickPerformance(r.IsSelectOn, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX), this.SetSelected(t)
    }
    N8p(e, t, i) {
        var r, o = this.rdi.GetItemDataBase(),
            i = (i.SelectOnNum ? (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleChosen_text"), r = StringUtils_1.StringUtils.Format(r, i.SelectOnNum.toString(), t.GetCount().toString()), e.BottomText = r) : e.BottomText = t.GetCount().toString(), e.IsTimeFlagVisible = o.IsLimitTimeItem(), e.BuffIconType = o.GetConfig().ItemBuffType, e.IsOmitBottomText = !1, ModelManager_1.ModelManager.RoleDevelopModel);
        i && 0 !== i.DevTargetRoleId && (r = t.GetConfigId(), ModelManager_1.ModelManager.InventoryModel.IsResourceOrMaterialTab()) && i.IsDevelopRoleNeedItem(r) && (e.RoleHeadInfo = {
            RoleConfigId: i.DevTargetRoleId
        })
    }
    V8p(e) {
        var t = this.rdi.GetItemDataBase().GetUniqueId(),
            t = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(t);
        e.BottomTextId = "Text_LevelShow_Text", e.BottomTextParameter = [t.GetLevel()], e.Level = t.GetResonanceLevel(), e.RoleHeadInfo = {
            RoleConfigId: t.GetRoleId()
        }
    }
    H8p(e, t) {
        var i, r, o = this.rdi.GetItemDataBase().GetUniqueId(),
            s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o),
            l = s.GetCurrentSlotData();
        e.ItemConfigId = s.GetConfigId(!0), e.QualityId = t, e.Level = s.GetCost(), e.IsLevelTextUseChangeColor = !0, e.BottomText = "+" + s.GetPhantomLevel().toString(), e.IsOmitBottomText = !0, 0 < l.length && (i = l[0]?.SlotState, r = l[1]?.SlotState, l = l[2]?.SlotState, e.VisionSlotStateList = this.j8p(t, i ?? 0, r ?? 0, l ?? 0)), ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(o) && (t = s.GetUniqueId(), i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(t), r = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(t), e.VisionRoleHeadInfo = {
            RoleConfigId: i,
            VisionUniqueId: t
        }, e.IsMainVisionVisible = r), e.VisionFetterGroupId = s.GetFetterGroupId()
    }
    j8p(e, t, i, r) {
        switch (e) {
            case 3:
                return [t];
            case 4:
                return [t, i];
            case 5:
                return [t, i, r];
            default:
                return
        }
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    GetRemainingCoolDownTime() {
        var e = this.rdi.GetConfigId();
        return ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(e)
    }
    GetTotalCoolDownTime() {
        var e = this.rdi.GetConfigId();
        return ModelManager_1.ModelManager.BuffItemModel.GetBuffItemTotalCdTime(e)
    }
    RefreshCoolDown() {
        var e = this.GetRemainingCoolDownTime(),
            t = this.GetTotalCoolDownTime();
        this.SetCoolDown(e, t)
    }
    BindOnItemButtonClickedCallback(e) {
        this.ndi = e
    }
    OnExtendToggleStateChanged(e) {
        this.ndi && this.ndi(this.rdi)
    }
}
exports.InventoryMediumItemGrid = InventoryMediumItemGrid;
//# sourceMappingURL=InventoryMediumItemGrid.js.map