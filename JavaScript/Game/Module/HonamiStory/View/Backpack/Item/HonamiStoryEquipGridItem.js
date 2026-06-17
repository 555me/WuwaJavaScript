"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryEquipGridItem = void 0;
const Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    StringBuilder_1 = require("../../../../../../Core/Utils/StringBuilder"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    HonamiStoryController_1 = require("../../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    HonamiStoryEquipItemGridItem_1 = require("./HonamiStoryEquipItemGridItem"),
    HonamiStoryGridDynamic_1 = require("./HonamiStoryGridDynamic"),
    HonamiStoryGridItemBase_1 = require("./HonamiStoryGridItemBase");
class HonamiStoryEquipGridItem extends HonamiStoryGridItemBase_1.HonamiStoryGridItemBase {
    constructor() {
        super(...arguments), this.cC = 0, this.lhm = !1, this.uam = void 0, this.f1m = void 0, this
            .OnBtnPointDown = () => {}
    }
    GetPosition() {
        return void 0 !== this.Data ? this.Data.GetPosition() : this.cC
    }
    GetIsUnlock() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(this.GetPosition());
        return t.GetSlotList()[t.GetHonamiStoryPluginIndex(this.GetPosition())].GetIsUnlock()
    }
    GetSlotUnlockConfig() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1),
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(this.GetPosition()),
            e = i.GetSlotList(),
            i = i.GetHonamiStoryPluginIndex(this.GetPosition()),
            o = e[i],
            t = t?.GetPreGuideQuestFinishState() ?? !1,
            e = !o.GetIsUnlock() && (0 === i || e[i - 1].GetIsUnlock()),
            i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            t = t && e && !i;
        return [o.GetIsUnlock(), t]
    }
    SetPosition(t) {
        this.cC = t
    }
    Refresh(t, i) {
        if (void 0 === (this.Data = t)) {
            this.ItemGridItem?.SetUiActive(!1);
            var [e, o] = this.GetSlotUnlockConfig();
            this.lhm = o, this.SpriteBg.SetUIActive(e), this.SetLockEnable(!e, o), e && this.RefreshState(),
                this.ClearSequence()
        } else {
            this.SetLockEnable(!1, !1), this.SetCanPlaceEnable(!1);
            o = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(this.GetPosition());
            if (o) {
                const r = o.CheckRoleItemBuffIsActive(t);
                this.ItemGridItem ? (this.ItemGridItem?.SetUiActive(!0), e = t.GetQualityConfig(), this
                        .ItemGridItem.Refresh(t, -1 !== i), this.SetSpriteByPath(e.GridBg, this.SpriteBg, !1),
                        this.PlayNewlyPickedUpSweepAnimation(t), this.uLm(r)) : this.InitItemGridItem(t, -1)
                    .then(() => {
                        this.PlayNewlyPickedUpSweepAnimation(t), this.uLm(r)
                    })
            } else Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77, "获取位置失败", ["GetPos", this
                .GetPosition()
            ], ["DataPos", t.GetPosition()], ["incId", t.GetIncId()], ["id", t.GetItemId()])
        }
    }
    uLm(t) {
        t ? this.PlaySequenceByName("Activate") : this.ClearSequence()
    }
    CreateGridItem(t) {
        return new HonamiStoryEquipItemGridItem_1.HonamiStoryEquipItemGridItem(t)
    }
    SetLockEnable(t, i) {
        (t || this.uam) && (this.uam ? this.uam.InAsyncLoading() || this.RefreshLockState() : (this.uam =
            new HonamiStoryGridDynamic_1.HonamiStorySlotLockStateItem, this.uam
            .CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItemStateAdd", this.RootItem)
            .then(() => {
                this.RefreshLockState()
            })))
    }
    RefreshLockState() {
        var t, i, e, o;
        this.uam && ([t, i] = this.GetSlotUnlockConfig(), o = ModelManager_1.ModelManager.HonamiStoryModel
            .ActivityId, e = (e = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(
                this.GetPosition()))
            .GetSlotList()[e.GetHonamiStoryPluginIndex(this.GetPosition())], e = ConfigManager_1
            .ConfigManager.HonamiStoryConfig.GetSlotUnlockConfig(e.GetSlotId()), o = ConfigManager_1
            .ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(o)
            .OutCoinItemId, e = e.ConsumeItems.get(o), o = ModelManager_1.ModelManager.InventoryModel
            .GetItemCountByConfigId(o), this.uam.RefreshState(!t, i, e <= o))
    }
    SetCanPlaceEnable(t) {
        this.f1m?.SetUiActive(t), t && this.f1m?.Refresh(), t && !this.f1m && (this.f1m =
            new HonamiStoryGridDynamic_1.HonamiStoryItemGridPlacementItem, this.f1m
            .CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItemStatePut", this.RootItem)
            .then(() => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState(),
                    t = 2 === t || 6 === t;
                this.f1m?.SetUiActive(t), t && this.f1m?.Refresh()
            }))
    }
    DoClickedGridButton() {
        var t, i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        0 === i ? this.GetIsUnlock() || (this.lhm ? this._hm() : (t = ModelManager_1.ModelManager
                .HonamiStoryModel.GetActivityData(!1)
                ?.GetPreGuideQuestFinishState() ?? !1, !HonamiStoryUtil_1.HonamiStoryUtil
                .CheckInHonamiStoryDungeon() && t && ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("HonamiStory_CantUnlockLastSlot"))) : 2 !== i && 3 !==
            i || (this.GetIsUnlock() ? ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                .DoTipsWithPluginsInstead(this.GetPosition(), void 0) : ModelManager_1.ModelManager
                .HonamiStoryModel.GetBackpackLogic()
                .CloseTips())
    }
    SetIsEnable(t) {
        this.ItemGridItem?.SetIsEnable(t)
    }
    _hm() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId;
        const i = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(this.GetPosition()),
            e = i.GetSlotList()[i.GetHonamiStoryPluginIndex(this.GetPosition())];
        var o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetSlotUnlockConfig(e.GetSlotId());
        const r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(t)
            .OutCoinItemId,
            n = o.ConsumeItems.get(r);
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(r);
        let a = "";
        t && t.IconSmall && (a = t.IconSmall);
        o = new StringBuilder_1.StringBuilder, o.Append("<texture="), o.Append(a), o.Append("/>"), t =
            new ConfirmBoxDefine_1.ConfirmBoxDataNew(389), t.FunctionMap.set(2, () => {
                var t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(r);
                n > t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "HonamiStory_NoEnoughMoney") : HonamiStoryController_1.HonamiStoryController
                    .RequestHonamiStoryUnlockSlot(e, i.GetPosition())
                    .then(t => {
                        t && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("HonamiStory_SlotUnlock")
                    })
            }), t.SetTextArgs(n.toString(), o.ToString()), o = ModelManager_1.ModelManager.InventoryModel
            .GetItemCountByConfigId(r);
        o < n && (t.SetTipsBgRed = !0, t.SetTableTextArgNew("Text_NotEnoughItem_Text"), t.InteractionMap.set(1,
            !1)), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    RefreshState() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        0 === t ? (this.SetSpriteByPath(HonamiStoryDefine_1.HONAMI_EMPTY_GRID_BG, this.SpriteBg, !1), this
            .SetCanPlaceEnable(!1)) : 2 === t || 6 === t ? this.SetCanPlaceEnable(!Info_1.Info
        .IsInGamepad()) : 1 === t ? this.SetCanPlaceEnable(!1) : 3 === t && this.SetCanPlaceEnable(!0)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (0 !== t.length) {
            var t = t[0];
            if ("AddBtn" === t)
                if (this.uam?.IsUiActiveInHierarchy() && this.lhm) return (t = this.GetBtnItem()) ? [t, t] :
                    void 0
        }
    }
}
exports.HonamiStoryEquipGridItem = HonamiStoryEquipGridItem;
//# sourceMappingURL=HonamiStoryEquipGridItem.js.map
