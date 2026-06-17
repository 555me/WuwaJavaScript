"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InventoryMediumItemGrid = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    RoleDevelopUtil_1 = require("../../RoleUi/RoleDevelop/RoleDevelopUtil"),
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
        var o = (this.rdi = e)
            .GetItemViewInfo(),
            r = o.ItemDataType,
            l = o.QualityId,
            s = 1 === e.GetItemOperationType(),
            a = {
                Type: 4,
                Data: e,
                ItemConfigId: e.GetConfigId(),
                StarLevel: l,
                IsNewVisible: o.IsNewItem,
                IsLockVisible: o.IsLock,
                IsDeprecate: o.IsDeprecate,
                CoolDown: this.GetRemainingCoolDownTime(),
                TotalCoolDown: this.GetTotalCoolDownTime(),
                IsRedDotVisible: o.HasRedDot,
                IsDisable: s && !e.IsItemCanDestroy(),
                IsCheckTick: o.IsSelectOn
            };
        switch (r) {
            case 0:
                this.uQp(a, e, o);
                break;
            case 2:
                this.cQp(a);
                break;
            case 3:
                this.dQp(a, l);
                break;
            default:
                a.BottomText = e.GetCount()
                    .toString()
        }
        this.Apply(a), this.SetCheckTickPerformance(o.IsSelectOn, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX),
            this.SetSelected(t)
    }
    uQp(e, t, i) {
        var o, r = this.rdi.GetItemDataBase(),
            i = (i.SelectOnNum ? (o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "Text_ItemRecycleChosen_text"), o = StringUtils_1.StringUtils.Format(o, i.SelectOnNum
                    .toString(), t.GetCount()
                    .toString()), e.BottomText = o) : e.BottomText = t.GetCount()
                .toString(), e.IsTimeFlagVisible = r.IsLimitTimeItem(), e.BuffIconType = r.GetConfig()
                .ItemBuffType, e.IsOmitBottomText = !1, ModelManager_1.ModelManager.RoleDevelopModel);
        i && 0 !== i.DevTargetRoleId && (o = t.GetConfigId(), r = 2 === (t = ModelManager_1.ModelManager
                .InventoryModel)
            .GetCurrentMainTypeId() && r.GetShowTypeList()
            .includes(12), t.IsResourceOrMaterialTab() || r) && i.IsDevelopRoleNeedItem(o) && (t = i
            .DevTargetRoleId, r = RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(t) ? i
            .GetRoleDevelopData(t)
            .GetDevelopRoleData()
            .GetRoleSmallIconPath() : "", e.RoleHeadInfo = {
                RoleConfigId: t,
                RoleIconPath: r
            })
    }
    cQp(e) {
        var t = this.rdi.GetItemDataBase()
            .GetUniqueId(),
            t = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(t);
        e.BottomTextId = "Text_LevelShow_Text", e.BottomTextParameter = [t.GetLevel()], e.Level = t
            .GetResonanceLevel(), e.RoleHeadInfo = {
                RoleConfigId: t.GetRoleId()
            }
    }
    dQp(e, t) {
        var i, o, r = this.rdi.GetItemDataBase()
            .GetUniqueId(),
            l = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r),
            s = l.GetCurrentSlotData();
        e.ItemConfigId = l.GetConfigId(!0), e.QualityId = t, e.Level = l.GetCost(), e
            .IsLevelTextUseChangeColor = !0, e.BottomText = "+" + l.GetPhantomLevel()
            .toString(), e.IsOmitBottomText = !0, 0 < s.length && (i = s[0]?.SlotState, o = s[1]?.SlotState, s =
                s[2]?.SlotState, e.VisionSlotStateList = this.mQp(t, i ?? 0, o ?? 0, s ?? 0)),
            ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(r) && (t = l.GetUniqueId(),
                i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(t), o =
                ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(t), e.VisionRoleHeadInfo = {
                    RoleConfigId: i,
                    VisionUniqueId: t
                }, e.IsMainVisionVisible = o), e.VisionFetterGroupId = l.GetFetterGroupId()
    }
    mQp(e, t, i, o) {
        switch (e) {
            case 3:
                return [t];
            case 4:
                return [t, i];
            case 5:
                return [t, i, o];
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
