"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemRewardController = void 0;
const AudioController_1 = require("../../../Core/Audio/AudioController"),
    Log_1 = require("../../../Core/Common/Log"),
    Queue_1 = require("../../../Core/Container/Queue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    FlySkinConfigById_1 = require("../../../Core/Define/ConfigQuery/FlySkinConfigById"),
    FormationPropertyById_1 = require("../../../Core/Define/ConfigQuery/FormationPropertyById"),
    PropRewardConfById_1 = require("../../../Core/Define/ConfigQuery/PropRewardConfById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    KuroSdkReport_1 = require("../../KuroSdk/KuroSdkReport"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    UiModel_1 = require("../../Ui/UiModel"),
    ActivityDoubleRewardController_1 = require(
        "../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    FriendController_1 = require("../Friend/FriendController"),
    GachaController_1 = require("../Gacha/GachaController"),
    ItemDefine_1 = require("../Item/ItemDefine"),
    ItemExchangeController_1 = require("../ItemExchange/ItemExchangeController"),
    ItemHintDefine_1 = require("../ItemHint/ItemHintDefine"),
    RoleLevelUpSuccessController_1 = require("../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    ItemRewardDefine_1 = require("./ItemRewardDefine"),
    ItemRewardRoleDevelopStateTagUtil_1 = require("./ItemRewardRoleDevelopStateTagUtil"),
    RewardItemData_1 = require("./RewardData/RewardItemData");
class ItemRewardController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return this.qKl = CommonParamById_1.configCommonParamById.GetIntConfig("FlyStrengthItemId"), !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(25880, this.mMa)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25880)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnExploreRewardShowEnd, this.F8u), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsSyncItemTipsData, this.Qdf)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnExploreRewardShowEnd, this.F8u), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CsSyncItemTipsData, this.Qdf)
    }
    static GetRewardViewReasonArray() {
        if (!this.RewardViewReasonArray) {
            this.RewardViewReasonArray = [];
            for (const e of ConfigManager_1.ConfigManager.ItemRewardConfig?.GetAllRewardViewFromSourceConfig())
                this.RewardViewReasonArray.push(e.RewardSourceId)
        }
        return this.RewardViewReasonArray
    }
    static TX0(e, r, t) {
        if (e === ItemRewardDefine_1.DAILY_ACTIVITY_REWARD_REASON && ModelManager_1.ModelManager
            .DailyActivityModel.TryGetActiveLivenessUnionExpBonusSplitRule()) {
            if (r)
                if (Object.keys(r)
                    .some(e => {
                        return "0" !== e && !!(e = r[e]?.O9n)
                            ?.length && e.some(e => e.L8n === ItemHintDefine_1.EXP_ITEM_ID)
                    })) return;
            var o, a, e = t.some(e => e.ConfigId === ItemHintDefine_1.EXP_ITEM_ID && 1 === e.GetDropItemType());
            if (!e) {
                let r = -1;
                for (let e = 0; e < t.length; e++) {
                    var i = t[e];
                    if (i.ConfigId === ItemHintDefine_1.EXP_ITEM_ID && 0 === i.GetDropItemType()) {
                        if (0 <= r) return;
                        r = e
                    }
                }
                r < 0 || (a = (o = (e = t[r])
                    .Count) - (o = Math.floor(o / 2))) <= 0 || o <= 0 || (e.Count = o, t.push(
                        new RewardItemData_1.RewardItemData(ItemHintDefine_1.EXP_ITEM_ID, a, e.UniqueId, 1)
                        ))
            }
        }
    }
    static bMC(e, r, t, o) {
        e === ItemRewardDefine_1.PAY_REASON ? this.OpenPayRewardView(r, t, o) : this.OpenCommonRewardView(r, t,
            o)
    }
    static OpenCommonRewardView(e, r, t) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "CommonRewardView",
            r, t);
        e && this.Open(e)
    }
    static OpenPayRewardView(e, r, t) {
        e = ModelManager_1.ModelManager.ItemRewardModel.CreateCommonRewardDataFromConfig(e, "PayRewardView", r,
            t);
        e && (ModelManager_1.ModelManager.ItemRewardModel.CacheCommonRewardDataList.push(e), this.Open(e))
    }
    static OpenQuestRewardView(e, r, t) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "QuestRewardView",
            r, t);
        e && this.Open(e)
    }
    static OpenExploreLevelRewardView(e) {
        var r = ModelManager_1.ModelManager.ExploreLevelModel.GetCurrentCountryExploreLevelData();
        r && (r = r.GetExploreLevel(), this.N8u.Push([e ?? [], r]), 1 === this.N8u.Size) && this.V8u()
    }
    static OpenCompositeRewardView(e, r = !0, t, o) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCompositeRewardDataFromConfig(e, r, t, o);
        e && this.Open(e)
    }
    static OpenExploreRewardView(e, r = !0, t, o, a, i, n, l, d, _, s, m, w, C, g, f, I) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshExploreRewardDataFromConfig(e, r, t, o, a, i, n,
            l, d, _, m, w, C, g, f, I);
        return !!e && (this.Open(e, s), !0)
    }
    static OpenExploreRewardViewNew(e) {
        var r = ModelManager_1.ModelManager.ItemRewardModel.RefreshExploreRewardDataFromConfigNew(e);
        return !!r && (this.Open(r, e.FinishCallback), !0)
    }
    static OpenBattlePassExtraRewardView(e) {
        e = ControllerHolder_1.ControllerHolder.BattlePassController.BuildExtraRewardData(e);
        return this.Open(e, e.GetRewardInfo()
            .FinishCallback), !0
    }
    static OpenRegressBpRewardView(e) {
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.BuildExtraRewardData(
            e);
        return this.Open(e, e.GetRewardInfo()
            .FinishCallback), !0
    }
    static OpenEncircleRewardView(e) {
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityEncircleController.BuildRewardData(e);
        return this.Open(e), !0
    }
    static OpenMotorItemRewardView(e, r, t) {
        var o = ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098),
            a = o ? "MotorBike_Shop_CloseButton" : void 0,
            i = o ? "MotorBike_Shop_EquipButton" : void 0;
        let n = 0;
        UiManager_1.UiManager.IsViewOpen("MotorSkinBuyDetailView") && (l = UiManager_1.UiManager.GetViewByName(
                "MotorSkinBuyDetailView")
            .GetViewData()) && (l = (l.GetCurrentGoodsData()
                ?.GetMotorSkinData())
            ?.GetMotorSkinShow()) && (n = l.JumpDiyRoot);
        var l = o ? () => {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenRootViewByReward(t, n)
            } : void 0,
            o = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e,
                "CommonRewardView", r, void 0, a, i, () => {
                    ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() &&
                        ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo()
                }, l, !1);
        return !!o && (this.Open(o), !0)
    }
    static OpenOrnamentItemRewardView(e, r, t, o) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "CommonRewardView",
            r, void 0, "MotorBike_Shop_CloseButton", "OrnamentShop_text_01", () => {
                o?.()
            }, () => {
                if (0 < t.length) {
                    var e = t[0].ConfigId,
                        e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e)
                        ?.RoleSkinIds;
                    if (e && 0 < e.length) {
                        e = e[0], e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e)
                            ?.GetRoleId();
                        if (e && !ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e))
                        return void ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("OrnamentShop_text_02")
                    }
                }
                ControllerHolder_1.ControllerHolder.SkinController.SkipToOrnamentViewByReward(t), o?.()
            }, !1);
        return !!e && (this.Open(e), !0)
    }
    static Open(e, t) {
        var r;
        UiManager_1.UiManager.IsViewOpen("DrawMainView") || (r = e.GetRewardInfo(), UiManager_1.UiManager
            .IsViewOpen(r.ViewName) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRefreshRewardView, e) : (r = r.ViewName, UiManager_1.UiManager.OpenView(r, e, (e, r) => {
                t?.(e), e && UiModel_1.UiModel.NormalStack.Peek()
                    .AddChildViewById(r)
            })))
    }
    static Close(e) {
        e ? (e = e.GetRewardInfo()
            .ViewName, UiManager_1.UiManager.IsViewShow(e) && UiManager_1.UiManager.CloseView(e)) : (
            UiManager_1.UiManager.IsViewShow("CommonRewardView") && UiManager_1.UiManager.CloseView(
                "CommonRewardView"), UiManager_1.UiManager.IsViewShow("CompositeRewardView") && UiManager_1
            .UiManager.CloseView("CompositeRewardView"), UiManager_1.UiManager.IsViewShow(
                "ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView"))
    }
    static SetItemList(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetItemList(e)
    }
    static AddItemList(e) {
        ModelManager_1.ModelManager.ItemRewardModel.AddItemList(e)
    }
    static SetProgressQueue(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetProgressQueue(e)
    }
    static SetExploreBarDataList(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreBarDataList(e)
    }
    static SetExploreRecordInfo(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreRecordInfo(e)
    }
    static SetButtonList(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetButtonList(e)
    }
    static SetExploreFriendDataList(e) {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreFriendDataList(e)
    }
    static BuildExploreFriendDataList() {
        var e, r, t, o, a = [],
            i = ModelManager_1.ModelManager.FriendModel,
            n = ModelManager_1.ModelManager.OnlineModel;
        for (const l of n.GetTeamList()) l.IsSelf || (o = l.PlayerId, r = (e = n.GetCurrentTeamListById(o)) ?
            ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(l.HeadId, !1)
            .GetRoleHeadIconCircle() : "", t = e ? ItemRewardController.$zs(e.PlayerNumber) : "", o = {
                PlayerId: o,
                PlayerLevel: l.Level,
                IsMyFriend: i.IsMyFriend(o),
                PlayerName: e?.PlayerName ?? "",
                PlayerDesc: e?.Signature ?? "",
                PlayerIconPath: r,
                PlayerIndexPath: t,
                OnClickCallback: e => {
                    FriendController_1.FriendController.RequestFriendApplyAddSend(e, Protocol_1.Aki
                        .Protocol.D6s.Proto_RecentlyTeam)
                }
            }, a.push(o));
        return a
    }
    static $zs(e) {
        e = `FormationOnline${e}PIcon`;
        return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)
    }
    static BuildExploreFriendIdList() {
        var e = [];
        for (const r of ModelManager_1.ModelManager.OnlineModel.GetTeamList()) r.IsSelf || e.push(r.PlayerId);
        return e
    }
    static PlayAudio(e, r) {
        var t;
        StringUtils_1.StringUtils.IsEmpty(e) || (t = ConfigManager_1.ConfigManager.AudioConfig.GetAudioPath(
            e)) && (AudioController_1.AudioController.PostEventByUi(t.Path, r), Log_1.Log.CheckDebug()) && Log_1
            .Log.Debug("Test", 37, "[ItemReward]播放结算音频", ["audioId", e])
    }
    static OpenSoarStrengthUpView(r) {
        var t = CommonParamById_1.configCommonParamById.GetIntConfig("FlyStrengthItemId"),
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(t);
        if (t && t.Parameters) {
            let e = 0;
            for (var [, o] of t.Parameters) {
                e = o;
                break
            }
            if (0 !== e) {
                var t = PropRewardConfById_1.configPropRewardConfById.GetConfig(e);
                if (t) {
                    let e = 0;
                    for (const a of t.Props)
                        if (10 === a.Id) {
                            e = a.Value;
                            break
                        } 0 !== e && (e *= r, t = ControllerHolder_1.ControllerHolder
                        .FormationAttributeController.GetMax(10), r = {
                            Name: (r = FormationPropertyById_1.configFormationPropertyById.GetConfig(10))
                                .Name,
                            IconPath: r.Icon,
                            ShowArrow: !0,
                            PreText: Math.floor((t - e) / 100)
                                .toString(),
                            CurText: Math.floor(t / 100)
                                .toString()
                        }, t = {
                            Title: "Flying_EnergyUp",
                            StrengthUpgradeData: {
                                AttributeId: 10,
                                SingleStrengthValue: CommonParamById_1.configCommonParamById.GetIntConfig(
                                    "FlySingleStrengthValue"),
                                MaxSingleStrengthItemCount: CommonParamById_1.configCommonParamById
                                    .GetIntConfig("FlyMaxSingleStrengthItemCount"),
                                MaxStrength: t
                            },
                            AttributeInfo: [r]
                        }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController
                        .OpenSuccessAttributeView(t))
                }
            }
        }
    }
}
exports.ItemRewardController = ItemRewardController, (_a = ItemRewardController)
    .RewardViewReasonArray = void 0, ItemRewardController.qKl = 0, ItemRewardController.N8u = new Queue_1.Queue,
    ItemRewardController.b0i = r => {
        var t = r.gws,
            o = Object.keys(t);
        if (t && o) {
            var a = r.x9n,
                i = _a.GetRewardViewReasonArray()
                .includes(a) ? ConfigManager_1.ConfigManager.ItemRewardConfig.GetRewardViewFromSourceConfig(a) : void 0;
            if (i && i.RewardNotifyNotTrick) Log_1.Log.CheckInfo() && Log_1.Log.Info("Reward", 5,
                "[ItemRewardController]当掉落协议通知时,配置上不触发后续处理", ["rewardViewConfig", i.Id]);
            else {
                var n = [],
                    l = [],
                    d = [];
                let e = 0;
                for (const R of o) {
                    var _ = t[R]?.O9n;
                    if (_ && 0 !== _.length) {
                        var s = Number(R);
                        for (const v of _) {
                            var m = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(v.L8n),
                                w = new RewardItemData_1.RewardItemData(v.L8n, v.m9n, v.b9n, s);
                            v.L8n === _a.qKl && (e += v.m9n), (11 === m ? l : 14 === m && FlySkinConfigById_1
                                    .configFlySkinConfigById.GetConfig(v.L8n)
                                    .IsSpecialViewAfterObtain ? d : n)
                                .push(w)
                        }
                    }
                }
                ItemRewardController.TX0(a, t, n), ItemRewardRoleDevelopStateTagUtil_1.ItemRewardRoleDevelopStateTagUtil
                    .FillRewardRoleDevelopStateTagType(n);
                o = ModelManager_1.ModelManager.ItemRewardModel;
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 37, "[ItemRewardController]当掉落协议通知时", ["reasonId",
                        a]), o.CurrentReasonId !== a && o.ClearCurrentRewardData(), o.CurrentReasonId = a, !
                    ItemRewardDefine_1.blockReasonIdList.includes(a))
                    if (a === ItemRewardDefine_1.EXPLORE_LEVEL_RESON) ItemRewardController.OpenExploreLevelRewardView(
                    n);
                    else if (a === ItemRewardDefine_1.ENCIRCLE_REWARD_REASON) ItemRewardController
                    .OpenEncircleRewardView(n);
                else if (a === ItemRewardDefine_1.ROGUE_INST_FIRST_REWARD) ModelManager_1.ModelManager.RoguelikeModel
                    .ShowRewardList = n, KuroSdkReport_1.KuroSdkReport.OnRougeFinish();
                else if (a === ItemRewardDefine_1.BLACK_STONE_RESON) {
                    o = [];
                    o.push({
                        ButtonTextId: "ConfirmBox_45_ButtonText_1",
                        DescriptionTextId: void 0,
                        DescriptionArgs: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !1,
                        OnClickedCallback: e => {
                            UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager
                                .CloseView("ExploreRewardView")
                        }
                    });
                    let e = void 0;
                    if (1 < r.B9n) switch (r.J1m) {
                        case Protocol_1.Aki.Protocol.Z1m.Proto_DoubleActivity:
                            e = ActivityDoubleRewardController_1.ActivityDoubleRewardController
                                .GetDungeonUpActivityFullTip([3], !1);
                            break;
                        case Protocol_1.Aki.Protocol.Z1m.Proto_FromRegress:
                            var C, g, f, I, M = ModelManager_1.ModelManager.ActivityRegressModel
                                .LastUnGetRewardLevelPlayId;
                            0 !== M && (ModelManager_1.ModelManager.ActivityRegressModel
                                .LastUnGetRewardLevelPlayId = 0, [M, C, g, f, I] = ModelManager_1.ModelManager
                                .ActivityRegressModel.GetLevelPlayDoubleDropTuple(M), M) && (M = ConfigManager_1
                                .ConfigManager.TextConfig.GetMultiText(I), I = ConfigManager_1.ConfigManager
                                .TextConfig.GetMultiText(f, C, g), e = "" + M + I)
                    }
                    void ItemRewardController.OpenExploreRewardView(ItemRewardDefine_1.BLACK_STONE_CONFIG, !0, n,
                        void 0, void 0, o, void 0, void 0, void 0, e, void 0, void 0, void 0, void 0, !0)
                } else {
                    if (a !== ItemRewardDefine_1.QUEST_SPECIAL_REWARD || !i) return i ? 0 < l.length ?
                        void ControllerHolder_1.ControllerHolder.SkinController.OpenObtainSkinView(l, n) : 0 < d
                        .length ? void ControllerHolder_1.ControllerHolder.SkinController.OpenObtainFlySkinView(d,
                            n) : (r = i.RewardViewId, 0 < e ? void ItemRewardController.OpenCommonRewardView(r, n,
                        () => {
                            _a.OpenSoarStrengthUpView(e)
                        }) : void ItemRewardController.OpenCommonRewardView(r, n)) : void ItemRewardController
                        .AddItemList(n);
                    ItemRewardController.OpenQuestRewardView(i.RewardViewId, n)
                }
            }
        }
    }, ItemRewardController.mMa = e => {
        _a.OnItemObtainNotify(e)
    }, ItemRewardController.OnItemObtainNotify = (r, t) => {
        var o = r.Rb_;
        if (!(o.length <= 0)) {
            var a = [],
                i = [],
                n = [],
                l = [],
                d = [];
            const g = [];
            let e = 0;
            for (const f of o) {
                var _, s, m = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(f.wb_.s5n);
                1 === m ? g.push(f) : 11 === m ? (_ = new RewardItemData_1.RewardItemData(f.wb_.s5n, f.wb_.m9n, f.wb_
                    .b9n), i.push(_)) : 14 === m ? (_ = new RewardItemData_1.RewardItemData(f.wb_.s5n, f.wb_.m9n, f
                        .wb_.b9n), (FlySkinConfigById_1.configFlySkinConfigById.GetConfig(f.wb_.s5n)
                        .IsSpecialViewAfterObtain ? n : a)
                    .push(_)) : 25 === m || 21 === m || 26 === m || 27 === m ? (s = new RewardItemData_1
                    .RewardItemData(f.wb_.s5n, f.wb_.m9n, f.wb_.b9n), l.push(s), a.push(s)) : 28 === m ? (s =
                    new RewardItemData_1.RewardItemData(f.wb_.s5n, f.wb_.m9n, f.wb_.b9n), d.push(s), a.push(s)) : (
                    m = new RewardItemData_1.RewardItemData(f.wb_.s5n, f.wb_.m9n, f.wb_.b9n), f.wb_.s5n === _a
                    .qKl && (e += f.wb_.m9n), a.push(m))
            }
            var o = ModelManager_1.ModelManager.ItemRewardModel,
                w = r.x9n;
            if (ItemRewardController.TX0(w, void 0, a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 37,
                    "[ItemRewardController]当服务端通知奖励获得时", ["reasonId", w]), !ItemRewardDefine_1.blockObtainReasonIdList
                .includes(w) && !a.some(e => e.ConfigId === ItemRewardDefine_1.REGRESS_BP_PAY_ITEM_ID)) {
                o.CurrentReasonId !== w && o.ClearCurrentRewardData(), o.CurrentReasonId = w;
                o = _a.GetRewardViewReasonArray()
                    .includes(w) ? ConfigManager_1.ConfigManager.ItemRewardConfig.GetRewardViewFromSourceConfig(w) :
                    void 0;
                if (o) {
                    var C = o.RewardViewId,
                        o = o.RewardSourceId;
                    if (o !== ItemRewardDefine_1.ITEM_EXCHANGE_RESON || ItemExchangeController_1.ItemExchangeController
                        .NeedPop)
                        if (o === ItemRewardDefine_1.QUEST_SPECIAL_REWARD) ItemRewardController.OpenQuestRewardView(C,
                            a, t);
                        else if (o === ItemRewardDefine_1.FISHING_ITEM_AUTO_CONVERT) ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId("Fishing_AutoMaterial");
                    else if (0 < e) ItemRewardController.bMC(w, C, a, () => {
                        _a.OpenSoarStrengthUpView(e)
                    });
                    else if (o !== ItemRewardDefine_1.BATTLE_PASS_REWARD_REASON && o !== ItemRewardDefine_1
                        .BATTLE_PASS_REWARD_REASON1 && o !== ItemRewardDefine_1.BATTLE_PASS_REWARD_REASON2 || !
                        ControllerHolder_1.ControllerHolder.BattlePassController.IsNeedExtraRewardView())
                        if (o === ItemRewardDefine_1.REGRESS_BP_REASON && !ModelManager_1.ModelManager
                            .ActivityRegressModel.ActivityData.IsPayRewardUnlock() && ActivityControllerHolder_1
                            .ActivityControllerHolder.ActivityRegressController.IsNeedExtraRewardView())
                            ItemRewardController.OpenRegressBpRewardView(a);
                        else if (w === ItemRewardDefine_1.TETRIS_REWARD_REASON) ItemRewardController
                        .OpenCommonRewardView(C, a, () => {
                            var e = UiManager_1.UiManager.GetViewByName("TetrisPlayView");
                            e && e.TetrisRewardClose()
                        });
                    else if (0 < l.length && w === ItemRewardDefine_1.PAY_REASON) ItemRewardController
                        .OpenMotorItemRewardView(C, a, l);
                    else if (0 === g.length && 0 === i.length && 0 === n.length && 0 === d.length) ItemRewardController
                        .bMC(w, C, a, t);
                    else if (0 === a.length && 0 < g.length)
                        for (const I of g) GachaController_1.GachaController.CommonShowRoleResult(I, !0, !1);
                    else 0 < i.length ? ControllerHolder_1.ControllerHolder.SkinController.OpenObtainSkinView(i, a) :
                        0 < n.length ? ControllerHolder_1.ControllerHolder.SkinController.OpenObtainFlySkinView(n, a) :
                        0 < d.length ? ItemRewardController.OpenOrnamentItemRewardView(C, a, d, t) :
                        ItemRewardController.bMC(w, C, a, () => {
                            for (const e of g) GachaController_1.GachaController.CommonShowRoleResult(e, !0, !1);
                            t?.()
                        });
                    else ItemRewardController.OpenBattlePassExtraRewardView(a)
                } else w > ItemRewardDefine_1.DEFAULT_REWARD_UI ? (o = CommonParamById_1.configCommonParamById
                    .GetIntConfig("DefaultConfigId")) && ItemRewardController.bMC(w, o, a, t) : (
                    ItemRewardController.AddItemList(a), void 0 !== t && Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Reward", 8, "OnItemObtainNotify err", ["notify", r]))
            }
        }
    }, ItemRewardController.F8u = () => {
        _a.N8u.Pop(), _a.V8u()
    }, ItemRewardController.Qdf = (e, r) => {
        var t = new ItemDefine_1.ItemTipsParam;
        t.ItemId = e, t.CanSkip = r, ModelManager_1.ModelManager.ItemTipsModel.SharpTempOpenParam = t
    }, ItemRewardController.V8u = () => {
        var e, r;
        _a.N8u.Empty || ([e, r] = _a.N8u.Front, r = ModelManager_1.ModelManager.ItemRewardModel
            .GetExploreLevelRewardData("ExploreLevelRewardView", r, r + 1, e), _a.Open(r))
    };
//# sourceMappingURL=ItemRewardController.js.map
