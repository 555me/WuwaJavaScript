"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerController = void 0;
const BabelTowerLevelById_1 = require("../../../../../Core/Define/ConfigQuery/BabelTowerLevelById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ItemRewardController_1 = require("../../../ItemReward/ItemRewardController");
ItemRewardDefine_1 = require("../../../ItemReward/ItemRewardDefine");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
BabelTowerData_1 = require("./BabelTowerData");
BabelTowerSubView_1 = require("./BabelTowerSubView");
class BabelTowerController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Gec = e =>
        {
            BabelTowerController.GetBabelTowerData().UpdateLevelInfosAndNotify(e.QX_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo)
        };
        this.Nec = e =>
        {
            var t = BabelTowerController.GetBabelTowerData();
            for (const r of e.KX_) t.DeTermUnlock.set(r.HX_, r.$X_)
        };
        this.Vec = e =>
        {
            var t = BabelTowerController.GetBabelTowerData();
            for (const r of e.XX_) t.BuffUnlock.set(r.WX_, r.$X_)
        };
        this.jec = e =>
        {
            var t = BabelTowerController.GetBabelTowerData();
            for (const r of e.E$s) t.NormalQuest.set(r.s5n, r);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
        };
        this.Hec = e =>
        {
            var t = BabelTowerController.GetBabelTowerData();
            for (const r of e.E$s) t.DailyQuest.set(r.s5n, r);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
        };
        this.$ec = t =>
        {
            const a = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData;
            if (a)
            {
                const _ = a.LevelId;
                v = a.CurStarNum;
                w = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(_);
                c = w.InstId;
                T = w.PassStar;
                var r = v >= T;
                o = t.JX_;
                const f = w.IsDifficult;
                if (o && r && BabelTowerController.oDv(_, f, v, t), o && f)
                {
                    const C = BabelTowerController.GetBabelTowerData();
                    e = a.TraceId;
                    d = C.GetOldLevelRank(_);
                    B = C.GetOldTotalRank();
                    BabelTowerController.aIv().then(() =>
                    {
                        BabelTowerController.hIv(_, v, T, c, e, d, B)
                    });
                    var l = {
                        LevelId: _,
                        StarNum: v,
                        PassDate: Number(MathUtils_1.MathUtils.LongToBigInt(t.Qxs)),
                        PassTime: t.Y2s,
                        TeamRoleIdList: ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList(),
                        BuffIdList: a.BuffSelection,
                        DeTermIdList: a.DeTermIdList
                    };
                    void UiManager_1.UiManager.OpenView("BabelTowerSettlementView", l)
                }
                else
                {
                    let e = void 0;
                    l = o ? ItemRewardDefine_1.BABEL_TOWER_SUCCESS : ItemRewardDefine_1.BABEL_TOWER_FAIL;
                    if (o)
                    {
                        var n = {
                            NewBabelBuffIds: t.ylc,
                            NewBabelDeTermIds: t.Slc,
                            StarTextParam:
                            {
                                Params: [v, T],
                                TextKey: r ? "Text_BabelResultOverStarNum_Text" : "Text_BabelResultUnderStarNum_Text"
                            },
                            TipTextId: r ? "Text_BabelResultOverStarTip_Text1" : "Text_BabelResultUnderStarTip_Text"
                        };
                        e = {
                            ConfigId: l,
                            IsSuccess: !0,
                            BabelTowerSuccessData: n
                        }
                    }
                    else
                    {
                        var i = [];
                        n = ModelManager_1.ModelManager.TrainingDegreeModel.GetTrainingDataList();
                        if (n)
                            for (const C of n)
                            {
                                var s = {
                                    TrainingData: C
                                };
                                i.push(s)
                            }
                        e = {
                            ConfigId: l,
                            IsSuccess: !1,
                            ExploreBarDataList: i
                        }
                    }
                    n = [];
                    l = (n.push(
                    {
                        ButtonTextId: "Text_ButtonTextExit_Text",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !1,
                        OnClickedCallback: e =>
                        {
                            var t;
                            f ? (t = {
                                IfReturnToBabelTowerMainView: !0,
                                IfLeaveInstanceDungeonWhenMainViewClose: !0
                            }, UiManager_1.UiManager.OpenView("BabelTowerHardLevelChoseView", t)) : (t = {
                                IfReturnToBabelTowerMainView: !0,
                                IfLeaveInstanceDungeonWhenMainViewClose: !0
                            }, UiManager_1.UiManager.OpenView("BabelTowerNormalLevelChoseView", t))
                        }
                    }), !(t.JX_ && r));
                    l && (n.push(
                    {
                        ButtonTextId: "Text_ChallengeAgain_Text",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !1,
                        OnClickedCallback: () =>
                        {
                            var t = UiManager_1.UiManager.GetViewByName("ExploreRewardView").GetBottomToggleState();
                            if (t && 1 === t)
                            {
                                let e = 0;
                                t = a.DeTermIdList;
                                if (t)
                                    for (const o of t)
                                    {
                                        var r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(o);
                                        e += r.Star
                                    }
                                t = {
                                    BabelTowerLevelId: _,
                                    InstanceId: c,
                                    RoleList: BabelTowerController.GetTeamRoleConfigIdListWithFill(),
                                    BuffList: a?.BuffSelection ?? [-1, -1],
                                    BuffCount: w.OptionalBabelBuffNum,
                                    StarNumber: e
                                };
                                UiManager_1.UiManager.OpenView("BabelTowerHardLevelInfoViewNew", t)
                            }
                            else BabelTowerController.ReChallengeBabelTower()
                        }
                    }); e.StateToggle = {
                        DescriptionTextId: "Text_ChangeFormation_Text"
                    });
                    e.ButtonInfoList = n, o && !f && BabelTowerController.aIv(), ItemRewardController_1.ItemRewardController.OpenExploreRewardViewNew(e)
                }
            }
        };
        this.p_c = e =>
        {
            ModelManager_1.ModelManager.BabelTowerModel.UpdateCurrentChallengeInstDataByNotify(e)
        };
        this.mbc = e =>
        {
            BabelTowerController.GetBabelTowerData().CurrentItemCount = e.lbc
        }
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityBabel"
    }
    OnCreateSubPageComponent(e)
    {
        return new BabelTowerSubView_1.BabelTowerSubView
    }
    OnCreateActivityData(e)
    {
        return BabelTowerController.ActivityId = e.s5n, new BabelTowerData_1.BabelTowerData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(15299; this.Gec), Net_1.Net.Register(26507; this.Nec), Net_1.Net.Register(26480; this.Vec), Net_1.Net.Register(24209; this.jec), Net_1.Net.Register(22769; this.Hec), Net_1.Net.Register(29750; this.$ec), Net_1.Net.Register(28467; this.p_c), Net_1.Net.Register(21486; this.mbc)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(15299), Net_1.Net.UnRegister(26507), Net_1.Net.UnRegister(26480), Net_1.Net.UnRegister(24209), Net_1.Net.UnRegister(22769), Net_1.Net.UnRegister(29750), Net_1.Net.UnRegister(28467), Net_1.Net.UnRegister(21486)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, BabelTowerController.Ylo)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, BabelTowerController.Ylo)
    }
    static async SelectBabelActivityDeTermRequest(e, t)
    {
        var r = Protocol_1.Aki.Protocol.BX_.create();
        e = (r.eY_ = e; r.GX_ = t, await Net_1.Net.CallAsync(20546, r));
        return !(!e || e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28421), 1))
    }
    static async SubmitDeTermSelectionAndJump(e, t, r; o = !0, a)
    {
        await BabelTowerController.SelectBabelActivityDeTermRequest(e, t) && o && (BabelTowerController.OpenPreBattleView(e, r); o = ModelManager_1.ModelManager.BabelTowerModel?.CurrentQuickIndex ?? -1, BabelTowerController.DPv(t, ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData?.DeTermIdList, ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData?.TraceId ?? "", e, o))
    }
    static OpenPreBattleView(e, t)
    {
        var r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e);
        if (r)
        {
            var o = BabelTowerController.GetBabelTowerData();
            o = (r.IsDifficult ? o.HardLevelDataMap : o.NormalLevelDataMap).get(e);
            a = [];
            for (const l of 0 < (o?.xt1?.length ?? 0) ? o.xt1 : o?.VX_ ?? []) 0 < l && a.push(l);
            BabelTowerController.RemoveOutdatedMainRoleTrialIds(a);
            e = {
                BabelTowerLevelId: e,
                InstanceId: r.InstId,
                RoleList: a,
                BuffList: o?.Dt1 ?? [-1, -1],
                BuffCount: r.OptionalBabelBuffNum,
                StarNumber: t
            };
            UiManager_1.UiManager.OpenView("BabelTowerHardLevelInfoViewNew", e)
        }
    }
    static RemoveOutdatedMainRoleTrialIds(t)
    {
        if (t && 0 !== t.length)
        {
            var r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            o = ModelManager_1.ModelManager.RoleModel;
            a = ConfigManager_1.ConfigManager.RoleConfig;
            for (let e = 0; e < t.length; e++)
            {
                var l;
                n = t[e];
                n <= 0 || (n < RoleDefine_1.ROBOT_DATA_MIN_ID ? (l = o.GetRoleDataById(n)?.GetRoleId() ?? 0, o.IsMainRole(l) && !o.GetRoleInstanceById(l) && (t[e] = 0)) : (l = a.GetTrialRoleConfig(n)) && (n = o.GetRoleDataById(n)?.GetRoleId() ?? 0, o.IsMainRole(n)) && l.Gender !== r && (t[e] = 0))
            }
        }
    }
    static BabelTowerTaskRewardRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.TX_.create();
        t.gps = e, Net_1.Net.Call(15120, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22673) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        })
    }
    static BabelTowerMultiTaskRewardRequest(e)
    {
        var t;
        0 !== e.length && ((t = Protocol_1.Aki.Protocol.TX_.create()).B6n = e; t.w6n = BabelTowerController.ActivityId, Net_1.Net.Call(15120, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22673) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        }))
    }
    static BabelTowerDailyTaskRewardRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.LX_.create();
        t.gps = e, Net_1.Net.Call(29558, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23721) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        })
    }
    static ResetBabelTowerLevelRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.RX_.create();
        t.eY_ = e, Net_1.Net.Call(29376, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25620) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelTowerResetLevelTips"); BabelTowerController.GetBabelTowerData().ClearRankData(), BabelTowerController.aIv()))
        })
    }
    static BabelTowerSettlementRequest()
    {
        var e = Protocol_1.Aki.Protocol.xX_.create();
        Net_1.Net.Call(29320, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26255)
        })
    }
    static ReChallengeBabelTower()
    {
        var e = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData;
        t = e.LevelId;
        r = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(t).InstId;
        o = this.GetTeamRoleConfigIdListWithFill();
        this.BabelTowerStartRequest(r, o, t, e.BuffSelection ?? []; this.BuildSkillBranchListFromRoleList(o))
    }
    static GetTeamRoleConfigIdListWithFill()
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList()
    }
    static BuildSkillBranchListFromRoleList(e)
    {
        const t = ModelManager_1.ModelManager.RoleModel;
        return e.map(e =>
        {
            return e <= 0 ? 0 : (e = t.GetRoleDataById(e)?.GetRoleId() ?? e; t.GetRoleSkillBranchIdInGamePlay(e, "BabelTower"))
        })
    }
    static BabelTowerStartRequest(e, t, r, o, a)
    {
        var l = BabelTowerController.GetBabelTowerData();
        n = l.CalcMyRankFromRawData(!0, r);
        i = l.CalcMyRankFromRawData(!1, r);
        l = (l.SaveOldRankData(r, n, i),
        {
            ELl: r,
            TLl: o,
            ajC: a
        });
        n = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.iY_ = l, ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0);
        i = n + "_" + Date.now();
        a = (ModelManager_1.ModelManager.BabelTowerModel.SetTraceId(i), ModelManager_1.ModelManager.BabelTowerModel?.CurrentQuickIndex ?? -1);
        BabelTowerController.DPv(o, ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData?.DeTermIdList, i, r, a), ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, t, 0, 0).then(e =>
        {
            e && (ModelManager_1.ModelManager.BabelTowerModel.CurrentSelectLevel = 0)
        })
    }
    static GetBabelTowerData()
    {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(BabelTowerController.ActivityId)
    }
    static OnClickInstanceDungeonExitButton()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        2 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(e) && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(276)).IsEscViewTriggerCallBack = !1, e.FunctionMap.set(1, () =>
        {
            UiManager_1.UiManager.OpenView("BabelTowerMainView",
            {
                IfLeaveInstanceDungeonWhenClose: !0
            })
        }), e.FunctionMap.set(2, () =>
        {
            this.ReChallengeBabelTower()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
    }
    static SaveNewLevelData(e)
    {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevel) ?? new Map;
        t.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevel, t)
    }
    static async GetRankListRequest(r)
    {
        return new Promise(t =>
        {
            var e = Protocol_1.Aki.Protocol.vh0.create();
            e.w6n = r, Net_1.Net.Call(25994, e; e =>
            {
                !e || e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? t(void 0) : t(e)
            })
        })
    }
    static SaveNewLevelClickData(e, t)
    {
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick) ?? new Map;
        r.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerLevelClick, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerDifficultyLevelClick, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
    static oDv(e, t, r, o)
    {
        var a, l;
        n = BabelTowerController.GetBabelTowerData();
        t = (t ? n.HardLevelDataMap : n.NormalLevelDataMap).get(e);
        t && (n = t.jX_ ?? 0; e = t.eRv ?? 0; a = Number(o.Y2s); t.dMs = !0; e = 0 === e || r === n && 0 < a && a < e; l = (n = n < r) || e, n && (t.jX_ = r), e && (t.eRv = a), l) && ((n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList()) && 0 < n.length && (t.xt1 = n), 0 < (r = o.ylc ?? []).length) && (t.Dt1 = r)
    }
    static async aIv()
    {
        var e = BabelTowerController.GetBabelTowerData();
        await BabelTowerController.RequestRankDataList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo)
    }
    static async RequestRankDataList(e)
    {
        var t = Protocol_1.Aki.Protocol.vh0.create();
        t = (t.w6n = e.Id, await Net_1.Net.CallAsync(25994, t));
        if (t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
        {
            e.SetRawFriendData(t.dnc ?? []);
            e.SetRawSelfData(t.mnc), e.PatchSelfDataWithLocalLevelData();
            var r = [];
            for (const a of t.dnc ?? [])
            {
                var o = this.ConvertProtoToRankData(a, r.length + 1, !1);
                o && r.push(o)
            }
            e.SetRankDataList(r), t.mnc ? (t = this.ConvertProtoToRankData(t.mnc, 0, !0); e.SetMyRankData(t)) : e.SetMyRankData(void 0)
        }
    }
    static ConvertProtoToRankDataByLevel(e, t)
    {
        var r = e.mPc;
        if (r && 0 !== r.length)
        {
            r = r.find(e => e.e8n === t);
            if (r && !((r.rxs ?? 0) <= 0))
            {
                var o = [];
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
    static ConvertProtoToRankData(e, t, r)
    {
        var o = e.mPc;
        if (o && 0 !== o.length)
        {
            var a = [];
            l = [];
            n = this.BDv(o);
            for (const i of o)
                if (i.Eh0)
                    for (const s of i.Eh0) s.Q6n && !a.includes(s.Q6n) && (a.push(s.Q6n), l.push(s.Ebs ?? 0));
            return {
                Ranking: t,
                Name: e.H8n ?? "",
                ShowName: e.lnc ?? !0,
                HeadId: e.dSs ?? 0,
                TowerLevel: o[0]?.e8n ?? 0,
                PassStar: n.TotalStar,
                PassTime: n.TotalTime,
                RoleIdList: a,
                RoleLevelList: l,
                IsMyRank: r,
                HasData: !0,
                TitleId: e.w8d ?? 0,
                TitleStarLevel: e.L8d ?? 0,
                PlayerId: e.W5n ?? 0
            }
        }
    }
    static BDv(e)
    {
        var t = new Map;
        for (const _ of e)
        {
            var r, o, a, l;
            n = _.e8n ?? 0;
            ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(n)?.IsDifficult && (l = t.get(n); r = _.rxs ?? 0; o = _.Y2s ?? 0, !l || (a = l.rxs ?? 0; l = l.Y2s ?? 0, a < r) || r === a && o < l) && t.set(n, _)
        }
        let i = 0;
        s = 0;
        for (const v of t.values()) i += v.rxs ?? 0, s += v.Y2s ?? 0;
        return {
            TotalStar: i,
            TotalTime: s
        }
    }
    static SetShowNameRequest(e, t)
    {
        var r = Protocol_1.Aki.Protocol.Ch0.create();
        r.w6n = e;
        r.lnc = t, Net_1.Net.Call(22765, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17610) : this.GetBabelTowerData().SetSelfShowName(t))
        })
    }
    static hIv(t, e, r, o, a, l, n)
    {
        var i = BabelTowerController.GetBabelTowerData();
        s = i.GetRawSelfData();
        let _ = e;
        s?.mPc && (s = s.mPc.find(e => e.e8n === t)) && (_ = s.rxs ?? e);
        var s = i.CalcMyRankFromRawData(!0, t);
        i = i.CalcMyRankFromRawData(!1, t);
        v = new LogReportDefine_1.BabelTowerRankChangeEvent;
        v.i_best_star = _;
        v.i_current_star = e;
        v.i_target_star = r;
        v.i_dungeon_id = o;
        v.s_trace_id = a;
        v.s_battle_id = a;
        v.i_old_exp = l;
        v.i_new_exp = s;
        v.i_old_level = n;
        v.i_new_level = i, LogReportController_1.LogReportController.LogReport(v)
    }
    static DPv(e, t, r, o, a)
    {
        var l = new LogReportDefine_1.BabelTowerEnterSelectionLogEvent;
        e = e.filter(e => 0 < e);
        o = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(o);
        const n = o?.RecommendBuff ?? [];
        var i = 0 < e.length && e.every(e => n.includes(e));
        i = (l.s_buff_selection = i; l.o_buff_selection = e, (t ?? []).filter(e => 0 < e));
        l.o_debuff_selection = i;
        let s = "非预设";
        0 <= a && o && (e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(o.InstId)?.[a]) && (s = e.DifficultyTextKey);
        l.s_debuff_selection = s;
        l.s_trace_id = r;
        l.s_battle_id = r, LogReportController_1.LogReportController.LogReport(l)
    }
}(exports.BabelTowerController = BabelTowerController).ActivityId = 0;
BabelTowerController.Ylo = () =>
{
    BabelTowerController.ActivityId <= 0 || BabelTowerController.GetBabelTowerData()?.UpdateAllLevelRoleIds()
};
//# sourceMappingURL=BabelTowerController.js.map
