"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDevelopModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    FormationAttributeController_1 = require("../../Abilities/FormationAttributeController"),
    MotorcycleDevelopDefine_1 = require("./MotorcycleDevelopDefine");
class MotorcycleDevelopModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.qbi = -1, this.Qxf = -1, this.ZUf = 0, this.exf = 0, this.txf = !1, this.zVl = 1, this.ZHm = 0, this.vcf = 0, this.Kxf = void 0, this.OQo = "MotorLevel", this.xjm = 0, this.Hcf = 0, this.ycf = [], this.TechNodeMap = new Map, this.DamgeIdToSkillLevel = new Map, this.Scf = new Map, this.Bjm = new Map
    }
    UpdateMotorInfo(e) {
        this.zVl = e.Q1f, this.ZHm = e.K1f, this.vcf = e.j1f, this.ZUf = e.iBf, this.exf = e.rBf, this.xjm = e.H1f, this.txf = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit) ?? !1, -1 === this.qbi && (this.qbi = this.zVl), -1 === this.Qxf && (this.Qxf = this.ZHm), this.UpdateTechTree(e.X1f), this.UpdateAllTreeTask(e.$1f), this.UpdateMotorLevelEffect()
    }
    GetMotorTabList() {
        var t = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("MotorcycleRootView"),
            r = t.length,
            o = [];
        for (let e = 0; e < r; e++) {
            var i = t[e];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(i.FunctionId) && o.push(i)
        }
        return o
    }
    GetLastLevel() {
        return this.qbi
    }
    GetLastExp() {
        return this.Qxf
    }
    GetCurLevel() {
        return this.zVl
    }
    GetCurExp() {
        return this.ZHm
    }
    GetCurRewardedMaxLv() {
        return this.vcf
    }
    GetAttrValueByType(e, t) {
        let r = 0;
        var o = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel,
            i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(t);
        if (i) {
            var a = i.WorldLv2Attack.get(o),
                s = i.WorldLv2MotorShield.get(o);
            switch (e) {
                case 3:
                    r = a || 0;
                    break;
                case 1:
                    r = i.Speed;
                    break;
                case 5:
                    r = i.NitrogenSpeedValue;
                    break;
                case 2:
                    r = i.NitrogenValue;
                    break;
                case 7:
                    r = i.NitrogenRecoverRate;
                    break;
                case 8:
                    r = i.NitrogenRecoverCoolDown;
                    break;
                case 6:
                    r = i.NitrogenConsumeRate;
                    break;
                case 9:
                    r = i.MotorInitialShieldRate;
                    break;
                case 4:
                    r = s || 0;
                    break;
                case 10:
                    r = i.MotorShieldRecoverRate;
                    break;
                case 11:
                    r = i.MotorShieldCoolDown
            }
        }
        return r
    }
    GetNextLevelExp() {
        var e = ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList(),
            e = Math.min(this.zVl + 1, e.length);
        let t = 0;
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(e);
        return t = e ? e.Exp : t
    }
    GetPreviewRewardByLevel(e) {
        let t = [];
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(e);
        return (t = e ? this.GetPreviewReward(e.RewardId) : t).sort((e, t) => {
            var e = e[0].ItemId,
                t = t[0].ItemId,
                r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e),
                o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t),
                r = r ? r.QualityId : 0,
                o = o ? o.QualityId : 0;
            return r !== o ? o - r : e - t
        }), t
    }
    GetAllPreviewReward() {
        const r = [];
        var e = ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList(),
            t = new Map;
        for (const s of e) {
            var o = s.RewardId;
            if (0 !== o) {
                o = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(o)?.DropPreview;
                if (o)
                    for (var [i, a] of o) {
                        let e = t.get(i);
                        e ? e[1] = e[1] + a : (e = [{
                            IncId: 0,
                            ItemId: i
                        }, a], t.set(i, e))
                    }
            }
        }
        return t.forEach((e, t) => {
            r.push(e)
        }), r.sort((e, t) => {
            var e = e[0].ItemId,
                t = t[0].ItemId,
                r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e),
                o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t),
                r = r ? r.QualityId : 0,
                o = o ? o.QualityId : 0;
            return r !== o ? o - r : e - t
        }), r
    }
    GetPreviewReward(e) {
        var t = [];
        if (0 !== e) {
            e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e)?.DropPreview;
            if (e)
                for (var [r, o] of e) {
                    r = [{
                        IncId: 0,
                        ItemId: r
                    }, o];
                    t.push(r)
                }
        }
        return t
    }
    IsDailyExpToLimit() {
        return 0 < this.exf && this.ZUf >= this.exf
    }
    UpdateMotorExpAndLevel(e) {
        this.ZHm = e.ILs, this.zVl = e.TLs, this.ZUf = e.iBf, this.exf = e.rBf, this.UpdateMotorLevelEffect()
    }
    UpdateMotorRewardedMaxLevel(e) {
        this.vcf = e.j1f
    }
    CheckMotorExpChange() {
        this.qbi < this.zVl && (this.SetLevelUp(this.qbi, this.zVl, this.ZHm, this.Qxf), this.qbi = this.zVl), this.Qxf = this.ZHm, 0 === this.ZUf && (this.txf = !1, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit, !1)), this.IsDailyExpToLimit() && !this.txf && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorBike_ExpLimit_Tips"), this.txf = !0, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopIsFirstDailyExpLimit, !0))
    }
    SetExpChange(e, t, r, o, i) {
        this.ovi({
            AddExp: !0,
            PreLevel: e,
            PreExp: r,
            CurLevel: e,
            CurExp: t
        })
    }
    SetLevelUp(e, t, r, o) {
        this.ovi({
            AddExp: !0,
            PreLevel: e,
            PreExp: o,
            CurLevel: t,
            CurExp: r
        })
    }
    ONn(e) {
        this.Kxf && (e.AddExp && (this.Kxf.AddExp = e.AddExp), e.PreLevel < this.Kxf.PreLevel ? (this.Kxf.PreLevel = e.PreLevel, this.Kxf.PreExp = e.PreExp) : e.PreLevel === this.Kxf.PreLevel && e.PreExp <= this.Kxf.PreExp && (this.Kxf.PreExp = e.PreExp), e.CurLevel > this.Kxf.CurLevel ? (this.Kxf.CurLevel = e.CurLevel, this.Kxf.CurExp = e.CurExp) : e.CurLevel === this.Kxf.CurLevel && e.CurExp >= this.Kxf.CurExp && (this.Kxf.CurExp = e.CurExp))
    }
    ovi(e) {
        UiManager_1.UiManager.IsViewOpen("MotorcycleLevelUpView") && this.Kxf ? this.ONn(e) : (this.Kxf = e, UiManager_1.UiManager.GetViewByName("MotorcycleLevelUpView") || UiManager_1.UiManager.OpenView("MotorcycleLevelUpView", this.Kxf))
    }
    GetCacheData() {
        return this.Kxf
    }
    ClearCacheData() {
        this.Kxf = void 0
    }
    UpdateMotorLevelEffect() {
        var e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(this.zVl);
        e ? FormationAttributeController_1.FormationAttributeController.AddSpeedModifier(this.OQo, 14, 0, e.NitrogenRecoverRate, 0) : Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 85, "无效的等级", ["Level", this.zVl])
    }
    RedDotHasLevelUpReward() {
        return this.vcf < this.zVl
    }
    kjm() {
        if (!(0 < this.TechNodeMap.size))
            for (const t of ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorTreeIds())
                for (const r of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(t)) {
                    var e = new MotorcycleDevelopDefine_1.MotorTechTreeNode(r.Id, r.TreeType, r.PreNode);
                    this.TechNodeMap.set(r.Id, e)
                }
    }
    UpdateCurTreeType(e) {
        this.xjm = e
    }
    UpdateSelectedTreeType(e) {
        this.Hcf = e
    }
    UpdateDamgeIdToSkillLevel(e, t, r) {
        if (t !== r) {
            if (0 < t) {
                t = this.GetnodeEffectConfig(e, t);
                if (t)
                    for (const i of t.DamageIdList) this.DamgeIdToSkillLevel.delete(i)
            }
            if (0 < r) {
                var o = this.GetnodeEffectConfig(e, r);
                if (o)
                    for (const a of o.DamageIdList) this.DamgeIdToSkillLevel.has(a) ? Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 85, "重复的结算ID", ["ID", a]) : this.DamgeIdToSkillLevel.set(a, o.SkillLevel)
            }
        }
    }
    UpdateTechNodeList(e) {
        for (const r of e) {
            var t = this.TechNodeMap.get(r.s5n);
            t && (this.UpdateDamgeIdToSkillLevel(r.s5n, t.NodeLevel, r.F6n), t.NodeLevel = r.F6n, t.CurrentValue = r.lMs, t.TargetValue = r.j6n, r.CMs) && (t.Status = 1 <= r.F6n ? 1 : 0)
        }
    }
    UpdateOneTechTree(e) {
        e = e.W1f;
        this.kjm();
        for (const r of e) {
            var t = this.TechNodeMap.get(r.s5n);
            t && (this.UpdateDamgeIdToSkillLevel(r.s5n, t.NodeLevel, r.F6n), t.NodeLevel = r.F6n, t.CurrentValue = r.lMs, t.TargetValue = r.j6n, r.CMs) && (t.Status = 1 <= r.F6n ? 1 : 0)
        }
    }
    UpdateTechTree(e) {
        for (const t of e) this.UnlockTechTree(t.V1f), this.UpdateOneTechTree(t)
    }
    UpdateTechTreeNewUnlocked(e, t) {
        let r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopNewUnlockTree);
        !1 !== (r = r || new Map).get(e) && r.set(e, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopNewUnlockTree, r)
    }
    UnlockTechNode(e) {
        for (const t of e) this.RefreshTechTreeNode(t, 0)
    }
    UnlockTechTree(e) {
        this.ycf.includes(e) || (this.ycf.push(e), this.UpdateTechTreeNewUnlocked(e, !0)), this.ycf.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e), t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(t);
            return (e ? e.Order : 0) - (t ? t.Order : 0)
        })
    }
    GetCommonTechNodeIdList(e) {
        var t = [];
        const r = [];
        for (const o of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) 0 === o.Type && t.push(o);
        return t.sort((e, t) => e.GeneralNodeSortOrder - t.GeneralNodeSortOrder), t.forEach(e => {
            r.push(e.Id)
        }), r
    }
    FindTechNodeIdByCoord(e, t) {
        let r = -1;
        for (const i of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(t)) {
            var o = i.ExclusiveNodeSortOrder;
            if (e[0] === o[0] && e[1] === o[1]) {
                r = i.Id;
                break
            }
        }
        return r
    }
    GetSkillLevelByDamageId(e) {
        return this.DamgeIdToSkillLevel.get(e)
    }
    GetCurTreeType() {
        return this.xjm
    }
    GetSelectedTreeType() {
        return this.Hcf
    }
    GetActivatedTreeTypeList() {
        return this.ycf
    }
    GetTechNodeById(e) {
        return this.TechNodeMap.get(e)
    }
    GetExclusiveNodeParamList(e) {
        var t, r = [],
            o = [];
        for (const d of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) 1 === d.Type && (t = d.ExclusiveNodeSortOrder, o.push(t));
        var i, a, s = new Map;
        for (const M of o) {
            var n, h = M[0],
                f = M[1];
            0 < h && ((n = s.get(h) ?? []).includes(f) || n.push(f), n.sort((e, t) => e - t), s.set(h, n))
        }
        for ([i, a] of s) {
            var l = [],
                c = [];
            for (const _ of a) 0 < _ ? l.push(this.FindTechNodeIdByCoord([i, _], e)) : _ < 0 && c.push(this.FindTechNodeIdByCoord([i, _], e));
            var g = this.FindTechNodeIdByCoord([i, 0], e);
            r.push({
                TopIds: l,
                BottomIds: c,
                MiddleId: g
            })
        }
        return r
    }
    RefreshTechTreeNode(e, t) {
        e = this.GetTechNodeById(e);
        e && (e.Status = t)
    }
    IsLinkTimeNodeActivated() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("MotorTechLinkTimeNodeId") ?? 0,
            e = this.GetTechNodeById(e);
        return void 0 !== e && 1 === e.Status
    }
    IsPreNodeActivated(e) {
        let t = !1;
        e.PreNodeIds && 0 !== e.PreNodeIds.length || (t = !0);
        for (const o of e.PreNodeIds) {
            if (0 === o) {
                t = !0;
                break
            }
            var r = this.GetTechNodeById(o);
            if (r && 1 === r.Status) {
                t = !0;
                break
            }
        }
        return t
    }
    GetnodeEffectConfig(e, t) {
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e);
        if (e && !(t <= 0)) {
            e = e.TechLv[t - 1], t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(e);
            if (t) return ConfigManager_1.ConfigManager.MotorConfig.GetMotorEffectConfig(t.Effect)
        }
    }
    CanUpgradeNode(e) {
        var t, r, o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e.TreeType);
        return !!o && !(!(t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.NodeId)) || (e = e.NodeLevel === t.TechLv.length ? e.NodeLevel : e.NodeLevel + 1, t = t.TechLv[e - 1], !(r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(t))) || !r.Consume) && 0 <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o.TpItemId) - r.Consume
    }
    RedDotHasAnyNewTechTree() {
        for (const e of this.ycf)
            if (this.RedDotHasNewTechTree(e)) return !0;
        return !1
    }
    RedDotHasNewTechTree(e) {
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDevelopNewUnlockTree);
        return !!t && (t.get(e) ?? !1)
    }
    RedDotHasUpgradableTechNode(e) {
        for (const o of this.TechNodeMap.values()) {
            var t = void 0 === e || o.TreeType === e,
                r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(o.NodeId),
                r = o.NodeLevel >= r.TechLv.length;
            if (t && !r && this.CanUpgradeNode(o)) return !0
        }
        return !1
    }
    UpdateOneTask(e) {
        let t = this.Bjm.get(e.s5n);
        t || (r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(e.s5n), (t = new MotorcycleDevelopDefine_1.MotorTechTaskNode).TaskId = r.Id, t.TreeType = r.TreeType, this.Bjm.set(e.s5n, t)), t.StartTime = MathUtils_1.MathUtils.LongToNumber(e.Mps), t.EndTime = MathUtils_1.MathUtils.LongToNumber(e.dps), t.ProcessInfo.Current = e.$m1.lMs, t.ProcessInfo.Target = e.$m1.j6n, t.RewardInfo.WaitRewardCount = e.DS_.jm1, t.RewardInfo.RewardedCount = e.DS_.mLs, t.RewardInfo.MaxRewardCount = e.DS_.Hm1;
        var r = e.h5n;
        switch (r) {
            case Protocol_1.Aki.Protocol.z1f.Proto_Unknown:
                t.Type = 0;
                break;
            case Protocol_1.Aki.Protocol.z1f.Proto_Single:
                t.Type = 1;
                break;
            case Protocol_1.Aki.Protocol.z1f.Proto_Cycle:
                t.Type = 3;
                break;
            case Protocol_1.Aki.Protocol.z1f.Proto_Limited:
                t.Type = 2
        }
    }
    UpdateOneTreeTask(e) {
        for (const t of e) this.UpdateOneTask(t)
    }
    UpdateAllTreeTask(e) {
        for (const t of e) this.Scf.set(t.V1f, t.Y1f), this.UpdateOneTreeTask(t.cMs)
    }
    GetTaskNodeInfo(e) {
        return this.Bjm.get(e)
    }
    GetTaskListByTree(r) {
        const o = [],
            i = TimeUtil_1.TimeUtil.GetServerTime();
        return this.Bjm.forEach((e, t) => {
            e.TreeType === r && (2 === e.Type ? e.StartTime < i && e.EndTime > i && o.push(e) : (3 !== e.Type || 0 !== e.RewardInfo.MaxRewardCount && -1 !== e.RewardInfo.MaxRewardCount) && o.push(e))
        }), o.sort((e, t) => {
            var r, o, i = e.RewardInfo.WaitRewardCount,
                a = t.RewardInfo.WaitRewardCount;
            return i !== a ? a - i : (a = e.RewardInfo.MaxRewardCount, i = t.RewardInfo.MaxRewardCount, r = e.RewardInfo.RewardedCount, o = t.RewardInfo.RewardedCount, (a = 0 < a && a <= r ? 0 : 1) != (r = 0 < i && i <= o ? 0 : 1) ? r - a : (i = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(e.TaskId), o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTaskConfig(t.TaskId), (i ? i.SortOrder : 0) - (o ? o.SortOrder : 0)))
        }), o
    }
    GetWaitRewardTaskIds(e) {
        var t = [];
        for (const r of this.GetTaskListByTree(e)) 0 < r.RewardInfo.WaitRewardCount && t.push(r.TaskId);
        return t
    }
    GetCostPointByTree(e) {
        let t = 0;
        for (const i of ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfigList(e)) {
            var r = this.GetTechNodeById(i.Id);
            if (r)
                for (let e = 0; e < i.TechLv.length; e++) {
                    var o = i.TechLv[e],
                        o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(o);
                    o && r.NodeLevel >= e + 1 && (t += o.Consume)
                }
        }
        return t
    }
    GetFreePointByTree(e) {
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
        return e ? ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.TpItemId) : 0
    }
    GetTotalPointByTree(e) {
        let t = 0;
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(e);
        return t = e ? e.TaskLimitPointNum : t
    }
    IsOverLimitPointNum(e) {
        var t = this.GetCostPointByTree(e),
            r = this.GetFreePointByTree(e);
        return this.GetTotalPointByTree(e) <= t + r
    }
    RedDotCanGetTaskReward(e) {
        for (const t of this.GetActivatedTreeTypeList())
            if (this.IsOverLimitPointNum(t)) return !1;
        for (const r of this.Bjm.values())
            if ((void 0 === e || r.TreeType === e) && 0 < r.RewardInfo.WaitRewardCount) return !0;
        return !1
    }
}
exports.MotorcycleDevelopModel = MotorcycleDevelopModel;
//# sourceMappingURL=MotorcycleDevelopModel.js.map