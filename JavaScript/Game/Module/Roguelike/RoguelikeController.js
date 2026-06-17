"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    AsyncTask_1 = require("../../World/Task/AsyncTask"),
    TaskSystem_1 = require("../../World/Task/TaskSystem"),
    ActivityRogueController_1 = require("../Activity/ActivityContent/RougeActivity/ActivityRogueController"),
    BlackScreenController_1 = require("../BlackScreen/BlackScreenController"),
    ConfirmBoxController_1 = require("../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonEntranceController_1 = require("../InstanceDungeon/InstanceDungeonEntranceController"),
    RoguelikeDungeonViewModel_1 = require("../InstanceDungeon/InstanceDungeonViewModel/RoguelikeDungeonViewModel"),
    ItemHintController_1 = require("../ItemHint/ItemHintController"),
    ItemRewardController_1 = require("../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../ItemReward/ItemRewardDefine"),
    LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController"),
    RoleController_1 = require("../RoleUi/RoleController"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    WeatherController_1 = require("../Weather/WeatherController"),
    EventResult_1 = require("./Define/EventResult"),
    RogueArchiveInfoData_1 = require("./Define/RogueArchiveInfoData"),
    RogueGainEntry_1 = require("./Define/RogueGainEntry"),
    RoguelikeInfo_1 = require("./Define/RoguelikeInfo"),
    RoguelikeAchieveDefine_1 = require("./View/Achieve/RoguelikeAchieveDefine"),
    RoguelikeAchieveViewModel_1 = require("./View/Achieve/RoguelikeAchieveViewModel"),
    RoguelikeBossChallengeDefine_1 = require("./View/BossChallenge/RoguelikeBossChallengeDefine"),
    RogueInfoViewModel_1 = require("./View/RogueInfoViewModel");
class RoguelikeController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseLoadingView, RoguelikeController
            .OnCloseLoading)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseLoadingView, RoguelikeController
            .OnCloseLoading)
    }
    static async OpenRoguelikeActivityView() {
        const o = new CustomPromise_1.CustomPromise;
        return UiManager_1.UiManager.OpenView("RoguelikeActivityView", void 0, e => {
            o.SetResult(e)
        }), o.Promise
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("RoguelikeActivityView", RoguelikeController
                .CheckCanOpen, "RoguelikeController.CheckCanOpen"), UiManager_1.UiManager
            .AddOpenViewCheckFunction("RoguelikeInstanceView", RoguelikeController.CheckCanOpen,
                "RoguelikeController.CheckCanOpen"), UiManager_1.UiManager.AddOpenViewCheckFunction(
                "RoguelikeMemoryPlaceView", RoguelikeController.CheckCanOpen, "RoguelikeController.CheckCanOpen"
                ), UiManager_1.UiManager.AddOpenViewCheckFunction("RoguelikeSelectRoleView", RoguelikeController
                .CheckCanOpen, "RoguelikeController.CheckCanOpen"), UiManager_1.UiManager
            .AddOpenViewCheckFunction("RoguelikeTokenOverView", RoguelikeController.CheckCanOpen,
                "RoguelikeController.CheckCanOpen"), UiManager_1.UiManager.AddOpenViewCheckFunction(
                "RoguelikeSkillView", RoguelikeController.CheckCanOpen, "RoguelikeController.CheckCanOpen"),
            UiManager_1.UiManager.AddOpenViewCheckFunction("RoguelikeExitTips", RoguelikeController
                .CheckCanOpenExitTips, "RoguelikeController.CheckCanOpenExitTips"), UiManager_1.UiManager
            .AddOpenViewCheckFunction("RoguelikeEntranceView", RoguelikeController.CheckCanOpen,
                "RoguelikeController.CheckCanOpen"), UiManager_1.UiManager.AddOpenViewCheckFunction(
                "RoguelikeAchieveView", RoguelikeController.fT0, "RoguelikeController.CheckCanOpen")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoguelikeActivityView", RoguelikeController
                .CheckCanOpen), UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoguelikeInstanceView",
                RoguelikeController.CheckCanOpen), UiManager_1.UiManager.RemoveOpenViewCheckFunction(
                "RoguelikeMemoryPlaceView", RoguelikeController.CheckCanOpen), UiManager_1.UiManager
            .RemoveOpenViewCheckFunction("RoguelikeSelectRoleView", RoguelikeController.CheckCanOpen),
            UiManager_1.UiManager.RemoveOpenViewCheckFunction("RoguelikeTokenOverView", RoguelikeController
                .CheckCanOpen), UiManager_1.UiManager.RemoveOpenViewCheckFunction("RogueInfoView",
                RoguelikeController.CheckCanOpen), UiManager_1.UiManager.RemoveOpenViewCheckFunction(
                "RoguelikeSkillView", RoguelikeController.CheckCanOpen), UiManager_1.UiManager
            .RemoveOpenViewCheckFunction("RoguelikeEntranceView", RoguelikeController.CheckCanOpen), UiManager_1
            .UiManager.RemoveOpenViewCheckFunction("RoguelikeAchieveView", RoguelikeController.fT0)
    }
    static async OpenBuffSelectViewByIdAsync(e) {
        var o, r = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeChooseDataById(e);
        r || ((o = new Protocol_1.Aki.Protocol.l_s)
                .c5n = ModelManager_1.ModelManager.RoguelikeModel.CurIndex, o.AHn = ModelManager_1.ModelManager
                .RoguelikeModel.CurRoomCount, r.RoguelikeGainDataType === Protocol_1.Aki.Protocol.a8s.flu && (o
                    .c5n = Protocol_1.Aki.Protocol.s8s.Proto_ShopBindId), r = await Net_1.Net.CallAsync(17077,
                    o), ModelManager_1.ModelManager.RoguelikeModel.SetRoguelikeChooseData([r.Q2s])),
            await RoguelikeController.OpenBuffSelectViewById(e)
    }
    static async OpenBuffSelectViewById(e) {
        var o, r = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeChooseDataById(e);
        return r ? (o = RoguelikeController.GetViewNameByGainType(r.RoguelikeGainDataType), !!UiManager_1
            .UiManager.IsViewOpen(o) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Roguelike", 34,
                    "肉鸽选择界面数据:", ["BindId:", e], ["Data:", r]), void 0 !== await UiManager_1.UiManager
                .OpenViewAsync(o, r))) : (Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8,
            "没有肉鸽界面数据!"), !1)
    }
    static GetViewNameByGainType(e) {
        switch (e) {
            case Protocol_1.Aki.Protocol.a8s.hxs:
                return ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(ModelManager_1
                        .ModelManager.RoguelikeModel.RogueInfo.PhantomEntry.ConfigId) ?
                    "RoguePhantomReplaceView" : "RoguePhantomSelectView";
            case Protocol_1.Aki.Protocol.a8s.RUs:
                return "RoleReplaceView";
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                return "CommonSelectView";
            case Protocol_1.Aki.Protocol.a8s.Proto_RoleBuff:
                return "RoleBuffSelectView";
            case Protocol_1.Aki.Protocol.a8s.flu:
                return "RogueShopView";
            case Protocol_1.Aki.Protocol.a8s.mlu:
                return "RoguelikeRandomEventView";
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                return "RoguelikeSelectSpecialView"
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8, "当前增益类型没有对应的界面数据", ["type", Protocol_1.Aki
            .Protocol.a8s[e]
        ])
    }
    static RoguelikeRefreshGainRequest(e) {
        var o = new Protocol_1.Aki.Protocol.a_s;
        o.RHn = e, o.AHn = ModelManager_1.ModelManager.RoguelikeModel.CurRoomCount, Net_1.Net.Call(23164, o,
            e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeScrollingTipsView(e.Q4n, e.lvs) : (ModelManager_1
                        .ModelManager.RoguelikeModel.SetRoguelikeChooseData([e.Q2s]), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.RoguelikeRefreshGain, e.Q2s.c5n))
            })
    }
    static async RoguelikeLastInfoRequestAsync() {
        var e = new Protocol_1.Aki.Protocol.C_s,
            e = await Net_1.Net.CallAsync(17087, e);
        if (e) return e
    }
    static EnterCurrentRogueEntrance() {
        var e = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            .SeasonData;
        e ? (e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(e.UHn),
            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.EnterEntrance(e
                .InstanceDungeonEntrance)
            .finally(void 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 34,
            "打开副本选择界面时肉鸽赛季数据为空")
    }
    static OpenRoguelikeInstanceView() {
        var e = new RoguelikeDungeonViewModel_1.RoguelikeDungeonViewModel;
        UiManager_1.UiManager.OpenView("InstanceDungeonEntranceView", e)
    }
    static OpenRogueInfoView(e, o = !0, r = !0, l = 0) {
        if (o) {
            if (!ModelManager_1.ModelManager.RoguelikeModel?.CheckRogueIsOpen())
            return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "Rogue_Function_Not_Open_Tip");
            if (ModelManager_1.ModelManager.GameModeModel?.IsMulti) return void ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("Rogue_Multi_Tip");
            if (this.Sao) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "Rogue_Function_Instance_End_Tip")
        }
        o = e ?? ModelManager_1.ModelManager.RoguelikeModel.RogueInfo, e = new RogueInfoViewModel_1
            .RogueInfoViewModel(o);
        e.ShowCurrency = r, e.DefaultPage = l, UiManager_1.UiManager.OpenView("RogueInfoView", e)
    }
    static async OpenRoguelikeAchieveView(o) {
        var r = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            ?.SeasonData;
        if (r) {
            var r = r.UHn,
                l = [];
            let e = !1;
            for (const n of await RoguelikeController.RogueArchiveListRequest(r)) {
                var t = n?.HasData;
                t && (e = !0), 1 === o.Mode && !t || l.push(new RoguelikeAchieveDefine_1
                    .RoguelikeAchieveSlotData(n.Index, n))
            }
            1 !== o.Mode || e ? ((r = new RoguelikeAchieveViewModel_1.RoguelikeAchieveViewModel)
                    .Init(o), r.ArchiveSlotList = l, r.InstId = ModelManager_1.ModelManager.RoguelikeModel
                    .GetBossChallengeInstId(), UiManager_1.UiManager.OpenView("RoguelikeAchieveView", r)) :
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "Rogue_HintText_NoRecord")
        }
    }
    static OpenRoguelikeSelectRoleView(e) {
        UiManager_1.UiManager.OpenView("RoguelikeEntranceView", e)
    }
    static OpenRoguelikeSkillView(e) {
        this.RoguelikeTalentInfoRequest(e)
            .then(() => {
                UiManager_1.UiManager.OpenView("RoguelikeSkillView", e)
            })
    }
    static ag0(e, o) {
        var r, l = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            ?.SeasonData;
        void 0 !== o?.gT0 && l && (r = o.gT0, l.K_0 = r), void 0 === o ? ModelManager_1.ModelManager
            .RoguelikeModel.CheckInRoguelike() && ControllerHolder_1.ControllerHolder
            .InstanceDungeonEntranceController.LeaveInstanceDungeon() : o && (r = {
                    ButtonTextId: "Rogue_TowerResult_Retry",
                    DescriptionTextId: void 0,
                    IsTimeDownCloseView: !(l = {
                        ButtonTextId: "Rogue_TowerResult_Exit",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !0,
                        OnClickedCallback: () => {
                            this.Sao = ModelManager_1.ModelManager.RoguelikeModel
                                ?.CheckInRoguelike(), ControllerHolder_1.ControllerHolder
                                .InstanceDungeonEntranceController.LeaveInstanceDungeon()
                        }
                    }),
                    IsClickedCloseView: !0,
                    OnClickedCallback: () => {
                        this.RoguelikeBossChallengeStartRequest(e, o.T4d)
                    }
                }, l = {
                    ConfigId: RoguelikeBossChallengeDefine_1.ROGUELIKE_BOSS_CHALLENGE_INSTANCE_SUCCESS,
                    IsSuccess: !0,
                    ButtonInfoList: [l, r],
                    IsBagFull: !1
                }, r = {
                    IsNewRecord: o.Yxs,
                    PassTime: o.uqs,
                    InstId: e,
                    BossTotalCount: o.zT_,
                    FinishedBossIdList: o.BVn,
                    CurrentBossId: o.ru0
                }, l.RoguelikeBossChallengeData = r, ControllerHolder_1.ControllerHolder.ItemRewardController
                .OpenExploreRewardViewNew(l))
    }
    static async RoguelikeTalentInfoRequest(e) {
        var o = Protocol_1.Aki.Protocol.D_s.create(),
            r = (o.UHn = e, await Net_1.Net.CallAsync(28809, o));
        if (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(r.Q4n, 23702);
        else {
            for (const l of Object.keys(r.Mqs)) ModelManager_1.ModelManager.RoguelikeModel
                .SetRoguelikeSkillData(Number(l), r.Mqs[l]);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeDataUpdate)
        }
    }
    static async RoguelikeRoleRoomSelectRequest(e, o) {
        var r = new Protocol_1.Aki.Protocol.Ara,
            e = (r.Mra = e, r.c5n = o, await Net_1.Net.CallAsync(24478, r));
        return e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17014), !1)
    }
    static async RoguelikeSeasonRewardReceiveRequest(e, o) {
        var r = new Protocol_1.Aki.Protocol.G_s,
            o = (r.UHn = o ?? 0, r.c5n = e, await Net_1.Net.CallAsync(16066, r));
        return o.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 23376), !1)
    }
    static async RoguelikeTalentLevelUpRequest(e) {
        var o = Protocol_1.Aki.Protocol.P_s.create(),
            o = (o.r5n = e, await Net_1.Net.CallAsync(24193, o));
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(o.Q4n, 22075) : (ModelManager_1.ModelManager.RoguelikeModel
                .SetRoguelikeSkillData(e, o.F6n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RoguelikeTalentLevelUp, e))
    }
    static async RoguelikeStartRequest(e, o, r, l) {
        var t = Protocol_1.Aki.Protocol.f_s.create(),
            e = (t.xHn = e, t.r6n = o, t.C5n = r, t.OxC = l, t.UHn = ActivityRogueController_1
                .ActivityRogueController.GetCurrentActivityData()
                .SeasonData.UHn, ModelManager_1.ModelManager.RoguelikeModel.CurDungeonId = o,
                BlackScreenController_1.BlackScreenController.AddBlackScreen("None", "LeaveScene"), await Net_1
                .Net.CallAsync(27671, t));
        return BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None", "LeaveScene"), e.Q4n !==
            Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.Q4n, 29220), InstanceDungeonEntranceController_1
                .InstanceDungeonEntranceController.RevertEntranceFlowStep(), !1) : (ModelManager_1.ModelManager
                .InstanceDungeonModel.LastEnterRoleList = r, EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.EnterInstanceDungeon), !0)
    }
    static RoguelikeQuitRequest() {
        if (!this.Sao) {
            const o = ModelManager_1.ModelManager.RoguelikeModel?.CheckIsGuideDungeon();
            var e = Protocol_1.Aki.Protocol.p_s.create();
            Net_1.Net.Call(26002, e, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25367), this.Sao = !o,
                    ModelManager_1.ModelManager.InstanceDungeonModel.ClearInstanceDungeonInfo()
            })
        }
    }
    static RoguelikeResultRequest(e, o) {
        var r;
        this.Sao ? o?.(!1) : ((r = Protocol_1.Aki.Protocol.E_s.create())
            .r6n = e, Net_1.Net.Call(26843, r, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25662), o?.(!1)) : (e = e.dqs,
                    this.q5p(e) ? o?.(!1) : (this.Sao = ModelManager_1.ModelManager.RoguelikeModel
                        ?.CheckInRoguelike(), UiManager_1.UiManager.OpenView("RoguelikeSettleView",
                            e), o?.(!0)))
            }))
    }
    static async RoguelikeInstExtraInfoRequest(e) {
        var o = new Protocol_1.Aki.Protocol.BxC,
            e = (o.UHn = e ?? ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
                .SeasonData.UHn, await Net_1.Net.CallAsync(22489, o));
        if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return e;
        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22489)
    }
    static RogueChooseDataResultRequest(l) {
        const t = ModelManager_1.ModelManager.RoguelikeModel.CurrentRogueGainEntry;
        let n = void 0;
        if (1 === l) n = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.PhantomEntry;
        else if (3 === l) n = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.RoleEntry;
        else if (6 === l) {
            n = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.PhantomEntry;
            var e = t.ShopItemCoinId;
            if (ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeCurrency(e) < (0 === t.CurrentPrice ? t
                    .OriginalPrice : t.CurrentPrice)) return void ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("RoguelikeShopNotEnoughCurrency")
        } else n = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.PhantomEntry;
        const i = new Protocol_1.Aki.Protocol.c_s;
        i.c5n = t?.Index ?? 0, i.RHn = t?.BindId ?? 0, i.AHn = ModelManager_1.ModelManager.RoguelikeModel
            .CurRoomCount, 7 === l && (i.RHn = Protocol_1.Aki.Protocol.s8s.Proto_EventBindId), Net_1.Net.Call(
                26444, i, o => {
                    if (o.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_RogueGainIsSelect) ControllerHolder_1
                        .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26444, o.lvs, !1);
                    else if (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26444, o.lvs);
                    else {
                        var r = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeChooseDataById(i.RHn);
                        r.IsSelect = o?.k2s;
                        let e = void 0;
                        1 === l ? e = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.PhantomEntry : 3 ===
                            l ? e = ModelManager_1.ModelManager.RoguelikeModel.RogueInfo.RoleEntry : 6 === l ? (
                                t.IsSell = !0, e = t) : 7 === l ? o.u_s.eqs.length <= 0 ? r
                            .RogueGainEntryList = [] : o.u_s.eqs.forEach(e => {
                                ModelManager_1.ModelManager.RoguelikeModel.SetRoguelikeChooseData([e])
                            }) : 8 === l && (e = t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .RoguelikeChooseDataResult, e, n, !0, i.RHn, o)
                    }
                })
    }
    static async RoguelikeAchieveSaveRecordRequest(e) {
        var o = Protocol_1.Aki.Protocol.U_0.create(),
            o = (o.T4d = e, await Net_1.Net.CallAsync(22740, o));
        return o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26193), !1) : (EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RoguelikeArchiveSaved, e), !0)
    }
    static RoguelikeAchieveGiveUpRequest(o) {
        var e = Protocol_1.Aki.Protocol.$_0.create();
        Net_1.Net.Call(15197, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18735), o?.(!1)) : o?.(!0)
        })
    }
    static async RogueArchiveListRequest(e) {
        var o = Protocol_1.Aki.Protocol.P_0.create(),
            r = (o.UHn = e, await Net_1.Net.CallAsync(25771, o));
        if (!r) return [];
        if (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 15625), [];
        var l = [];
        for (let e = 0; e < r.Z_0.length; e++) {
            var t = r.Z_0[e],
                n = new RogueArchiveInfoData_1.RogueArchiveInfoData;
            n.Update(t), n.Index = e, l.push(n)
        }
        return l
    }
    static RoguelikeBossChallengeStartRequest(e, o, r) {
        var l = Protocol_1.Aki.Protocol.x_0.create();
        l.r6n = e, l.T4d = o, Net_1.Net.Call(26747, l, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16927), r?.(!1)) : r?.(!0)
        })
    }
    static RoguelikeBossChallengeSelectBossRequest(e, o) {
        var r = Protocol_1.Aki.Protocol.k_0.create();
        r.s5n = e, Net_1.Net.Call(19037, r, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22909), o?.(!1)) : o?.(!0)
        })
    }
    static RoguelikeBossChallengeResultRequest(o, r) {
        var e = Protocol_1.Aki.Protocol.V_0.create();
        e.r6n = o, Net_1.Net.Call(22422, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27307), this.ag0(o, void 0), r?.(!
                    1)) : (this.ag0(o, e.iu0), r?.(!0))
        })
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(21458, RoguelikeController.yao), Net_1.Net.Register(19603, RoguelikeController.Iao),
            Net_1.Net.Register(26734, RoguelikeController.RoguelikeChooseDataNotify), Net_1.Net.Register(23079,
                RoguelikeController.Tao), Net_1.Net.Register(25650, RoguelikeController.Lao), Net_1.Net
            .Register(21909, RoguelikeController.RoguelikeTalentUnlockNotify), Net_1.Net.Register(22378,
                RoguelikeController.RoguelikeCurrencyNotify), Net_1.Net.Register(26766, RoguelikeController
                .RoguelikeCurrencyUpdateNotify), Net_1.Net.Register(18024, RoguelikeController.XMa), Net_1.Net
            .Register(24638, RoguelikeController.RoguelikeGainDataUpdateNotify), Net_1.Net.Register(19400,
                RoguelikeController.Sra), Net_1.Net.Register(17301, RoguelikeController.Tpl), Net_1.Net
            .Register(28077, RoguelikeController.hg0), Net_1.Net.Register(23686, RoguelikeController.lg0)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(21458), Net_1.Net.UnRegister(19603), Net_1.Net.UnRegister(26734), Net_1.Net
            .UnRegister(23079), Net_1.Net.UnRegister(25650), Net_1.Net.UnRegister(21909), Net_1.Net.UnRegister(
                22378), Net_1.Net.UnRegister(26766), Net_1.Net.UnRegister(18024), Net_1.Net.UnRegister(19400),
            Net_1.Net.UnRegister(24638), Net_1.Net.UnRegister(28077), Net_1.Net.UnRegister(23686)
    }
    static UWa(o) {
        return [o.fL_.filter(e => !o.mL_.includes(e)), o.mL_.filter(e => !o.fL_.includes(e))]
    }
    static Lpl(e, o) {
        var r = Protocol_1.Aki.Protocol.Vg_.create();
        r.A5n = e, r.lUl = o, Net_1.Net.Call(15486, r, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16004)
        })
    }
    static async Dao() {
        var e = Protocol_1.Aki.Protocol.T_s.create(),
            e = await Net_1.Net.CallAsync(27473, e);
        e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.RoguelikeModel
            .CheckInRoguelike() && ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByItsType(15) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8, "肉鸽副本进入下个房间失败")
    }
    static async RoguelikeGiveUpGainRequest(e) {
        var o = Protocol_1.Aki.Protocol.k_s.create(),
            e = (o.RHn = e, o.AHn = ModelManager_1.ModelManager.RoguelikeModel.CurRoomCount, await Net_1.Net
                .CallAsync(27255, o));
        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Q4n, 27255) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RoguelikeCloseGainSelectView)
    }
    static async RoguelikeTokenReceiveRequest(e, o) {
        var r = Protocol_1.Aki.Protocol.B_s.create(),
            e = (r.UHn = e, r.s5n = o, await Net_1.Net.CallAsync(25265, r));
        return e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25265), !1)
    }
    static async RoguelikePopularEntriesInfoRequest(e) {
        var o = Protocol_1.Aki.Protocol.Ogs.create(),
            e = (o.r6n = e, o.UHn = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
                .SeasonData.UHn, await Net_1.Net.CallAsync(16056, o));
        return e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16056), e
    }
    static async RoguelikeTrialRoleInfoRequest(e) {
        var o = new Protocol_1.Aki.Protocol.Rfs,
            e = (o.UHn = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
                .SeasonData.UHn, o.Rpl = e, await Net_1.Net.CallAsync(22294, o));
        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Q4n, 22294);
        let r = [];
        for (const l of e.gL_) r = r.concat(l.Rqs);
        return await RoleController_1.RoleController.RobotRolePropRequest(r), e
    }
    static async RoguelikePopularEntriesChangeRequest(e, o) {
        var r = Protocol_1.Aki.Protocol.Ngs.create(),
            e = (r.r6n = e, r.BHn = o, r.UHn = ActivityRogueController_1.ActivityRogueController
                .GetCurrentActivityData()
                .SeasonData.UHn, await Net_1.Net.CallAsync(27740, r));
        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Q4n, 27740), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RoguelikePopularEntriesChange, o)
    }
}
exports.RoguelikeController = RoguelikeController, (_a = RoguelikeController)
    .Sao = !1, RoguelikeController.CurrentFlowListName = "", RoguelikeController.CurrentFlowId = 0, RoguelikeController
    .CurrentStateId = 0, RoguelikeController.RandomEventIndex = 0, RoguelikeController.OnCloseLoading = () => {
        var e, o;
        ModelManager_1.ModelManager.RoguelikeModel.ShowRewardList && 0 < ModelManager_1.ModelManager.RoguelikeModel
            .ShowRewardList.length ? (_a.Sao = !1, e = ModelManager_1.ModelManager.RoguelikeModel.ShowRewardList,
                ModelManager_1.ModelManager.RoguelikeModel.ShowRewardList = void 0, (o = [])
                .push({
                    ButtonTextId: "ConfirmBox_45_ButtonText_1",
                    DescriptionTextId: void 0,
                    DescriptionArgs: void 0,
                    IsTimeDownCloseView: !1,
                    IsClickedCloseView: !1,
                    OnClickedCallback: e => {
                        UiManager_1.UiManager.IsViewShow("ExploreRewardView") && UiManager_1.UiManager
                            .CloseView("ExploreRewardView", e => {
                                e && _a.OpenRoguelikeActivityView()
                                    .finally(() => {
                                        var e, o, r = ModelManager_1.ModelManager.RoguelikeModel
                                            ?.GetParamConfigBySeasonId();
                                        void 0 !== r && void 0 !== r.DungeonList && void 0 !==
                                            ModelManager_1.ModelManager.RoguelikeModel && void 0 !==
                                            ModelManager_1.ModelManager.RoguelikeModel.CurDungeonId && (
                                                e = (o = r.DungeonList.indexOf(ModelManager_1
                                                    .ModelManager.RoguelikeModel.CurDungeonId)) + 1, -
                                                1 !== o && e < r.DungeonList.length && (o =
                                                    ConfigManager_1.ConfigManager.InstanceDungeonConfig
                                                    ?.GetConfig(r.DungeonList[e])) && ModelManager_1
                                                .ModelManager.InstanceDungeonEntranceModel
                                                .CheckInstanceUnlock(o.Id) && (r = MultiTextLang_1
                                                    .configMultiTextLang.GetLocalTextNew(o.MapName),
                                                    UiManager_1.UiManager.OpenView(
                                                        "RoguelikeUnlockTips", r)), ModelManager_1
                                                .ModelManager.RoguelikeModel.CurDungeonId = void 0)
                                    })
                            })
                    }
                }), ItemRewardController_1.ItemRewardController.OpenExploreRewardView(ItemRewardDefine_1
                    .ROGUE_INST_FIRST_REWARD_CONFIG, !0, e, void 0, void 0, o), ModelManager_1.ModelManager
                .RoguelikeModel?.RecordRoguelikeShopRedDot(!1)) : _a.Sao && (_a.Sao = !1, _a
            .OpenRoguelikeActivityView()), _a.CurrentFlowId = 0, _a.CurrentFlowListName = "", _a.CurrentStateId = 0
    }, RoguelikeController.CheckCanOpen = () => {
        return ModelManager_1.ModelManager.RoguelikeModel?.CheckRogueIsOpen() ? ModelManager_1.ModelManager
            .GameModeModel?.IsMulti ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                "Rogue_Multi_Tip"), !1) : !_a.Sao || (ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByTextId("Rogue_Function_Instance_End_Tip"), !1) : (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("Rogue_Function_Not_Open_Tip"), !1)
    }, RoguelikeController.fT0 = () => {
        return ModelManager_1.ModelManager.RoguelikeModel?.CheckRogueIsOpen() ? !ModelManager_1.ModelManager
            .GameModeModel?.IsMulti || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                "Rogue_Multi_Tip"), !1) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                "Rogue_Function_Not_Open_Tip"), !1)
    }, RoguelikeController.CheckCanOpenExitTips = () => !_a.Sao || (ScrollingTipsController_1.ScrollingTipsController
        .ShowTipsById("Rogue_Function_Instance_End_Tip"), !1), RoguelikeController.RoguelikeCurrencyNotify = e => {
        ModelManager_1.ModelManager.RoguelikeModel.RoguelikeCurrencyDictMap.clear();
        for (const o of Object.keys(e.V2s)) ModelManager_1.ModelManager.RoguelikeModel.SetRoguelikeCurrency(Number(o), e
            .V2s[o]);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeCurrencyUpdate), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.PayShopGoodsBuy)
    }, RoguelikeController.RoguelikeCurrencyUpdateNotify = e => {
        var o = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId();
        for (const t of Object.keys(e.$2s)) {
            var r = Number(t),
                l = e.$2s[t];
            ModelManager_1.ModelManager.RoguelikeModel.UpdateRoguelikeCurrency(r, l), r !== o.InsideCurrency || l <=
                0 || ItemHintController_1.ItemHintController.AddRoguelikeItemList(o.InsideCurrency, l)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoguelikeCurrencyUpdate)
    }, RoguelikeController.XMa = e => {
        _a.RoguelikeEventGainNotify(e)
    }, RoguelikeController.RoguelikeEventGainNotify = (e, o) => {
        var r = new Array;
        if (0 < e.z2s.length) {
            for (const l of e.z2s) r.push(new RogueGainEntry_1.RogueGainEntry(l));
            UiManager_1.UiManager.OpenView("RogueEventResultViewOneByOne", new EventResult_1.EventResult(r, o))
        } else if (0 < e.Xna.length) {
            for (const t of e.Xna) r.push(new RogueGainEntry_1.RogueGainEntry(t));
            UiManager_1.UiManager.OpenView("RogueEventResultViewAll", new EventResult_1.EventResult(r, o))
        } else o?.()
    }, RoguelikeController.RoguelikeGainDataUpdateNotify = e => {
        ModelManager_1.ModelManager.RoguelikeModel.RogueInfo && ModelManager_1.ModelManager.RoguelikeModel.RogueInfo
            .Update(e)
    }, RoguelikeController.RoguelikeChooseDataNotify = e => {
        ModelManager_1.ModelManager.RoguelikeModel.SetRoguelikeChooseData(e.eqs), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RoguelikeChooseDataNotify)
    }, RoguelikeController.RoguelikeTalentUnlockNotify = e => {
        ModelManager_1.ModelManager.RoguelikeModel.SetRoguelikeSkillData(e.r5n, 0)
    }, RoguelikeController.Tpl = e => {
        var o, r, l, t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()
            ?.SeasonData;
        t ? (o = t.US_ - t.xS_) <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
            "RogueBlackFlowerRewardNoCount") : ((r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(228))
            .FunctionMap.set(1, () => {
                _a.Lpl(e.A5n, !1)
            }), r.FunctionMap.set(2, () => {
                _a.Lpl(e.A5n, !0)
            }), l = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RogueBlackFlowerRewardTip"), r.Tip =
            StringUtils_1.StringUtils.Format(l, o.toString(), t.US_.toString()), ConfirmBoxController_1
            .ConfirmBoxController.ShowConfirmBoxNew(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 34,
            "领取黒石花奖励失败，赛季数据不存在")
    }, RoguelikeController.Sra = e => {
        e = {
            Index: e.c5n,
            RoomIdList: e.Pra
        };
        UiManager_1.UiManager.OpenView("RogueCharacterRoomSelectView", e)
    }, RoguelikeController.Lao = e => {
        const o = e.dqs;
        _a.q5p(o) || (_a.Sao = !ModelManager_1.ModelManager.RoguelikeModel?.CheckIsGuideDungeon(), o._qs ? TimerSystem_1
            .GameplayTimerSystem.Delay(() => {
                UiManager_1.UiManager.OpenView("RoguelikeSettleView", o)
            }, 2e3) : UiManager_1.UiManager.OpenView("RoguelikeSettleView", o))
    }, RoguelikeController.q5p = e => 0 === e.r6n && (ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() &&
        ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(), !0),
    RoguelikeController.Tao = e => {
        ModelManager_1.ModelManager.RoguelikeModel.CurRoomCount = e.iqs, ModelManager_1.ModelManager.RoguelikeModel
            .TotalRoomCount = e.rqs, ModelManager_1.ModelManager.RoguelikeModel.CurRoomId = e.CL_;
        var o = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguelikeRoomPoolConfig(e.CL_),
            r = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguelikeRoomTypeConfigById(e.vqs);
        ModelManager_1.ModelManager.RoguelikeModel.CurRoomTypeId = r?.RoomType, ModelManager_1.ModelManager
            .RoguelikeModel.CurRoomType = r?.RoomTipsType, StringUtils_1.StringUtils.IsEmpty(o?.RoomsMusicState) ?
            ModelManager_1.ModelManager.RoguelikeModel.CurRoomMusicState = r?.RoomsMusicState : ModelManager_1
            .ModelManager.RoguelikeModel.CurRoomMusicState = o?.RoomsMusicState, 0 !== e.pqs ? ModelManager_1
            .ModelManager.WeatherModel.GetWorldWeatherActor()
            .ChangeWeather(e.pqs, 0) : WeatherController_1.WeatherController.StopWeather(), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Roguelike", 37, "[经典肉鸽] 房间信息变更", ["RoomId", e.CL_], ["RoomTypeId", e.vqs], ["RoomType", r
                ?.RoomType
            ], ["Progress", e.iqs + "/" + e.rqs])
    }, RoguelikeController.Iao = e => {
        e.Q_0 && (ModelManager_1.ModelManager.RoguelikeModel.RogueModeType = e.X_0, ModelManager_1.ModelManager
                .RoguelikeModel.RogueInfo = new RoguelikeInfo_1.RoguelikeInfo(e.Q_0), Log_1.Log.CheckInfo()) && Log_1
            .Log.Info("Roguelike", 37, "[经典肉鸽] 进入玩法", ["Mode", e.X_0], ["Role", e.Q_0.H2s?.v9n])
    }, RoguelikeController.yao = n => {
        var e = new AsyncTask_1.AsyncTask("RoguelikeSubLevelChangeTask", async () => {
            ModelManager_1.ModelManager.SubLevelLoadingModel.ScreenEffect = 1;
            const [o, r] = _a.UWa(n);
            if (0 === o.length && 0 === r.length) await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(15, 3, "RoguelikeSubLevelNotify");
            else {
                var e = Vector_1.Vector.Create(n.iPs, n.rPs, n.gqs),
                    l = new UE.Rotator(0, n.fqs, 0);
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(15, 3,
                    "RoguelikeSubLevelNotify");
                const t = new CustomPromise_1.CustomPromise;
                ControllerHolder_1.ControllerHolder.SubLevelController.ChangeSubLevel(o, r, 0, e, l, e => {
                    e ? t.SetResult(!0) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8,
                        "肉鸽副本子关卡加载失败", ["unloads", o], ["newLoads", r])
                }), await t.Promise
            }
            return await RoguelikeController.Dao(), await LevelLoadingController_1.LevelLoadingController
                .WaitCloseLoading(15, "RoguelikeSubLevelNotify", 1), !0
        });
        TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run()
    }, RoguelikeController.hg0 = e => {
        UiManager_1.UiManager.GetViewByName("RoguelikeBossChallengeView") && UiManager_1.UiManager.CloseView(
            "RoguelikeBossChallengeView"), UiManager_1.UiManager.OpenView("RoguelikeBossChallengeView", e.eu0)
    }, RoguelikeController.lg0 = e => {
        var o = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        _a.ag0(o, e.iu0)
    }, RoguelikeController.CreateCloseViewCallBack = (t, n) => {
        var e = t.$na?.Wna;
        if (!(void 0 === e || e.length <= 0)) {
            const i = new Array;
            for (const o of e)
                if (o.Qna && i.push(o.Qna), o.Kna.length <= 0)
                    for (const r of o.Kna) i.push(r);
            if (!(i.length <= 0)) {
                let r = 0,
                    l;
                return l = e => {
                    if (!1 === e && Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8,
                            "CreateCloseViewCallBack err", ["index", r], ["notify", t]), r >= i.length) n?.();
                    else {
                        var o = i[r++];
                        switch (o.R5n) {
                            case "m_s":
                                RoguelikeController.RoguelikeEventGainNotify(o.m_s, l);
                                break;
                            case "Pns":
                                ItemRewardController_1.ItemRewardController.OnItemObtainNotify(o.Pns, l)
                        }
                    }
                }
            }
        }
        n?.()
    };
//# sourceMappingURL=RoguelikeController.js.map
