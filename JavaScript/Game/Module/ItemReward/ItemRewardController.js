"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemRewardController = void 0;
const AudioController_1 = require("../../../Core/Audio/AudioController");
Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FlySkinConfigById_1 = require("../../../Core/Define/ConfigQuery/FlySkinConfigById");
FormationPropertyById_1 = require("../../../Core/Define/ConfigQuery/FormationPropertyById");
PropRewardConfById_1 = require("../../../Core/Define/ConfigQuery/PropRewardConfById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
KuroSdkReport_1 = require("../../KuroSdk/KuroSdkReport");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
UiModel_1 = require("../../Ui/UiModel");
ActivityDoubleRewardController_1 = require("../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
FriendController_1 = require("../Friend/FriendController");
GachaController_1 = require("../Gacha/GachaController");
ItemDefine_1 = require("../Item/ItemDefine");
ItemExchangeController_1 = require("../ItemExchange/ItemExchangeController");
ItemHintDefine_1 = require("../ItemHint/ItemHintDefine");
RoleController_1 = require("../RoleUi/RoleController");
RoleLevelUpSuccessController_1 = require("../RoleUi/RoleLevel/RoleLevelUpSuccessController");
ItemRewardDefine_1 = require("./ItemRewardDefine");
ItemRewardRoleDevelopStateTagUtil_1 = require("./ItemRewardRoleDevelopStateTagUtil");
RewardItemData_1 = require("./RewardData/RewardItemData");
class ItemRewardController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return this.qKl = CommonParamById_1.configCommonParamById.GetIntConfig("FlyStrengthItemId"), !0
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(19875; this.mMa)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(19875)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExploreRewardShowEnd; this.F8u), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsSyncItemTipsData; this.Qdf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExploreRewardShowEnd; this.F8u), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsSyncItemTipsData; this.Qdf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    static GetRewardViewReasonArray()
    {
        if (!this.RewardViewReasonArray)
        {
            this.RewardViewReasonArray = [];
            for (const e of ConfigManager_1.ConfigManager.ItemRewardConfig?.GetAllRewardViewFromSourceConfig()) this.RewardViewReasonArray.push(e.RewardSourceId)
        }
        return this.RewardViewReasonArray
    }
    static pJ0(e, r, t)
    {
        if (e === ItemRewardDefine_1.DAILY_ACTIVITY_REWARD_REASON && ModelManager_1.ModelManager.DailyActivityModel.TryGetActiveLivenessUnionExpBonusSplitRule())
        {
            if (r)
                if (Object.keys(r).some(e =>
                    {
                        return "0" !== e && !!(e = r[e]?.O9n)?.length && e.some(e => e.L8n === ItemHintDefine_1.EXP_ITEM_ID)
                    })) return;
            var o, a;
            e = t.some(e => e.ConfigId === ItemHintDefine_1.EXP_ITEM_ID && 1 === e.GetDropItemType());
            if (!e)
            {
                let r = -1;
                for (let e = 0; e < t.length; e++)
                {
                    var i = t[e];
                    if (i.ConfigId === ItemHintDefine_1.EXP_ITEM_ID && 0 === i.GetDropItemType())
                    {
                        if (0 <= r) return;
                        r = e
                    }
                }
                r < 0 || (a = (o = (e = t[r]).Count) - (o = Math.floor(o / 2))) <= 0 || o <= 0 || (e.Count = o, t.push(new RewardItemData_1.RewardItemData(ItemHintDefine_1.EXP_ITEM_ID, a, e.UniqueId, 1)))
            }
        }
    }
    static DispatchPackagedReward(e, r, t, o, a, i, n, l, d, _)
    {
        if (!ItemRewardDefine_1.blockObtainReasonIdList.includes(e) && !r.some(e => e.ConfigId === ItemRewardDefine_1.REGRESS_BP_PAY_ITEM_ID))
        {
            var s = ModelManager_1.ModelManager.ItemRewardModel;
            s = (s.CurrentReasonId !== e && s.ClearCurrentRewardData(); s.CurrentReasonId = e; this.GetRewardViewReasonArray().includes(e) ? ConfigManager_1.ConfigManager.ItemRewardConfig.GetRewardViewFromSourceConfig(e) : void 0);
            if (s)
            {
                var m = s.RewardViewId;
                s = s.RewardSourceId;
                if (s !== ItemRewardDefine_1.ITEM_EXCHANGE_RESON || ItemExchangeController_1.ItemExchangeController.NeedPop)
                    if (s === ItemRewardDefine_1.QUEST_SPECIAL_REWARD) ItemRewardController.OpenQuestRewardView(m, r, d);
                    else if (s === ItemRewardDefine_1.FISHING_ITEM_AUTO_CONVERT) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_AutoMaterial");
                else if (0 < l) ItemRewardController.bMC(e, m, r, () =>
                {
                    this.OpenSoarStrengthUpView(l)
                });
                else if (s !== ItemRewardDefine_1.BATTLE_PASS_REWARD_REASON && s !== ItemRewardDefine_1.BATTLE_PASS_REWARD_REASON1 && s !== ItemRewardDefine_1.BATTLE_PASS_REWARD_REASON2 || !ControllerHolder_1.ControllerHolder.BattlePassController.IsNeedExtraRewardView())
                    if (s === ItemRewardDefine_1.REGRESS_BP_REASON && !ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.IsPayRewardUnlock() && ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.IsNeedExtraRewardView()) ItemRewardController.OpenRegressBpRewardView(r);
                    else if (e === ItemRewardDefine_1.TETRIS_REWARD_REASON) ItemRewardController.OpenCommonRewardView(m, r, () =>
                {
                    var e = UiManager_1.UiManager.GetViewByName("TetrisPlayView");
                    e && e.TetrisRewardClose()
                });
                else if (0 < i.length && e === ItemRewardDefine_1.PAY_REASON) ItemRewardController.OpenMotorItemRewardView(m, r, i);
                else if (0 === t.length && 0 === o.length && 0 === a.length && 0 === n.length) ItemRewardController.bMC(e, m, r, d);
                else if (0 === r.length && 0 < t.length)
                    for (const w of t) GachaController_1.GachaController.CommonShowRoleResult(w, !0, !1);
                else 0 < o.length ? ControllerHolder_1.ControllerHolder.SkinController.OpenObtainSkinView(o, r) : 0 < a.length ? ControllerHolder_1.ControllerHolder.SkinController.OpenObtainFlySkinView(a, r) : 0 < n.length ? ItemRewardController.OpenOrnamentItemRewardView(m, r, n, d) : ItemRewardController.bMC(e, m, r, () =>
                {
                    for (const e of t) GachaController_1.GachaController.CommonShowRoleResult(e, !0, !1);
                    d?.()
                });
                else ItemRewardController.OpenBattlePassExtraRewardView(r)
            }
            else e > ItemRewardDefine_1.DEFAULT_REWARD_UI ? (s = CommonParamById_1.configCommonParamById.GetIntConfig("DefaultConfigId")) && ItemRewardController.bMC(e, s, r, d) : (ItemRewardController.AddItemList(r), void 0 !== d && Log_1.Log.CheckError() && Log_1.Log.Error("Reward", 8, "OnItemObtainNotify err", ["notify", _]))
        }
    }
    static bMC(e, r, t, o)
    {
        e === ItemRewardDefine_1.PAY_REASON ? this.OpenPayRewardView(r, t, o) : this.OpenCommonRewardView(r, t, o)
    }
    static OpenCommonRewardView(e, r, t)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "CommonRewardView", r, t);
        e && this.Open(e)
    }
    static OpenPayRewardView(e, r, t)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.CreateCommonRewardDataFromConfig(e, "PayRewardView", r, t);
        e && (ModelManager_1.ModelManager.ItemRewardModel.CacheCommonRewardDataList.push(e), ModelManager_1.ModelManager.GameModeModel.WorldDone) && this.Open(e)
    }
    static b4v(e, r)
    {
        var t;
        o = ModelManager_1.ModelManager.PayShopModel;
        return !!o && !(!(e = o.TryBuildConsoleExtraPayGiftPreview(e)) || ((t = CommonParamById_1.configCommonParamById.GetIntConfig("DefaultConfigId")) ? (t = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(t, "CommonRewardView", e.PreviewItems, () =>
        {
            ModelManager_1.ModelManager.PayShopModel?.ClearPreviewPayGiftEntries(), r()
        }, void 0, "PayGiftUseConfirm", void 0, void 0, !0, !0)) ? (this.Open(t), 0) : (o.ClearPreviewPayGiftEntries(), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Reward", 28, "[ConsoleExtraPayGift] DefaultConfigId missing, fallback to normal flow"), o.ClearPreviewPayGiftEntries(), 1)))
    }
    static OpenQuestRewardView(e, r, t)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "QuestRewardView", r, t);
        e && this.Open(e)
    }
    static OpenExploreLevelRewardView(e)
    {
        var r = ModelManager_1.ModelManager.ExploreLevelModel.GetCurrentCountryExploreLevelData();
        r && (r = r.GetExploreLevel(); this.N8u.Push([e ?? [], r]); 1 === this.N8u.Size) && this.V8u()
    }
    static OpenCompositeRewardView(e; r = !0, t, o)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCompositeRewardDataFromConfig(e, r, t, o);
        e && this.Open(e)
    }
    static OpenExploreRewardView(e; r = !0, t, o, a, i, n, l, d, _, s, m, w, C, g, f, I)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshExploreRewardDataFromConfig(e, r, t, o, a, i, n, l, d, _, m, w, C, g, f, I);
        return !!e && (this.Open(e, s), !0)
    }
    static OpenExploreRewardViewNew(e)
    {
        var r = ModelManager_1.ModelManager.ItemRewardModel.RefreshExploreRewardDataFromConfigNew(e);
        return !!r && (this.Open(r, e.FinishCallback), !0)
    }
    static OpenBattlePassExtraRewardView(e)
    {
        e = ControllerHolder_1.ControllerHolder.BattlePassController.BuildExtraRewardData(e);
        return this.Open(e; e.GetRewardInfo().FinishCallback), !0
    }
    static OpenRegressBpRewardView(e)
    {
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.BuildExtraRewardData(e);
        return this.Open(e; e.GetRewardInfo().FinishCallback), !0
    }
    static OpenEncircleRewardView(e)
    {
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityEncircleController.BuildRewardData(e);
        return this.Open(e), !0
    }
    static OpenMotorItemRewardView(e, r, t)
    {
        var o = ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098);
        let a = !1;
        o && (a = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSkin());
        var i = o && a;
        o = o ? "MotorBike_Shop_CloseButton" : void 0;
        n = i ? "MotorBike_Shop_EquipButton" : void 0;
        let l = 0;
        UiManager_1.UiManager.IsViewOpen("MotorSkinBuyDetailView") && (d = UiManager_1.UiManager.GetViewByName("MotorSkinBuyDetailView").GetViewData()) && (d = (d.GetCurrentGoodsData()?.GetMotorSkinData())?.GetMotorSkinShow()) && (l = d.JumpDiyRoot);
        var d = i ? () =>
        {
            ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenTargetViewByReward(t, l)
        } : void 0;
        i = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "CommonRewardView", r, void 0, o, n, () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo()
        }, d, !1);
        return !!i && (this.Open(i), !0)
    }
    static OpenOrnamentItemRewardView(e, r, t, o)
    {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(e, "CommonRewardView", r, void 0, "MotorBike_Shop_CloseButton", "OrnamentShop_text_01", () =>
        {
            o?.()
        }, () =>
        {
            var e;
            0 < t.length && (e = t[0].ConfigId, RoleController_1.RoleController.SkipToRoleOrnamentViewByItemId(e)), o?.()
        }, !1);
        return !!e && (this.Open(e), !0)
    }
    static Open(e, t)
    {
        var r;
        UiManager_1.UiManager.IsViewOpen("DrawMainView") || (r = e.GetRewardInfo(), UiManager_1.UiManager.IsViewOpen(r.ViewName) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshRewardView, e) : (r = r.ViewName, UiManager_1.UiManager.OpenView(r, e, (e, r) =>
        {
            t?.(e), e && UiModel_1.UiModel.NormalStack.Peek()?.AddChildViewById(r)
        })))
    }
    static Close(e)
    {
        e ? (e = e.GetRewardInfo().ViewName, UiManager_1.UiManager.IsViewShow(e) && UiManager_1.UiManager.CloseView(e)) : (UiManager_1.UiManager.IsViewShow("CommonRewardView") && UiManager_1.UiManager.CloseView("CommonRewardView"), UiManager_1.UiManager.IsViewShow("CompositeRewardView") && UiManager_1.UiManager.CloseView("CompositeRewardView"), UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView"))
    }
    static SetItemList(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetItemList(e)
    }
    static AddItemList(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.AddItemList(e)
    }
    static SetProgressQueue(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetProgressQueue(e)
    }
    static SetExploreBarDataList(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreBarDataList(e)
    }
    static SetExploreRecordInfo(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreRecordInfo(e)
    }
    static SetButtonList(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetButtonList(e)
    }
    static SetExploreFriendDataList(e)
    {
        ModelManager_1.ModelManager.ItemRewardModel.SetExploreFriendDataList(e)
    }
    static BuildExploreFriendDataList()
    {
        var e, r, t, o;
        a = [];
        i = ModelManager_1.ModelManager.FriendModel;
        n = ModelManager_1.ModelManager.OnlineModel;
        for (const l of n.GetTeamList()) l.IsSelf || (o = l.PlayerId; r = (e = n.GetCurrentTeamListById(o)) ? ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(l.HeadId, !1).GetRoleHeadIconCircle() : ""; t = e ? ItemRewardController.$zs(e.PlayerNumber) : ""; o = {
            PlayerId: o,
            PlayerLevel: l.Level,
            IsMyFriend: i.IsMyFriend(o),
            PlayerName: e?.PlayerName ?? "",
            PlayerDesc: e?.Signature ?? "",
            PlayerIconPath: r,
            PlayerIndexPath: t,
            OnClickCallback: e =>
            {
                FriendController_1.FriendController.RequestFriendApplyAddSend(e, Protocol_1.Aki.Protocol.D6s.Proto_RecentlyTeam)
            }
        }, a.push(o));
        return a
    }
    static $zs(e)
    {
        e = `FormationOnline${e}PIcon`;
        return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)
    }
    static BuildExploreFriendIdList()
    {
        var e = [];
        for (const r of ModelManager_1.ModelManager.OnlineModel.GetTeamList()) r.IsSelf || e.push(r.PlayerId);
        return e
    }
    static PlayAudio(e, r)
    {
        var t;
        StringUtils_1.StringUtils.IsEmpty(e) || (t = ConfigManager_1.ConfigManager.AudioConfig.GetAudioPath(e)) && (AudioController_1.AudioController.PostEventByUi(t.Path, r), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Test", 38, "[ItemReward]播放结算音频", ["audioId", e])
    }
    static OpenSoarStrengthUpView(r)
    {
        var t = CommonParamById_1.configCommonParamById.GetIntConfig("FlyStrengthItemId");
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(t);
        if (t && t.Parameters)
        {
            let e = 0;
            for (var [, o] of t.Parameters)
            {
                e = o;
                break
            }
            if (0 !== e)
            {
                var t = PropRewardConfById_1.configPropRewardConfById.GetConfig(e);
                if (t)
                {
                    let e = 0;
                    for (const a of t.Props)
                        if (10 === a.Id)
                        {
                            e = a.Value;
                            break
                        } 0 !== e && (e *= r; t = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(10); r = {
                        Name: (r = FormationPropertyById_1.configFormationPropertyById.GetConfig(10)).Name,
                        IconPath: r.Icon,
                        ShowArrow: !0,
                        PreText: Math.floor((t - e) / 100).toString(),
                        CurText: Math.floor(t / 100).toString()
                    }; t = {
                        Title: "Flying_EnergyUp",
                        StrengthUpgradeData:
                        {
                            AttributeId: 10,
                            SingleStrengthValue: CommonParamById_1.configCommonParamById.GetIntConfig("FlySingleStrengthValue"),
                            MaxSingleStrengthItemCount: CommonParamById_1.configCommonParamById.GetIntConfig("FlyMaxSingleStrengthItemCount"),
                            MaxStrength: t
                        },
                        AttributeInfo: [r]
                    }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(t))
                }
            }
        }
    }
}
exports.ItemRewardController = ItemRewardController, (_a = ItemRewardController).RewardViewReasonArray = void 0;
ItemRewardController.qKl = 0;
ItemRewardController.N8u = new Queue_1.Queue;
ItemRewardController.nye = () =>
{
    var e = ModelManager_1.ModelManager.ItemRewardModel.CacheCommonRewardDataList[0];
    e && _a.Open(e)
};
ItemRewardController.b0i = r =>
{
    var t = r.gws;
    o = Object.keys(t);
    if (t && o)
    {
        var a = r.x9n;
        i = _a.GetRewardViewReasonArray().includes(a) ? ConfigManager_1.ConfigManager.ItemRewardConfig.GetRewardViewFromSourceConfig(a) : void 0;
        if (i && i.RewardNotifyNotTrick) Log_1.Log.CheckInfo() && Log_1.Log.Info("Reward", 5, "[ItemRewardController]当掉落协议通知时,配置上不触发后续处理", ["rewardViewConfig", i.Id]);
        else
        {
            var n = [];
            l = [];
            d = [];
            let e = 0;
            for (const R of o)
            {
                var _ = t[R]?.O9n;
                if (_ && 0 !== _.length)
                {
                    var s = Number(R);
                    for (const v of _)
                    {
                        var m = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(v.L8n);
                        w = new RewardItemData_1.RewardItemData(v.L8n, v.m9n, v.b9n, s);
                        v.L8n === _a.qKl && (e += v.m9n), (11 === m ? l : 14 === m && FlySkinConfigById_1.configFlySkinConfigById.GetConfig(v.L8n).IsSpecialViewAfterObtain ? d : n).push(w)
                    }
                }
            }
            ItemRewardController.pJ0(a, t, n), ItemRewardDefine_1.fillRoleDevelopStateTagReasonIdList.includes(a) && ItemRewardRoleDevelopStateTagUtil_1.ItemRewardRoleDevelopStateTagUtil.FillRewardRoleDevelopStateTagType(n);
            o = ModelManager_1.ModelManager.ItemRewardModel;
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 38, "[ItemRewardController]当掉落协议通知时", ["reasonId", a]), o.CurrentReasonId !== a && o.ClearCurrentRewardData(); o.CurrentReasonId = a, !ItemRewardDefine_1.blockReasonIdList.includes(a))
                if (a === ItemRewardDefine_1.EXPLORE_LEVEL_RESON) ItemRewardController.OpenExploreLevelRewardView(n);
                else if (a === ItemRewardDefine_1.ENCIRCLE_REWARD_REASON) ItemRewardController.OpenEncircleRewardView(n);
            else if (a === ItemRewardDefine_1.ROGUE_INST_FIRST_REWARD) ModelManager_1.ModelManager.RoguelikeModel.ShowRewardList = n, KuroSdkReport_1.KuroSdkReport.OnRougeFinish();
            else if (a === ItemRewardDefine_1.BLACK_STONE_RESON)
            {
                o = [];
                o.push(
                {
                    ButtonTextId: "ConfirmBox_45_ButtonText_1",
                    DescriptionTextId: void 0,
                    DescriptionArgs: void 0,
                    IsTimeDownCloseView: !1,
                    IsClickedCloseView: !1,
                    OnClickedCallback: e =>
                    {
                        UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager.CloseView("ExploreRewardView")
                    }
                });
                let e = void 0;
                if (1 < r.B9n) switch (r.J1m)
                {
                    case Protocol_1.Aki.Protocol.Z1m.Proto_DoubleActivity:
                        e = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetDungeonUpActivityFullTip([3], !1);
                        break;
                    case Protocol_1.Aki.Protocol.Z1m.Proto_FromRegress:
                        var C, g, f, I;
                        M = ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId;
                        0 !== M && (ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId = 0, [M, C, g, f, I] = ModelManager_1.ModelManager.ActivityRegressModel.GetLevelPlayDoubleDropTuple(M), M) && (M = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(I); I = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(f, C, g); e = "" + M + I)
                }
                void ItemRewardController.OpenExploreRewardView(ItemRewardDefine_1.BLACK_STONE_CONFIG, !0, n, void 0, void 0, o, void 0, void 0, void 0, e, void 0, void 0, void 0, void 0, !0)
            }
            else
            {
                if (a !== ItemRewardDefine_1.QUEST_SPECIAL_REWARD || !i) return i ? 0 < l.length ? void ControllerHolder_1.ControllerHolder.SkinController.OpenObtainSkinView(l, n) : 0 < d.length ? void ControllerHolder_1.ControllerHolder.SkinController.OpenObtainFlySkinView(d, n) : (r = i.RewardViewId, 0 < e ? void ItemRewardController.OpenCommonRewardView(r, n, () =>
                {
                    _a.OpenSoarStrengthUpView(e)
                }) : void ItemRewardController.OpenCommonRewardView(r, n)) : void ItemRewardController.AddItemList(n);
                ItemRewardController.OpenQuestRewardView(i.RewardViewId, n)
            }
        }
    }
};
ItemRewardController.mMa = e =>
{
    _a.OnItemObtainNotify(e)
};
ItemRewardController.OnItemObtainNotify = (r, t) =>
{
    var o = r.Rb_;
    if (!(o.length <= 0 || _a.b4v(r.x9n, () =>
        {
            _a.OnItemObtainNotify(r, t)
        })))
    {
        var a = [];
        i = [];
        n = [];
        l = [];
        d = [];
        _ = [];
        let e = 0;
        for (const C of o)
        {
            var s, m;
            w = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(C.wb_.s5n);
            1 === w ? _.push(C) : 11 === w ? (s = new RewardItemData_1.RewardItemData(C.wb_.s5n, C.wb_.m9n, C.wb_.b9n), i.push(s)) : 14 === w ? (s = new RewardItemData_1.RewardItemData(C.wb_.s5n, C.wb_.m9n, C.wb_.b9n), (FlySkinConfigById_1.configFlySkinConfigById.GetConfig(C.wb_.s5n).IsSpecialViewAfterObtain ? n : a).push(s)) : 27 === w || 21 === w || 28 === w || 29 === w ? (m = new RewardItemData_1.RewardItemData(C.wb_.s5n, C.wb_.m9n, C.wb_.b9n), l.push(m), a.push(m)) : 30 === w ? (m = new RewardItemData_1.RewardItemData(C.wb_.s5n, C.wb_.m9n, C.wb_.b9n), d.push(m), a.push(m)) : (w = new RewardItemData_1.RewardItemData(C.wb_.s5n, C.wb_.m9n, C.wb_.b9n); C.wb_.s5n === _a.qKl && (e += C.wb_.m9n), a.push(w))
        }
        o = r.x9n;
        ItemRewardController.pJ0(o, void 0, a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 38, "[ItemRewardController]当服务端通知奖励获得时", ["reasonId", o]), ItemRewardController.DispatchPackagedReward(o, a, _, i, n, l, d, e, t, r)
    }
};
ItemRewardController.F8u = () =>
{
    _a.N8u.Pop(), _a.V8u()
};
ItemRewardController.Qdf = (e, r) =>
{
    var t = new ItemDefine_1.ItemTipsParam;
    t.ItemId = e;
    t.CanSkip = r;
    ModelManager_1.ModelManager.ItemTipsModel.SharpTempOpenParam = t
};
ItemRewardController.V8u = () =>
{
    var e, r;
    _a.N8u.Empty || ([e, r] = _a.N8u.Front; r = ModelManager_1.ModelManager.ItemRewardModel.GetExploreLevelRewardData("ExploreLevelRewardView", r, r + 1, e), _a.Open(r))
};
//# sourceMappingURL=ItemRewardController.js.map
