"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerController = void 0;
const BabelTowerLevelById_1 = require("../../../../../Core/Define/ConfigQuery/BabelTowerLevelById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ItemRewardController_1 = require("../../../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../../../ItemReward/ItemRewardDefine"),
    LogReportController_1 = require("../../../LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    BabelTowerData_1 = require("./BabelTowerData"),
    BabelTowerSubView_1 = require("./BabelTowerSubView");
class BabelTowerController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.Gec = e => {
                var t = BabelTowerController.GetBabelTowerData();
                for (const r of e.QX_)(ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(r
                            .ELl)
                        .IsDifficult ? t.HardLevelDataMap : t.NormalLevelDataMap)
                    .set(r.ELl, r), t.RoleLockData.set(r.ELl, r.FX_);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo),
                    BabelTowerController.jsv()
            }, this.Nec = e => {
                var t = BabelTowerController.GetBabelTowerData();
                for (const r of e.KX_) t.DeTermUnlock.set(r.HX_, r.$X_)
            }, this.Vec = e => {
                var t = BabelTowerController.GetBabelTowerData();
                for (const r of e.XX_) t.BuffUnlock.set(r.WX_, r.$X_)
            }, this.jec = e => {
                var t = BabelTowerController.GetBabelTowerData();
                for (const r of e.E$s) t.NormalQuest.set(r.s5n, r);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
            }, this.Hec = e => {
                var t = BabelTowerController.GetBabelTowerData();
                for (const r of e.E$s) t.DailyQuest.set(r.s5n, r);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
            }, this.$ec = t => {
                const a = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData;
                if (a) {
                    const s = a.LevelId,
                        _ = a.CurStarNum,
                        c = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(s),
                        v = c.InstId,
                        w = c.PassStar;
                    var r = _ >= w,
                        o = t.JX_;
                    const f = c.IsDifficult;
                    if (o && f) {
                        const T = BabelTowerController.GetBabelTowerData(),
                            e = a.TraceId,
                            d = T.GetOldLevelRank(s),
                            C = T.GetOldTotalRank();
                        BabelTowerController.jsv()
                            .then(() => {
                                BabelTowerController.$sv(s, _, w, v, e, d, C)
                            });
                        var l = {
                            LevelId: s,
                            StarNum: _,
                            PassDate: Number(MathUtils_1.MathUtils.LongToBigInt(t.Qxs)),
                            PassTime: t.Y2s,
                            TeamRoleIdList: ModelManager_1.ModelManager.SceneTeamModel
                                .GetTeamRoleConfigIdList(),
                            BuffIdList: a.BuffSelection,
                            DeTermIdList: a.DeTermIdList
                        };
                        void UiManager_1.UiManager.OpenView("BabelTowerSettlementView", l)
                    } else {
                        let e = void 0;
                        l = o ? ItemRewardDefine_1.BABEL_TOWER_SUCCESS : ItemRewardDefine_1.BABEL_TOWER_FAIL;
                        if (o) {
                            o = {
                                NewBabelBuffIds: t.ylc,
                                NewBabelDeTermIds: t.Slc,
                                StarTextParam: {
                                    Params: [_, w],
                                    TextKey: r ? "Text_BabelResultOverStarNum_Text" :
                                        "Text_BabelResultUnderStarNum_Text"
                                },
                                TipTextId: r ? "Text_BabelResultOverStarTip_Text" :
                                    "Text_BabelResultUnderStarTip_Text"
                            };
                            e = {
                                ConfigId: l,
                                IsSuccess: !0,
                                BabelTowerSuccessData: o
                            }
                        } else {
                            var n = [],
                                o = ModelManager_1.ModelManager.TrainingDegreeModel.GetTrainingDataList();
                            if (o)
                                for (const T of o) {
                                    var i = {
                                        TrainingData: T
                                    };
                                    n.push(i)
                                }
                            e = {
                                ConfigId: l,
                                IsSuccess: !1,
                                ExploreBarDataList: n
                            }
                        }
                        o = [], l = (o.push({
                            ButtonTextId: "Text_ButtonTextExit_Text",
                            DescriptionTextId: void 0,
                            IsTimeDownCloseView: !1,
                            IsClickedCloseView: !1,
                            OnClickedCallback: e => {
                                var t;
                                f ? (t = {
                                    IfReturnToBabelTowerMainView: !0,
                                    IfLeaveInstanceDungeonWhenMainViewClose: !0
                                }, UiManager_1.UiManager.OpenView(
                                    "BabelTowerHardLevelChoseView", t)) : (t = {
                                    IfReturnToBabelTowerMainView: !0,
                                    IfLeaveInstanceDungeonWhenMainViewClose: !0
                                }, UiManager_1.UiManager.OpenView(
                                    "BabelTowerNormalLevelChoseView", t))
                            }
                        }), !(t.JX_ && r));
                        l && (o.push({
                                ButtonTextId: "Text_ChallengeAgain_Text",
                                DescriptionTextId: void 0,
                                IsTimeDownCloseView: !1,
                                IsClickedCloseView: !1,
                                OnClickedCallback: () => {
                                    var t = UiManager_1.UiManager.GetViewByName("ExploreRewardView")
                                        .GetBottomToggleState();
                                    if (t && 1 === t) {
                                        let e = 0;
                                        t = a.DeTermIdList;
                                        if (t)
                                            for (const o of t) {
                                                var r = ConfigManager_1.ConfigManager
                                                    .BabelTowerConfig.GetBabelTowerDeTerm(o);
                                                e += r.Star
                                            }
                                        t = {
                                            BabelTowerLevelId: s,
                                            InstanceId: v,
                                            RoleList: BabelTowerController
                                                .GetTeamRoleConfigIdListWithFill(),
                                            BuffList: a?.BuffSelection ?? [-1, -1],
                                            BuffCount: c.OptionalBabelBuffNum,
                                            StarNumber: e,
                                            SkillBranchIdList: []
                                        };
                                        c.IsDifficult ? UiManager_1.UiManager.OpenView(
                                                "BabelTowerHardLevelInfoViewNew", t) : UiManager_1
                                            .UiManager.OpenView("BabelTowerLevelInfoView", t)
                                    } else BabelTowerController.ReChallengeBabelTower()
                                }
                            }), e.StateToggle = {
                                DescriptionTextId: "Text_ChangeFormation_Text"
                            }), e.ButtonInfoList = o, ItemRewardController_1.ItemRewardController
                            .OpenExploreRewardViewNew(e)
                    }
                }
            }, this.p_c = e => {
                ModelManager_1.ModelManager.BabelTowerModel.UpdateCurrentChallengeInstDataByNotify(e)
            }, this.mbc = e => {
                BabelTowerController.GetBabelTowerData()
                    .CurrentItemCount = e.lbc
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_ActivityBabel"
        }
        OnCreateSubPageComponent(e) {
            return new BabelTowerSubView_1.BabelTowerSubView
        }
        OnCreateActivityData(e) {
            return BabelTowerController.ActivityId = e.s5n, new BabelTowerData_1.BabelTowerData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(15299, this.Gec), Net_1.Net.Register(26507, this.Nec), Net_1.Net.Register(26480, this
                    .Vec), Net_1.Net.Register(24209, this.jec), Net_1.Net.Register(22769, this.Hec), Net_1.Net
                .Register(29750, this.$ec), Net_1.Net.Register(28467, this.p_c), Net_1.Net.Register(21486, this.mbc)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(15299), Net_1.Net.UnRegister(26507), Net_1.Net.UnRegister(26480), Net_1.Net
                .UnRegister(24209), Net_1.Net.UnRegister(22769), Net_1.Net.UnRegister(29750), Net_1.Net.UnRegister(
                    28467), Net_1.Net.UnRegister(21486)
        }
        OnAddEvents() {}
        OnRemoveEvents() {}
        static async SelectBabelActivityDeTermRequest(e, t) {
            var r = Protocol_1.Aki.Protocol.BX_.create(),
                e = (r.eY_ = e, r.GX_ = t, await Net_1.Net.CallAsync(20546, r));
            return !(!e || e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28421), 1))
        }
        static async SubmitDeTermSelectionAndJump(e, t, r, o = !0) {
            await BabelTowerController.SelectBabelActivityDeTermRequest(e, t) && o && BabelTowerController
                .OpenPreBattleView(e, r)
        }
        static OpenPreBattleView(e, t) {
            var r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e);
            if (r) {
                var o = BabelTowerController.GetBabelTowerData(),
                    o = (r.IsDifficult ? o.HardLevelDataMap : o.NormalLevelDataMap)
                    .get(e),
                    a = [];
                for (const l of o?.VX_ ?? []) 0 < l && a.push(l);
                e = {
                    BabelTowerLevelId: e,
                    InstanceId: r.InstId,
                    RoleList: a,
                    BuffList: o?.Dt1 ?? [-1, -1],
                    BuffCount: r.OptionalBabelBuffNum,
                    StarNumber: t,
                    SkillBranchIdList: []
                };
                UiManager_1.UiManager.OpenView("BabelTowerHardLevelInfoViewNew", e)
            }
        }
        static BabelTowerTaskRewardRequest(e) {
            var t = Protocol_1.Aki.Protocol.TX_.create();
            t.gps = e, Net_1.Net.Call(15120, t, e => {
                e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22673)
            })
        }
        static BabelTowerMultiTaskRewardRequest(e) {
            var t;
            0 !== e.length && ((t = Protocol_1.Aki.Protocol.TX_.create())
                .B6n = e, t.w6n = BabelTowerController.ActivityId, Net_1.Net.Call(15120, t, e => {
                    e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22673)
                }))
        }
        static BabelTowerDailyTaskRewardRequest(e) {
            var t = Protocol_1.Aki.Protocol.LX_.create();
            t.gps = e, Net_1.Net.Call(29558, t, e => {
                e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23721)
            })
        }
        static ResetBabelTowerLevelRequest(e) {
            var t = Protocol_1.Aki.Protocol.RX_.create();
            t.eY_ = e, Net_1.Net.Call(29376, t, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25620) : (ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "BabelTowerResetLevelTips"), BabelTowerController.jsv()))
            })
        }
        static BabelTowerSettlementRequest() {
            var e = Protocol_1.Aki.Protocol.xX_.create();
            Net_1.Net.Call(29320, e, e => {
                e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26255)
            })
        }
        static ReChallengeBabelTower() {
            var e = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData,
                t = e.LevelId,
                r = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(t)
                .InstId,
                o = this.GetTeamRoleConfigIdListWithFill(),
                a = this.GetSkillBranchIdListFromRoleList(o);
            this.BabelTowerStartRequest(r, o, t, e.BuffSelection ?? [], a)
        }
        static GetTeamRoleConfigIdListWithFill() {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList();
            for (let e = t.length; e < 3; e++) t.push(0);
            return t
        }
        static GetSkillBranchIdListFromRoleList(e) {
            var t, r = [];
            for (const o of e) 0 < o && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(o) ? (t =
                ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o)
                ?.GetRoleId() ?? o, t = ModelManager_1.ModelManager.RoleModel
                .GetRoleSkillBranchIdInCurrentGamePlay(t), r.push(t)) : r.push(0);
            return r
        }
        static BabelTowerStartRequest(e, t, r, o, a) {
            r = {
                    ELl: r,
                    TLl: o,
                    ajC: a ?? []
                }, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.iY_ = r, o =
                ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0, a = o + "_" + Date.now();
            ModelManager_1.ModelManager.BabelTowerModel.SetTraceId(a), ControllerHolder_1.ControllerHolder
                .InstanceDungeonController.PrewarTeamFightRequest(e, t, 0, 0)
                .then(e => {
                    e && (ModelManager_1.ModelManager.BabelTowerModel.CurrentSelectLevel = 0)
                })
        }
        static GetBabelTowerData() {
            return ModelManager_1.ModelManager.ActivityModel.GetActivityById(BabelTowerController.ActivityId)
        }
        static OnClickInstanceDungeonExitButton() {
            var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            2 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(e) && ((e =
                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(276))
                .IsEscViewTriggerCallBack = !1, e.FunctionMap.set(1, () => {
                    UiManager_1.UiManager.OpenView("BabelTowerMainView", {
                        IfLeaveInstanceDungeonWhenClose: !0
                    })
                }), e.FunctionMap.set(2, () => {
                    this.ReChallengeBabelTower()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        }
        static SaveNewLevelData(e) {
            var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .BabelTowerNewLevel) ?? new Map;
            t.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .BabelTowerNewLevel, t)
        }
        static async GetRankListRequest(r) {
            return new Promise(t => {
                var e = Protocol_1.Aki.Protocol.vh0.create();
                e.w6n = r, Net_1.Net.Call(25994, e, e => {
                    !e || e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? t(void 0) : t(e)
                })
            })
        }
        static SaveNewLevelClickData(e, t) {
            var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .BabelTowerNewLevelHasClick) ?? new Map;
            r.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .BabelTowerNewLevelHasClick, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .BabelTowerLevelClick, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .BabelTowerDifficultyLevelClick, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, this.ActivityId)
        }
        static async jsv() {
            var e = BabelTowerController.GetBabelTowerData();
            await BabelTowerController.RequestRankDataList(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.BabelTowerRefreshLevelInfo)
        }
        static async RequestRankDataList(e) {
            var t = Protocol_1.Aki.Protocol.vh0.create(),
                t = (t.w6n = e.Id, await Net_1.Net.CallAsync(25994, t));
            if (t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                e.SetRawFriendData(t.dnc ?? []), e.SetRawSelfData(t.mnc);
                var r = [];
                for (const a of t.dnc ?? []) {
                    var o = this.ConvertProtoToRankData(a, r.length + 1, !1);
                    o && r.push(o)
                }
                e.SetRankDataList(r), t.mnc ? (t = this.ConvertProtoToRankData(t.mnc, 0, !0), e.SetMyRankData(t)) :
                    e.SetMyRankData(void 0)
            }
        }
        static ConvertProtoToRankDataByLevel(e, t) {
            var r = e.mPc;
            if (r && 0 !== r.length) {
                r = r.find(e => e.e8n === t);
                if (r && !((r.rxs ?? 0) <= 0)) {
                    var o = [],
                        a = [];
                    if (r.Eh0)
                        for (const l of r.Eh0) l.Q6n && !o.includes(l.Q6n) && (o.push(l.Q6n), a.push(l.Ebs ?? 0));
                    return {
                        Ranking: 0,
                        Name: e.H8n ?? "",
                        ShowName: e.lnc ?? !0,
                        HeadId: e.dSs ?? 0,
                        TowerLevel: r.e8n ?? 0,
                        PassStar: r.rxs ?? 0,
                        PassTime: r.Y2s ?? 0,
                        RoleIdList: o,
                        RoleLevelList: a,
                        IsMyRank: !1,
                        HasData: !0,
                        TitleId: e.w8d ?? 0,
                        TitleStarLevel: e.L8d ?? 0,
                        PlayerId: e.W5n ?? 0
                    }
                }
            }
        }
        static ConvertProtoToRankData(r, o, a) {
            var l = r.mPc;
            if (l && 0 !== l.length) {
                var n = l[0],
                    i = [],
                    s = [];
                let e = 0,
                    t = 0;
                for (const _ of l)
                    if (e += _.rxs ?? 0, t += _.Y2s ?? 0, _.Eh0)
                        for (const c of _.Eh0) c.Q6n && !i.includes(c.Q6n) && (i.push(c.Q6n), s.push(c.Ebs ?? 0));
                return {
                    Ranking: o,
                    Name: r.H8n ?? "",
                    ShowName: r.lnc ?? !0,
                    HeadId: r.dSs ?? 0,
                    TowerLevel: n.e8n ?? 0,
                    PassStar: e,
                    PassTime: t,
                    RoleIdList: i,
                    RoleLevelList: s,
                    IsMyRank: a,
                    HasData: !0,
                    TitleId: r.w8d ?? 0,
                    TitleStarLevel: r.L8d ?? 0,
                    PlayerId: r.W5n ?? 0
                }
            }
        }
        static SetShowNameRequest(e, t) {
            var r = Protocol_1.Aki.Protocol.Ch0.create();
            r.w6n = e, r.lnc = t, Net_1.Net.Call(22765, r, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17610) : this.GetBabelTowerData()
                    .SetSelfShowName(t))
            })
        }
        static $sv(t, e, r, o, a, l, n) {
            var i = BabelTowerController.GetBabelTowerData(),
                s = i.GetRawSelfData();
            let _ = e;
            s?.mPc && (s = s.mPc.find(e => e.e8n === t)) && (_ = s.rxs ?? e);
            s = i.GetRankDataList();
            let c = 0;
            for (const w of s)
                if (w.IsMyRank && w.TowerLevel === t) {
                    c = w.Ranking;
                    break
                } let v = 0;
            for (const f of s)
                if (f.IsMyRank) {
                    v = f.Ranking;
                    break
                } i.SaveOldRankData(t, c, v);
            s = new LogReportDefine_1.BabelTowerRankChangeEvent;
            s.i_best_star = _, s.i_current_star = e, s.i_target_star = r, s.i_dungeon_id = o, s.s_trace_id = a, s
                .s_battle_id = a, s.i_old_exp = l, s.i_new_exp = c, s.i_old_level = n, s.i_new_level = v,
                LogReportController_1.LogReportController.LogReport(s)
        }
    }(exports.BabelTowerController = BabelTowerController)
    .ActivityId = 0;
//# sourceMappingURL=BabelTowerController.js.map
