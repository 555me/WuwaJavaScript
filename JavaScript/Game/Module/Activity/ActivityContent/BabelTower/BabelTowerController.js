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
            var r = BabelTowerController.GetBabelTowerData();
            for (const t of e.KX_) r.DeTermUnlock.set(t.HX_, t.$X_)
        };
        this.Vec = e =>
        {
            var r = BabelTowerController.GetBabelTowerData();
            for (const t of e.XX_) r.BuffUnlock.set(t.WX_, t.$X_)
        };
        this.jec = e =>
        {
            var r = BabelTowerController.GetBabelTowerData();
            for (const t of e.E$s) r.NormalQuest.set(t.s5n, t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.Id)
        };
        this.Hec = e =>
        {
            var r = BabelTowerController.GetBabelTowerData();
            for (const t of e.E$s) r.DailyQuest.set(t.s5n, t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.Id)
        };
        this.$ec = r =>
        {
            const a = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData;
            if (a)
            {
                const w = a.LevelId;
                var t = a.CurStarNum;
                const v = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(w);
                c = v.InstId;
                var o = v.PassStar;
                l = o <= t;
                n = r.JX_;
                const T = v.IsDifficult;
                if (n && l && BabelTowerController.tgy(w, T, t, r), n && T) BabelTowerController.NIy(w, t, o, c, a, r);
                else
                {
                    let e = void 0;
                    var i = n ? ItemRewardDefine_1.BABEL_TOWER_SUCCESS : ItemRewardDefine_1.BABEL_TOWER_FAIL;
                    if (n)
                    {
                        n = {
                            NewBabelBuffIds: r.ylc,
                            NewBabelDeTermIds: r.Slc,
                            StarTextParam:
                            {
                                Params: [t, o],
                                TextKey: l ? "Text_BabelResultOverStarNum_Text" : "Text_BabelResultUnderStarNum_Text"
                            },
                            TipTextId: l ? "Text_BabelResultOverStarTip_Text1" : "Text_BabelResultUnderStarTip_Text"
                        };
                        e = {
                            ConfigId: i,
                            IsSuccess: !0,
                            BabelTowerSuccessData: n
                        }
                    }
                    else
                    {
                        var s = [];
                        t = ModelManager_1.ModelManager.TrainingDegreeModel.GetTrainingDataList();
                        if (t)
                            for (const e of t)
                            {
                                var _ = {
                                    TrainingData: e
                                };
                                s.push(_)
                            }
                        e = {
                            ConfigId: i,
                            IsSuccess: !1,
                            ExploreBarDataList: s
                        }
                    }
                    o = [];
                    n = (o.push(
                    {
                        ButtonTextId: "Text_ButtonTextExit_Text",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !1,
                        OnClickedCallback: e =>
                        {
                            var r;
                            T ? (r = {
                                IfReturnToBabelTowerMainView: !0,
                                IfLeaveInstanceDungeonWhenMainViewClose: !0
                            }, UiManager_1.UiManager.OpenView("BabelTowerHardLevelChoseView", r)) : (r = {
                                IfReturnToBabelTowerMainView: !0,
                                IfLeaveInstanceDungeonWhenMainViewClose: !0
                            }, UiManager_1.UiManager.OpenView("BabelTowerNormalLevelChoseView", r))
                        }
                    }), !(r.JX_ && l));
                    n && (o.push(
                    {
                        ButtonTextId: "Text_ChallengeAgain_Text",
                        DescriptionTextId: void 0,
                        IsTimeDownCloseView: !1,
                        IsClickedCloseView: !1,
                        OnClickedCallback: () =>
                        {
                            var r = UiManager_1.UiManager.GetViewByName("ExploreRewardView").GetBottomToggleState();
                            if (r && 1 === r)
                            {
                                let e = 0;
                                r = a.DeTermIdList;
                                if (r)
                                    for (const o of r)
                                    {
                                        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(o);
                                        e += t.Star
                                    }
                                r = {
                                    BabelTowerLevelId: w,
                                    InstanceId: c,
                                    RoleList: BabelTowerController.GetTeamRoleConfigIdListWithFill(),
                                    BuffList: a?.BuffSelection ?? [-1, -1],
                                    BuffCount: v.OptionalBabelBuffNum,
                                    StarNumber: e
                                };
                                UiManager_1.UiManager.OpenView("BabelTowerHardLevelInfoViewNew", r)
                            }
                            else BabelTowerController.ReChallengeBabelTower()
                        }
                    }); e.StateToggle = {
                        DescriptionTextId: "Text_ChangeFormation_Text"
                    });
                    e.ButtonInfoList = o, ItemRewardController_1.ItemRewardController.OpenExploreRewardViewNew(e)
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
        Net_1.Net.Register(21440; this.Gec), Net_1.Net.Register(24618; this.Nec), Net_1.Net.Register(21577; this.Vec), Net_1.Net.Register(21420; this.jec), Net_1.Net.Register(23786; this.Hec), Net_1.Net.Register(16355; this.$ec), Net_1.Net.Register(17488; this.p_c), Net_1.Net.Register(28082; this.mbc)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21440), Net_1.Net.UnRegister(24618), Net_1.Net.UnRegister(21577), Net_1.Net.UnRegister(21420), Net_1.Net.UnRegister(23786), Net_1.Net.UnRegister(16355), Net_1.Net.UnRegister(17488), Net_1.Net.UnRegister(28082)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, BabelTowerController.Ylo)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, BabelTowerController.Ylo)
    }
    static async SelectBabelActivityDeTermRequest(e, r)
    {
        var t = Protocol_1.Aki.Protocol.BX_.create();
        e = (t.eY_ = e; t.GX_ = r, await Net_1.Net.CallAsync(17576, t));
        return !(!e || e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17683), 1))
    }
    static async SubmitDeTermSelectionAndJump(e, r, t; o = !0, a)
    {
        await BabelTowerController.SelectBabelActivityDeTermRequest(e, r) && o && BabelTowerController.OpenPreBattleView(e, t)
    }
    static OpenPreBattleView(e, r)
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e);
        if (t)
        {
            var o = BabelTowerController.GetBabelTowerData();
            o = (t.IsDifficult ? o.HardLevelDataMap : o.NormalLevelDataMap).get(e);
            a = [];
            for (const l of 0 < (o?.xt1?.length ?? 0) ? o.xt1 : o?.VX_ ?? []) 0 < l && a.push(l);
            BabelTowerController.RemoveOutdatedMainRoleTrialIds(a);
            e = {
                BabelTowerLevelId: e,
                InstanceId: t.InstId,
                RoleList: a,
                BuffList: o?.Dt1 ?? [-1, -1],
                BuffCount: t.OptionalBabelBuffNum,
                StarNumber: r
            };
            UiManager_1.UiManager.OpenView("BabelTowerHardLevelInfoViewNew", e)
        }
    }
    static RemoveOutdatedMainRoleTrialIds(r)
    {
        if (r && 0 !== r.length)
        {
            var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            o = ModelManager_1.ModelManager.RoleModel;
            a = ConfigManager_1.ConfigManager.RoleConfig;
            for (let e = 0; e < r.length; e++)
            {
                var l;
                n = r[e];
                n <= 0 || (n < RoleDefine_1.ROBOT_DATA_MIN_ID ? (l = o.GetRoleDataById(n)?.GetRoleId() ?? 0, o.IsMainRole(l) && !o.GetRoleInstanceById(l) && (r[e] = 0)) : (l = a.GetTrialRoleConfig(n)) && (n = o.GetRoleDataById(n)?.GetRoleId() ?? 0, o.IsMainRole(n)) && l.Gender !== t && (r[e] = 0))
            }
        }
    }
    static BabelTowerTaskRewardRequest(e)
    {
        var r = Protocol_1.Aki.Protocol.TX_.create();
        r.gps = e, Net_1.Net.Call(24223, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16607) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        })
    }
    static BabelTowerMultiTaskRewardRequest(e)
    {
        var r;
        0 !== e.length && ((r = Protocol_1.Aki.Protocol.TX_.create()).B6n = e; r.w6n = BabelTowerController.ActivityId, Net_1.Net.Call(24223, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16607) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        }))
    }
    static BabelTowerDailyTaskRewardRequest(e)
    {
        var r = Protocol_1.Aki.Protocol.LX_.create();
        r.gps = e, Net_1.Net.Call(25570, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23540) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, BabelTowerController.ActivityId))
        })
    }
    static ResetBabelTowerLevelRequest(e)
    {
        var r = Protocol_1.Aki.Protocol.RX_.create();
        r.eY_ = e, Net_1.Net.Call(22844, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27850) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelTowerResetLevelTips"); BabelTowerController.GetBabelTowerData().ClearMyRankData()))
        })
    }
    static BabelTowerSettlementRequest()
    {
        var e = Protocol_1.Aki.Protocol.xX_.create();
        Net_1.Net.Call(26063, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22271)
        })
    }
    static ReChallengeBabelTower()
    {
        var e = ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData;
        r = e.LevelId;
        t = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(r).InstId;
        o = this.GetTeamRoleConfigIdListWithFill();
        this.BabelTowerStartRequest(t, o, r, e.BuffSelection ?? []; this.BuildSkillBranchListFromRoleList(o))
    }
    static GetTeamRoleConfigIdListWithFill()
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList()
    }
    static BuildSkillBranchListFromRoleList(e)
    {
        const r = ModelManager_1.ModelManager.RoleModel;
        return e.map(e => e <= 0 ? 0 : r.GetRoleSkillBranchIdInGamePlay(e, "BabelTower"))
    }
    static BabelTowerStartRequest(e, r, t, o, a)
    {
        var l = BabelTowerController.GetBabelTowerData();
        l = (BabelTowerController.RequestRankDataList(l, !0),
        {
            ELl: t,
            TLl: o,
            ajC: a
        });
        a = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.iY_ = l, ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0);
        l = a + "_" + Date.now();
        ModelManager_1.ModelManager.BabelTowerModel.SetTraceId(l), ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, r, 0, 0).then(e =>
        {
            e && (ModelManager_1.ModelManager.BabelTowerModel.CurrentSelectLevel = 0, BabelTowerController.Aoy(ModelManager_1.ModelManager.BabelTowerModel.CurrentChallengeInstData?.TraceId ?? "", t, o))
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
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevel) ?? new Map;
        r.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevel, r)
    }
    static SaveNewLevelClickData(e, r)
    {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick) ?? new Map;
        t.set(e, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.BabelTowerNewLevelHasClick, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerLevelClick, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerDifficultyLevelClick, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityId)
    }
    static tgy(e, r, t, o)
    {
        var a, l;
        n = BabelTowerController.GetBabelTowerData();
        r = (r ? n.HardLevelDataMap : n.NormalLevelDataMap).get(e);
        r && (n = r.jX_ ?? 0; e = r.ZHv ?? 0; a = Number(o.Y2s); r.dMs = !0; e = 0 === e || t === n && 0 < a && a < e; l = (n = n < t) || e, n && (r.jX_ = t), e && (r.ZHv = a), l) && ((n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList()) && 0 < n.length && (r.xt1 = n), 0 < (t = o.ylc ?? []).length) && (r.Dt1 = t)
    }
    static async NIy(e, r, t, o, a, l)
    {
        var n = BabelTowerController.GetBabelTowerData();
        i = a.TraceId;
        s = n.GetOldLevelRank(e);
        _ = n.GetOldTotalRank();
        w = (await BabelTowerController.RequestRankDataList(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo), n.CalcMyRankFromRawData(!0, e));
        n = n.CalcMyRankFromRawData(!1, e);
        t = (BabelTowerController.q8v(e, r, t, o, i, s, w, _, n),
        {
            LevelId: e,
            StarNum: r,
            PassDate: Number(MathUtils_1.MathUtils.LongToBigInt(l.Qxs)),
            PassTime: l.Y2s,
            TeamRoleIdList: ModelManager_1.ModelManager.SceneTeamModel.GetTeamRoleConfigIdList(),
            BuffIdList: a.BuffSelection,
            DeTermIdList: a.DeTermIdList,
            OldLevelRank: s,
            NewLevelRank: w,
            OldTotalRank: _,
            NewTotalRank: n
        });
        UiManager_1.UiManager.OpenView("BabelTowerSettlementView", t)
    }
    static async RequestRankDataList(e; r = !1)
    {
        var t = Protocol_1.Aki.Protocol.Rh0.create();
        t = (t.w6n = e.Id, await Net_1.Net.CallAsync(29408, t));
        if (t)
        {
            var o = t.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_BabelRankListInCd;
            if (!o)
            {
                if (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return;
                e.SetRawFriendData(t.dnc)
            }
            e.SetRawSelfData(t.mnc), r && e.CacheAllOldRanks()
        }
    }
    static ConvertProtoToRankData(e, r, t)
    {
        var o = e.mPc;
        if (0 === o.length) return !1;
        var a = -1 === t;
        o = a ? o : o.filter(e => e.e8n === t && 0 < e.Y2s);
        if (0 === o.length) return !1;
        let l = 0;
        n = 0;
        var i = [];
        s = [];
        for (const _ of o)
        {
            l += _.rxs, n += _.Y2s;
            for (const w of _.Ph0) i.push(w.Q6n), s.push(w.Ebs)
        }
        return !(n <= 0 || (r.Name = e.H8n; r.ShowName = e.lnc; r.HeadId = e.dSs; r.TowerLevel = o[0].e8n; r.PassStar = l; r.PassTime = n; r.RoleIdList = i; r.RoleLevelList = s; r.HasData = !0; r.TitleId = e.w8d; r.TitleStarLevel = e.L8d; r.PlayerId = e.W5n; r.ShowRoleList = !a, 0))
    }
    static async SetShowNameRequestAsync(e, r)
    {
        var t = Protocol_1.Aki.Protocol.Ih0.create();
        e = (t.w6n = e; t.lnc = r, await Net_1.Net.CallAsync(16067, t));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28419) : this.GetBabelTowerData().SetSelfShowName(r))
    }
    static q8v(r, e, t, o, a, l, n, i, s)
    {
        var _ = BabelTowerController.GetBabelTowerData().GetRawSelfData();
        let w = e;
        _?.mPc && (_ = _.mPc.find(e => e.e8n === r)) && (w = _.rxs ?? e);
        _ = new LogReportDefine_1.BabelTowerRankChangeEvent;
        _.i_best_star = w;
        _.i_current_star = e;
        _.i_target_star = t;
        _.i_dungeon_id = o;
        _.s_trace_id = a;
        _.s_battle_id = a;
        _.i_old_exp = l;
        _.i_new_exp = n;
        _.i_old_level = i;
        _.i_new_level = s, LogReportController_1.LogReportController.LogReport(_)
    }
    static qqy(e, r)
    {
        if (e.length !== r.length) return !1;
        var t = new Map;
        for (const a of e) t.set(a, (t.get(a) ?? 0) + 1);
        for (const l of r)
        {
            var o = t.get(l) ?? 0;
            if (o <= 0) return !1;
            t.set(l, o - 1)
        }
        return !0
    }
    static Aoy(e, r, t)
    {
        var o = new LogReportDefine_1.BabelTowerEnterSelectionLogEvent;
        t = t.filter(e => 0 < e);
        r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(r);
        const a = r?.RecommendBuff ?? [];
        var l, n;
        i = 0 < t.length && t.every(e => a.includes(e));
        i = (o.s_buff_selection = i; o.o_buff_selection = t.map(e =>
        {
            var r = new LogReportDefine_1.BuffSelectionData;
            return r.i_buff_id = e, r
        }), ModelManager_1.ModelManager.BabelTowerModel.GetAllActiveDeTermList());
        s = new Set;
        for ([l, n] of ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo) 0 === l || 2 !== n.State && 3 !== n.State || s.add(l);
        o.o_debuff_selection = [...s].map(e =>
        {
            var r = new LogReportDefine_1.DeBuffSelectionData;
            return r.i_debuff_id = e, r
        });
        t = ModelManager_1.ModelManager.BabelTowerModel?.CurrentQuickIndex ?? -1;
        let _ = "非预设";
        0 <= t && r && (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(r.InstId)?.[t]) && BabelTowerController.qqy(i, r.BuffGroup) && (_ = r.DifficultyTextKey);
        o.s_debuff_selection = _;
        o.s_trace_id = e;
        o.s_battle_id = e, LogReportController_1.LogReportController.LogReport(o)
    }
}(exports.BabelTowerController = BabelTowerController).ActivityId = 0;
BabelTowerController.Ylo = () =>
{
    BabelTowerController.ActivityId <= 0 || BabelTowerController.GetBabelTowerData()?.UpdateAllLevelRoleIds()
};
//# sourceMappingURL=BabelTowerController.js.map
