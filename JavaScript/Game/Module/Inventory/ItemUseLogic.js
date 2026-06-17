"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemUseLogic = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    GiftType_1 = require("../../../Core/Define/Config/SubType/GiftType"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ItemInfoById_1 = require("../../../Core/Define/ConfigQuery/ItemInfoById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    UiPlayItemById_1 = require("../../../Core/Define/ConfigQuery/UiPlayItemById"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    CipherController_1 = require("../../LevelGamePlay/Cipher/CipherController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    UiManager_1 = require("../../Ui/UiManager"),
    AcquireData_1 = require("../Acquire/AcquireData"),
    TotalTopUpData_1 = require("../Activity/ActivityContent/TotalTopUp/TotalTopUpData"),
    TotalTopUpViewModel_1 = require("../Activity/ActivityContent/TotalTopUp/TotalTopUpViewModel"),
    BirthdayController_1 = require("../Birthday/BirthdayController"),
    BuffItemControl_1 = require("../BuffItem/BuffItemControl"),
    CalabashController_1 = require("../Calabash/CalabashController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../Item/Data/ItemDefines"),
    PayShopViewData_1 = require("../PayShop/PayShopData/PayShopViewData"),
    PowerController_1 = require("../Power/PowerController"),
    RoleDefine_1 = require("../RoleUi/RoleDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager"),
    InventoryGiftController_1 = require("./InventoryGiftController"),
    ItemRewardSelectViewDefine_1 = require("./Views/ItemRewardSelectViewDefine");
class ItemUseLogic {
    static Imi(e, r = 1, o = 0) {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(o, {
            ParamType: 0
        });
        if (!t) return !1;
        if (t.GetConfigId > RoleDefine_1.ROBOT_DATA_MIN_ID) ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsById("NoneRole");
        else {
            t = (t?.EntityHandle?.Entity)
                ?.GetComponent(186);
            if (!t) return !1;
            var n = Math.ceil(t.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Life));
            Math.ceil(t.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n)) <= n ? (t = MultiTextLang_1
                    .configMultiTextLang.GetLocalTextNew("HpFull"), ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByText(t)) : BuffItemControl_1.BuffItemControl
                .RequestUseBuffItem(e, r, o)
        }
        return !0
    }
    static ParametersItemUse(e, r, o, t) {
        o === ItemDefines_1.EItemFunctionType.SkipTask && ItemUseLogic.UCp(e, r, t)
    }
    static UCp(e, r, o) {
        SkipTaskManager_1.SkipTaskManager.RunByConfigId(o)
    }
}
exports.ItemUseLogic = ItemUseLogic, (_a = ItemUseLogic)
    .TryUseParameterItem = (e, r = 1) => {
        var o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e);
        return !!o && (0 === o.Parameters.size ? (Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 37,
            "使用道具失败,使用参数为空", ["ItemId", e]), !1) : (ControllerHolder_1.ControllerHolder.InventoryController
            .RequestItemUse(e, r), !0))
    }, ItemUseLogic.TryUseUiPlayItem = (e, r = 0) => {
        if (!ItemInfoById_1.configItemInfoById.GetConfig(e)
            .UiPlayItem) return !1;
        var o = UiPlayItemById_1.configUiPlayItemById.GetConfig(e);
        if (!o) return !1;
        switch (o.Type) {
            case "Cipher":
                CipherController_1.CipherController.OpenCipherView(o.UiPlayKey);
                break;
            case "SignalBreak":
                UiManager_1.UiManager.OpenView("SignalDecodeView", o.UiPlayKey)
        }
        return !0
    }, ItemUseLogic.TryUseBattlePassItem = (e, r = 0) => {
        var o;
        return (e === ModelManager_1.ModelManager.BattlePassModel.PrimaryItemId || e === ModelManager_1.ModelManager
            .BattlePassModel.AdvanceItemId) && ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(ModelManager_1
                .ModelManager.BattlePassModel.GetBattlePassItemConfirmId(e)))
            .FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.InventoryController.RequestItemUse(e, 1)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), !0)
    }, ItemUseLogic.TryUseBuffItem = (e, r = 1, o = !1, t = 0) => {
        if (ConfigManager_1.ConfigManager.BuffItemConfig.IsBuffItem(e)) {
            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) {
                var n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                    n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(n);
                if (n && 0 === n.CanUseItem) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Dungeon_BanItem")), !0
            }
            return 0 < ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(e) ? (ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsById("UseBuffCdText"), !0) : ConfigManager_1.ConfigManager
                .BuffItemConfig.IsTeamBuffItem(e) ? (BuffItemControl_1.BuffItemControl.RequestUseBuffItem(e, 1, -1), !
                0) : (BuffItemControl_1.BuffItemControl.InitializeAllUseBuffItemRoleFromPlayerFormationInstance(e),
                    ModelManager_1.ModelManager.BuffItemModel.GetAllUseBuffItemRole()
                    .size <= 0 ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoneRole"), !0) : o ?
                    _a.Imi(e, r, t) : (UiManager_1.UiManager.OpenView("UseBuffItemView", e), !0))
        }
        return !1
    }, ItemUseLogic.TryUsePowerItem = (e, r = 0) => 10800 === e && (PowerController_1.PowerController
        .OpenPowerRecoveryExchangeView(e), !0), ItemUseLogic.TryUseMonthCardItem = (e, r = 0) => {
        var o, t, n = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e);
        let i = n.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenMonthCard);
        return !!(i = i || n.Parameters.get(ItemDefines_1.EItemFunctionType.AutoOpenMonthCard)) && (o =
            new ConfirmBoxDefine_1.ConfirmBoxDataNew(132), n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n
                .Name), t = ConfigManager_1.ConfigManager.MonthCardConfig.GetConfig(i)
            .Days, o.SetTextArgs(n, t.toString()), o.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.InventoryController.RequestItemUse(e, 1)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o), !0)
    }, ItemUseLogic.TryUseGiftItem = (e, r = 0) => {
        const o = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        if (!o) return !1;
        if (11 !== o.GetType()) return !1;
        var t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e);
        let n = t.Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift),
            i = !1;
        n || (n = t.Parameters.get(ItemDefines_1.EItemFunctionType.AutoOpenGift), i = !0);
        var a = ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(n);
        if (!i) {
            if (a.Type === GiftType_1.GiftType.ResonantChainOptional) return !1;
            if (a.Type === GiftType_1.GiftType.Fixed || a.Type === GiftType_1.GiftType.Random || a.Type === GiftType_1
                .GiftType.RandomPhantom || a.Type === GiftType_1.GiftType.CaptureMonster) {
                var l = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e),
                    _ = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name),
                    g = [];
                const o = [{
                    IncId: 0,
                    ItemId: t.Id
                }, l];
                if (g.push(o), 1 < l) {
                    const f = new AcquireData_1.AcquireData;
                    f.SetAcquireViewType(0), f.SetAmount(1), f.SetMaxAmount(l), f.SetRemainItemCount(l), f.SetItemData(
                        g), f.SetNameText(_), f.SetConfigId(e), f.SetRightButtonFunction(() => {
                        ItemUseLogic.Tmi(e, f.GetAmount())
                    }), InventoryGiftController_1.InventoryGiftController.ShowAcquireView(f)
                } else InventoryGiftController_1.InventoryGiftController.SendItemGiftUseRequest(e, 1, void 0)
            } else InventoryGiftController_1.InventoryGiftController.SendGiftPackPreviewRequest(e, a, void 0)
        }
        return !0
    }, ItemUseLogic.TryUseGiftItemWithSelectedItem = (e, r, o = 1) => {
        var t = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!t && 11 === t.GetType() && !!(t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e)
                .Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift)) && (t = ConfigManager_1.ConfigManager
                .GiftPackageConfig.GetGiftPackageConfig(t))
            .Type === GiftType_1.GiftType.Optional && (InventoryGiftController_1.InventoryGiftController
                .SendGiftPackPreviewRequest(e, t, r, o), !0)
    }, ItemUseLogic.TryUseShipTowerItem = e => {
        e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!e && 60005 === e.GetType() && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OpenActivityViewShipTower), !0)
    }, ItemUseLogic.TryUseStudentCardItem = e => 7029e4 === e && (UiManager_1.UiManager.OpenView(
        "AdmissionStudentCardView"), !0), ItemUseLogic.TryUsePayShopCouponItem = e => {
        var e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!e && 60008 === e.GetType() && ((e = new PayShopViewData_1.PayShopViewData)
            .PayShopId = 6, ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopView(e), !0)
    }, ItemUseLogic.Tmi = (e, r) => {
        0 < r ? InventoryGiftController_1.InventoryGiftController.SendItemGiftUseRequest(e, r, void 0) :
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NotEnoughItem")
    }, ItemUseLogic.TryUseBirthdayItem = e => {
        var r = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!r && 60007 === r.GetType() && (BirthdayController_1.BirthdayController.UseBirthdayItem(e), !0)
    }, ItemUseLogic.TryUseVisionRefineItem = e => {
        e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!e && !!e.GetConfig()
            .ShowTypes.includes(54) && (CalabashController_1.CalabashController.JumpToCalabashRootView(
                "VisionRefineTabView", {
                    ViewState: 1,
                    RefineType: 0
                }), !0)
    }, ItemUseLogic.TryUseVisionRefineSubItem = e => {
        e = ModelManager_1.ModelManager.InventoryModel.GetCommonItemData(e);
        return !!e && !!e.GetConfig()
            .ShowTypes.includes(58) && (CalabashController_1.CalabashController.JumpToCalabashRootView(
                "VisionRefineTabView", {
                    ViewState: 1,
                    RefineType: 1
                }), !0)
    }, ItemUseLogic.TryUseBuffEquipItem = e => {
        var r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e);
        if (!r) return !1;
        if (0 === r.Parameters.size) return Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 37, "使用道具失败,使用参数为空",
            ["ItemId", e]), !1;
        var r = ConfigManager_1.ConfigManager.BuffItemConfig,
            o = ModelManager_1.ModelManager.BuffItemModel;
        if (r.IsEquipBuffItem(e) && !o.IsEquippedBuffItem(e)) {
            var r = r.GetBuffEquipItemCategory(e),
                o = o.GetEquippedBuffItemId(r);
            if (o) return (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(402))
                .FunctionMap.set(1, () => {}), r.FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.InventoryController.RequestItemUse(e, 1)
                }), o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(o)
                .Name, r.SetTextArgs(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o)), ControllerHolder_1
                .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r), !0
        }
        return ControllerHolder_1.ControllerHolder.InventoryController.RequestItemUse(e, 1), !0
    }, ItemUseLogic.TryUseTotalTopUpRolePickItem = e => {
        var r, e = TotalTopUpData_1.TotalTopUpRolePackageData.TryParsePackageData(e);
        return !!e && ((r = new TotalTopUpViewModel_1.TotalTopUpPickRoleViewModel)
            .LoadFromGiftPackageInBag(e), UiManager_1.UiManager.OpenView("TotalTopUpPickRoleRewardView", r), !0)
    }, ItemUseLogic.TryUseOrnamentItem = e => {
        return !!ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(e) && (ControllerHolder_1.ControllerHolder
            .RoleController.SkipToRoleOrnamentViewByItemId(e), !0)
    }, ItemUseLogic.TryUseBrochureItem = e => {
        var r = CommonParamById_1.configCommonParamById.GetIntArrayConfig("SpringManorBrochureItemId");
        return !!r && r[0] === e && (e = {
            IsHideReward: !0,
            ActivityId: r[1]
        }, UiManager_1.UiManager.OpenView("Spring26BrochureView", e), !0)
    }, ItemUseLogic.TryUseResonantChainOptionalItem = (o, e = 0) => {
        var r, t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(o);
        return !!t && 0 !== t.Parameters.size && !!(t = t.Parameters.get(ItemDefines_1.EItemFunctionType
                .ManualOpenGift)) && ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(t)
            .Type === GiftType_1.GiftType.ResonantChainOptional && ((r = new ItemRewardSelectViewDefine_1
                    .ItemRewardSelectViewOpenParam)
                .GiftPackageId = t, r.OnSelectItemCallBack = (e, r) => {
                    InventoryGiftController_1.InventoryGiftController.SendItemGiftUseRequest(o, 1, [r])
                }, UiManager_1.UiManager.OpenView("ItemRewardSelectView", r), !0)
    };
//# sourceMappingURL=ItemUseLogic.js.map
