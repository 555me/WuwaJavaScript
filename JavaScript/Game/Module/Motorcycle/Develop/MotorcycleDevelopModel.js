"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleDevelopModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
FormationAttributeController_1 = require("../../Abilities/FormationAttributeController");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
MotorcycleDevelopDefine_1 = require("./MotorcycleDevelopDefine");
class MotorcycleDevelopModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.qbi = -1;
        this.OFf = -1;
        this.UGf = 0;
        this.xGf = 0;
        this.BGf = !1;
        this.zVl = 1;
        this.AWm = 0;
        this.Amf = 0;
        this.GFf = void 0;
        this.OQo = "MotorLevel";
        this.DWm = 0;
        this.tff = 0;
        this.Dmf = [];
        this.TechNodeMap = new Map;
        this.DamgeIdToSkillLevel = new Map;
        this.Umf = new Map;
        this.UWm = new Map;
        this.FAg = void 0
    }
    UpdateMotorInfo(e)
    {

        this.zVl = e.ycf;
        this.AWm = e.Scf;
        this.Amf = e.Ccf;
        this.UGf = e.QFf;
        this.xGf = e.KFf;
        this.DWm = e.gcf;
        this.BGf = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit) ?? !1, -1 === this.qbi && (this.qbi = this.zVl), -1 === this.OFf && (this.OFf = this.AWm);
        this.UpdateTechTree(e.Mcf);
        this.UpdateAllTreeTask(e.pcf);
        this.UpdateMotorLevelEffect()
    }
    OnClear()
    {

        return this.RemoveSwitchTechTreeLockTimer(), !0
    }
    GetMotorTabList()
    {

        var t = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("MotorcycleRootView");
        r = t.length;
        i = [];
        for (let e = 0; e < r; e++)
        {

            var o = t[e];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(o.FunctionId) && i.push(o)
        }
        return i
    }
    GetLastLevel()
    {

        return this.qbi
    }
    GetLastExp()
    {

        return this.OFf
    }
    GetCurLevel()
    {

        return this.zVl
    }
    GetCurExp()
    {

        return this.AWm
    }
    GetCurRewardedMaxLv()
    {

        return this.Amf
    }
    GetAttrValueByType(e, t)
    {

        let r = 0;
        var i = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
        o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(t);
        if (o)
        {

            var a = o.WorldLv2Attack.get(i);
            s = o.WorldLv2MotorShield.get(i);
            switch (e)
            {

                case 3:
                    r = a || 0;
                    break;
                case 1:
                    r = o.Speed;
                    break;
                case 5:
                    r = o.NitrogenSpeedValue;
                    break;
                case 2:
                    r = o.NitrogenValue;
                    break;
                case 7:
                    r = o.NitrogenRecoverRate;
                    break;
                case 8:
                    r = o.NitrogenRecoverCoolDown;
                    break;
                case 6:
                    r = o.NitrogenConsumeRate;
                    break;
                case 9:
                    r = o.MotorInitialShieldRate;
                    break;
                case 4:
                    r = s || 0;
                    break;
                case 10:
                    r = o.MotorShieldRecoverRate;
                    break;
                case 11:
                    r = o.MotorShieldCoolDown;
                    break;
                case 12:
                    r = o.SoaringEnergy
            }
        }
        return r
    }
    GetNextLevelExp()
    {

        var e = ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList();
        e = Math.min(this.zVl + 1, e.length);
        let t = 0;
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(e);
        return t = e ? e.Exp : t
    }
    GetPreviewRewardByLevel(e)
    {

        let t = [];
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(e);
        return (t = e ? this.GetPreviewReward(e.RewardId) : t).sort((e, t) =>
        {

            var e = e[0].ItemId;
            t = t[0].ItemId;
            r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
            r = r ? r.QualityId : 0;
            i = i ? i.QualityId : 0;
            return r !== i ? i - r : e - t
        }), t
    }
    GetAllPreviewReward()
    {

        const r = [];
        var e = ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList();
        t = new Map;
        for (const s of e)
        {

            var i = s.RewardId;
            if (0 !== i)
            {

                i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(i)?.DropPreview;
                if (i)
                    for (var [o, a] of i)
                    {

                        let e = t.get(o);
                        e ? e[1] = e[1] + a : (e = [
                        {

                            IncId: 0,
                            ItemId: o
}, a], t.set(o, e))
                    }
            }
        }
        return t.forEach((e, t) =>
        {

            r.push(e)
        }), r.sort((e, t) =>
        {

            var e = e[0].ItemId;
            t = t[0].ItemId;
            r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
            r = r ? r.QualityId : 0;
            i = i ? i.QualityId : 0;
            return r !== i ? i - r : e - t
        }), r
    }
    GetPreviewReward(e)
    {

        var t = [];
        if (0 !== e)
        {

            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e)?.DropPreview;
            if (e)
                for (var [r, i] of e)
                {

                    r = [
                    {

                        IncId: 0,
                        ItemId: r
}, i];
                    t.push(r)
                }
        }
        return t
    }
    IsDailyExpToLimit()
    {

        return 0 < this.xGf && this.UGf >= this.xGf
    }
    UpdateMotorExpAndLevel(e)
    {

        this.AWm = e.ILs;
        this.zVl = e.TLs;
        this.UGf = e.QFf;
        this.xGf = e.KFf;
        this.UpdateMotorLevelEffect()
    }
    UpdateMotorRewardedMaxLevel(e)
    {

        this.Amf = e.Ccf
    }
    CheckMotorExpChange()
    {

        this.qbi < this.zVl && (this.SetLevelUp(this.qbi; this.zVl; this.AWm; this.OFf); this.qbi = this.zVl);
        this.OFf = this.AWm;
        0 === this.UGf && (this.BGf = !1, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit, !1));
        this.IsDailyExpToLimit() && !this.BGf && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorBike_ExpLimit_Tips"); this.BGf = !0, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit, !0))
    }
    SetExpChange(e, t, r, i, o)
    {

        this.ovi(
        {

            AddExp: !0,
            PreLevel: e,
            PreExp: r,
            CurLevel: e,
            CurExp: t
        })
    }
    SetLevelUp(e, t, r, i)
    {

        this.ovi(
        {

            AddExp: !0,
            PreLevel: e,
            PreExp: i,
            CurLevel: t,
            CurExp: r
        })
    }
    ONn(e)
    {

        this.GFf && (e.AddExp && (this.GFf.AddExp = e.AddExp), e.PreLevel < this.GFf.PreLevel ? (this.GFf.PreLevel = e.PreLevel; this.GFf.PreExp = e.PreExp) : e.PreLevel === this.GFf.PreLevel && e.PreExp <= this.GFf.PreExp && (this.GFf.PreExp = e.PreExp), e.CurLevel > this.GFf.CurLevel ? (this.GFf.CurLevel = e.CurLevel; this.GFf.CurExp = e.CurExp) : e.CurLevel === this.GFf.CurLevel && e.CurExp >= this.GFf.CurExp && (this.GFf.CurExp = e.CurExp))
    }
    ovi(e)
    {

        UiManager_1.UiManager.IsViewOpen("MotorcycleLevelUpView") && this.GFf ? this.ONn(e) : (this.GFf = e, UiManager_1.UiManager.GetViewByName("MotorcycleLevelUpView") || UiManager_1.UiManager.OpenView("MotorcycleLevelUpView"; this.GFf))
    }
    GetCacheData()
    {

        return this.GFf
    }
    ClearCacheData()
    {

        this.GFf = void 0
    }
    UpdateMotorLevelEffect()
    {

        var e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(this.zVl);
        e ? FormationAttributeController_1.FormationAttributeController.AddSpeedModifier(this.OQo, 14, 0, e.NitrogenRecoverRate, 0) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 85, "无效的等级", ["Level";
this.zVl])
    }
    RedDotHasLevelUpReward()
    {

        return this.Amf < this.zVl
    }
    xWm()
    {

        if (!(0 < this.TechNodeMap.size))
            for (const t of ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorTreeIds())
                for (const r of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(t))
                {

                    var e = new MotorcycleDevelopDefine_1.MotorTechTreeNode(r.Id, r.TreeType, r.PreNode);
                    this.TechNodeMap.set(r.Id, e)
                }
    }
    UpdateCurTreeType(e)
    {

        this.DWm = e
    }
    UpdateSelectedTreeType(e)
    {

        this.tff = e
    }
    UpdateDamgeIdToSkillLevel(e, t, r)
    {

        if (t !== r)
        {

            if (0 < t)
            {

                t = this.GetnodeEffectConfig(e, t);
                if (t)
                    for (const o of t.DamageIdList) this.DamgeIdToSkillLevel.delete(o)
            }
            if (0 < r)
            {

                var i = this.GetnodeEffectConfig(e, r);
                if (i)
                    for (const a of i.DamageIdList) this.DamgeIdToSkillLevel.has(a) ? Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 85, "重复的结算ID", ["ID", a]) : this.DamgeIdToSkillLevel.set(a, i.SkillLevel)
            }
        }
    }
    UpdateTechNodeList(e)
    {

        for (const r of e)
        {

            var t = this.TechNodeMap.get(r.s5n);
            t && (this.UpdateDamgeIdToSkillLevel(r.s5n, t.NodeLevel, r.F6n); t.NodeLevel = r.F6n; t.CurrentValue = r.lMs; t.TargetValue = r.j6n, r.CMs) && (t.Status = 1 <= r.F6n ? 1 : 0)
        }
    }
    UpdateOneTechTree(e)
    {

        e = e.vcf;
        this.xWm();
        for (const r of e)
        {

            var t = this.TechNodeMap.get(r.s5n);
            t && (this.UpdateDamgeIdToSkillLevel(r.s5n, t.NodeLevel, r.F6n); t.NodeLevel = r.F6n; t.CurrentValue = r.lMs; t.TargetValue = r.j6n, r.CMs) && (t.Status = 1 <= r.F6n ? 1 : 0)
        }
    }
    UpdateTechTree(e)
    {

        for (const t of e) this.UnlockTechTree(t.fcf);
        this.UpdateOneTechTree(t)
    }
    UpdateTechTreeNewUnlocked(e, t)
    {

        var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_MotorDevelopNewUnlockTree);
        t ? r.Add(e) : r.Remove(e)
    }
    UnlockTechNode(e)
    {

        for (const t of e) this.RefreshTechTreeNode(t, 0)
    }
    UnlockTechTree(e)
    {

        this.Dmf.includes(e) || this.Dmf.push(e);
        this.Dmf.sort((e, t) =>
        {

            e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
            t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(t);
            return (e ? e.Order : 0) - (t ? t.Order : 0)
        })
    }
    GetCommonTechNodeIdList(e)
    {

        var t = [];
        const r = [];
        for (const i of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) 0 === i.Type && t.push(i);
        return t.sort((e, t) => e.GeneralNodeSortOrder - t.GeneralNodeSortOrder), t.forEach(e =>
        {

            r.push(e.Id)
        }), r
    }
    FindTechNodeIdByCoord(e, t)
    {

        let r = -1;
        for (const o of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(t))
        {

            var i = o.ExclusiveNodeSortOrder;
            if (e[0] === i[0] && e[1] === i[1])
            {

                r = o.Id;
                break
            }
        }
        return r
    }
    GetSkillLevelByDamageId(e)
    {

        return this.DamgeIdToSkillLevel.get(e)
    }
    GetCurTreeType()
    {

        return this.DWm
    }
    GetSelectedTreeType()
    {

        return this.tff
    }
    GetActivatedTreeTypeList()
    {

        return this.Dmf
    }
    GetTechNodeById(e)
    {

        return this.TechNodeMap.get(e)
    }
    GetExclusiveNodeParamList(e)
    {

        var t;
        r = [];
        i = [];
        for (const d of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) 1 === d.Type && (t = d.ExclusiveNodeSortOrder, i.push(t));
        var o, a;
        s = new Map;
        for (const M of i)
        {

            var n;
            h = M[0];
            l = M[1];
            0 < h && ((n = s.get(h) ?? []).includes(l) || n.push(l), n.sort((e, t) => e - t), s.set(h, n))
        }
        for ([o, a] of s)
        {

            var c = [];
            f = [];
            for (const _ of a) 0 < _ ? c.push(this.FindTechNodeIdByCoord([o, _], e)) : _ < 0 && f.push(this.FindTechNodeIdByCoord([o, _], e));
            var g = this.FindTechNodeIdByCoord([o, 0], e);
            r.push(
            {

                TopIds: c,
                BottomIds: f,
                MiddleId: g
            })
        }
        return r
    }
    RefreshTechTreeNode(e, t)
    {

        e = this.GetTechNodeById(e);
        e && (e.Status = t)
    }
    IsLinkTimeNodeActivated()
    {

        var e = CommonParamById_1.configCommonParamById.GetIntConfig("MotorTechLinkTimeNodeId") ?? 0;
        e = this.GetTechNodeById(e);
        return void 0 !== e && 1 === e.Status
    }
    IsPreNodeActivated(e)
    {

        let t = !1;
        e.PreNodeIds && 0 !== e.PreNodeIds.length || (t = !0);
        for (const i of e.PreNodeIds)
        {

            if (0 === i)
            {

                t = !0;
                break
            }
            var r = this.GetTechNodeById(i);
            if (r && 1 === r.Status)
            {

                t = !0;
                break
            }
        }
        return t
    }
    IsAllNodeMaxLevel(e)
    {

        for (const r of this.TechNodeMap.values())
            if (r.TreeType === e)
            {

                var t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(r.NodeId);
                if (!t) return !1;
                if (r.NodeLevel < t.TechLv.length) return !1
            } return !0
    }
    GetnodeEffectConfig(e, t)
    {

        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e);
        if (e && !(t <= 0))
        {

            e = e.TechLv[t - 1];
            t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(e);
            if (t) return ConfigManager_1.ConfigManager.MotorConfig.GetMotorEffectConfig(t.Effect)
        }
    }
    CanUpgradeNode(e)
    {

        var t, r;
        i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e.TreeType);
        return !!i && !(!(t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId)) || (e = e.NodeLevel === t.TechLv.length ? e.NodeLevel : e.NodeLevel + 1; t = t.TechLv[e - 1], !(r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(t))) || !r.Consume) && 0 <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i.TpItemId) - r.Consume
    }
    RedDotHasAnyNewTechTree()
    {

        for (const e of this.Dmf)
            if (this.RedDotHasNewTechTree(e)) return !0;
        return !1
    }
    RedDotHasNewTechTree(e)
    {

        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_MotorDevelopNewUnlockTree).Has(e)
    }
    RedDotHasUpgradableTechNode(e)
    {

        for (const o of this.TechNodeMap.values())
        {

            var t = void 0 === e || o.TreeType === e;
            r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(o.NodeId);
            r = o.NodeLevel >= r.TechLv.length;
            i = -1 === o.Status;
            if (t && !r && !i && this.CanUpgradeNode(o)) return !0
        }
        return !1
    }
    UpdateOneTask(e)
    {

        let t = this.UWm.get(e.s5n);
        t || (r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(e.s5n), (t = new MotorcycleDevelopDefine_1.MotorTechTaskNode).TaskId = r.Id; t.TreeType = r.TreeType; this.UWm.set(e.s5n, t));
        t.StartTime = MathUtils_1.MathUtils.LongToNumber(e.Mps);
        t.EndTime = MathUtils_1.MathUtils.LongToNumber(e.dps);
        t.ProcessInfo.Current = e.$m1.lMs;
        t.ProcessInfo.Target = e.$m1.j6n;
        t.RewardInfo.WaitRewardCount = e.DS_.jm1;
        t.RewardInfo.RewardedCount = e.DS_.mLs;
        t.RewardInfo.MaxRewardCount = e.DS_.Hm1;
        var r = e.h5n;
        switch (r)
        {

            case Protocol_1.Aki.Protocol.Icf.Proto_Unknown:
                t.Type = 0;
                break;
            case Protocol_1.Aki.Protocol.Icf.Proto_Single:
                t.Type = 1;
                break;
            case Protocol_1.Aki.Protocol.Icf.Proto_Cycle:
                t.Type = 3;
                break;
            case Protocol_1.Aki.Protocol.Icf.Proto_Limited:
                t.Type = 2
        }
    }
    UpdateOneTreeTask(e)
    {

        for (const t of e) this.UpdateOneTask(t)
    }
    UpdateAllTreeTask(e)
    {

        for (const t of e) this.Umf.set(t.fcf, t.Ecf);
        this.UpdateOneTreeTask(t.cMs)
    }
    GetTaskNodeInfo(e)
    {

        return this.UWm.get(e)
    }
    GetTaskListByTree(r)
    {

        const i = [];
        o = TimeUtil_1.TimeUtil.GetServerTime();
        return this.UWm.forEach((e, t) =>
        {

            e.TreeType === r && (2 === e.Type ? e.StartTime < o && e.EndTime > o && i.push(e) : (3 !== e.Type || 0 !== e.RewardInfo.MaxRewardCount && -1 !== e.RewardInfo.MaxRewardCount) && i.push(e))
        }), i.sort((e, t) =>
        {

            var r, i;
            o = e.RewardInfo.WaitRewardCount;
            a = t.RewardInfo.WaitRewardCount;
            return o !== a ? a - o : (a = e.RewardInfo.MaxRewardCount; o = t.RewardInfo.MaxRewardCount; r = e.RewardInfo.RewardedCount; i = t.RewardInfo.RewardedCount, (a = 0 < a && a <= r ? 0 : 1) != (r = 0 < o && o <= i ? 0 : 1) ? r - a : (o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(e.TaskId); i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(t.TaskId), (o ? o.SortOrder : 0) - (i ? i.SortOrder : 0)))
        }), i
    }
    GetWaitRewardTaskIds(e)
    {

        var t = [];
        for (const r of this.GetTaskListByTree(e)) 0 < r.RewardInfo.WaitRewardCount && t.push(r.TaskId);
        return t
    }
    GetCostPointByTree(e)
    {

        let t = 0;
        for (const o of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e))
        {

            var r = this.GetTechNodeById(o.Id);
            if (r)
                for (let e = 0; e < o.TechLv.length; e++)
                {

                    var i = o.TechLv[e];
                    i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(i);
                    i && r.NodeLevel >= e + 1 && (t += i.Consume)
                }
        }
        return t
    }
    GetFreePointByTree(e)
    {

        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
        return e ? ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.TpItemId) : 0
    }
    GetTotalPointByTree(e)
    {

        let t = 0;
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
        return t = e ? e.TaskLimitPointNum : t
    }
    IsOverLimitPointNum(e)
    {

        var t = this.GetCostPointByTree(e);
        r = this.GetFreePointByTree(e);
        return this.GetTotalPointByTree(e) <= t + r
    }
    RedDotCanGetAnyTaskReward()
    {

        for (const e of this.GetActivatedTreeTypeList())
            if (this.RedDotCanGetTaskReward(e)) return !0;
        return !1
    }
    RedDotCanGetTaskReward(e)
    {

        if (!this.IsOverLimitPointNum(e))
            for (const t of this.UWm.values())
                if ((void 0 === e || t.TreeType === e) && 0 < t.RewardInfo.WaitRewardCount) return !0;
        return !1
    }
    StartSwitchTechTreeLockTimer(e)
    {

        this.RemoveSwitchTechTreeLockTimer();
        this.FAg = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.RemoveSwitchTechTreeLockTimer()
        }, 1e3 * e)
    }
    RemoveSwitchTechTreeLockTimer()
    {

        this.FAg && (TimerSystem_1.GameplayTimerSystem.Remove(this.FAg); this.FAg = void 0)
    }
    IsSwitchTechTreeTimeLocked()
    {

        return void 0 !== this.FAg
    }
    IsSwitchTechTreePlayerLocked()
    {

        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(220);
        return e.HasTag(-1371021686) || e.HasTag(1996802261) ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionInFight_Text"), !0) : !!(e.HasTag(40422668) || e.HasTag(-1330336472) || e.HasTag(1566606455)) && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Text_ForbiddenActionMidair_Text"), !0)
    }
}
exports.MotorcycleDevelopModel = MotorcycleDevelopModel;
//# sourceMappingURL=MotorcycleDevelopModel.js.map
