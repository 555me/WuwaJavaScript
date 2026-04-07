"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleSubModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscSubModelBase_1 = require("../KscSubModelBase"),
    PinballBattleHeadStateManager_1 = require("./PinballBattleHeadStateManager");
class PinballBattleSubModel extends KscSubModelBase_1.KscSubModelBase {
    constructor() {
        super(...arguments), this.WorldConfigCache = void 0, this.BulletDataTable = void 0, this.ShapeWorldDa = void 0, this.ShapeWorldBoundsDa = void 0, this.ShapeMaterialDt = void 0, this.PinballBattleHeadStateManager = new PinballBattleHeadStateManager_1.PinballBattleHeadStateManager, this.PinballPropertyConfigs = new Map, this.SummonBuffDaMap = new Map, this.PinballMonsterAttrConfigs = new Map, this.HNu = new Map, this.LdC = new Map, this.GameState = 0, this.LevelId = 0, this.CurWave = 1, this.UsedReviveTime = 0, this.MaxReviveTime = 0, this.FormationData = void 0, this.Score = 0, this.Combo = 0, this.LevelScoreTargetList = [], this.MaxScore = 0, this.StarInfo = [0, 0, 0], this.MonsterAttrRate = new Map, this.Lip = 1, this.TeamBuffList = void 0, this.RoleTotalMap = new Map, this.DashTimes = 0, this.FullEnergyTimes = 0, this.AttackTimes = 0, this.BossSkillTimes = 0
    }
    OnInit() {
        let t = void 0;
        var i = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
        return t = (t = i ? ConfigManager_1.ConfigManager.PinballBattleConfig.GetWorldConfigByMapId(i) : t) || ConfigManager_1.ConfigManager.PinballBattleConfig.GetWorldConfig(1), this.WorldConfigCache = t, this.PinballBattleHeadStateManager?.Init(), !0
    }
    OnClear() {
        return this.WorldConfigCache = void 0, this.BulletDataTable = void 0, this.ShapeWorldDa = void 0, this.ShapeWorldBoundsDa = void 0, this.ShapeMaterialDt = void 0, this.PinballBattleHeadStateManager?.Clear(), this.PinballPropertyConfigs.clear(), this.SummonBuffDaMap.clear(), this.PinballMonsterAttrConfigs.clear(), this.MonsterAttrRate.clear(), this.GameState = 0, this.LevelId = 0, this.CurWave = 1, this.UsedReviveTime = 0, this.MaxReviveTime = 0, this.FormationData = void 0, this.Score = 0, this.Combo = 0, this.LevelScoreTargetList.length = 0, this.MaxScore = 0, this.StarInfo = [0, 0, 0], this.RoleTotalMap.clear(), this.DashTimes = 0, this.FullEnergyTimes = 0, this.AttackTimes = 0, !(this.BossSkillTimes = 0)
    }
    GetSkillDtPath() {
        return this.WorldConfigCache?.SkillDtPath ?? ""
    }
    GetEntityDtPath() {
        return this.WorldConfigCache?.EntityDtPath ?? ""
    }
    GetBulletDtPath() {
        return this.WorldConfigCache?.BulletDtPath ?? ""
    }
    GetWorldDaPath() {
        return this.WorldConfigCache?.ShapeWorldDaPath ?? ""
    }
    GetWorldBoundsDaPath() {
        return this.WorldConfigCache?.ShapeWorldBoundsDaPath ?? ""
    }
    GetShapeMaterialDtPath() {
        return this.WorldConfigCache?.ShapeMaterialDtPath ?? ""
    }
    GetEntity(t) {
        return this.HNu.get(t)
    }
    GetAllEntities(i) {
        i.length = 0, this.HNu.forEach(t => {
            i.push(t)
        })
    }
    TryAddEntity(t) {
        var i;
        return t && t.IsValid() ? (i = t.Uid, this.HNu.has(i) ? "实体数据已存在" : void this.HNu.set(i, t)) : "实体数据无效"
    }
    RemoveEntity(t) {
        var i = this.HNu.get(t);
        return i && this.HNu.delete(t), i
    }
    SetRoleId2CreatureId(t, i) {
        this.LdC.set(t, i)
    }
    GetKscEntityByRoleId(t) {
        t = this.LdC.get(t);
        if (void 0 !== t) return this.GetKscEntityHandle(t)
    }
    GetRoleIdByEntityId(t) {
        var i, e, s = this.GetEntityCreatureId(t);
        for ([i, e] of this.LdC)
            if (e === s) return i
    }
    GetRoleSlotIndex(i) {
        if (this.FormationData)
            for (let t = 0; t < this.FormationData.length; t++)
                if (this.FormationData[t].Q6n === i) return t
    }
    SetFormationData(t) {
        void 0 === this.FormationData && (this.FormationData = t, this.RoleTotalMap.clear(), this.FormationData.forEach(t => {
            this.RoleTotalMap.set(t.Q6n, {
                Damage: 0,
                SkillTimes: 0,
                DropCostHp: 0,
                HitCostHp: 0,
                DieTimes: 0,
                ReviveTimes: 0
            })
        }))
    }
    SetLevelScoreTargetList(t) {
        this.LevelScoreTargetList.length = 0, this.LevelScoreTargetList.push(...t), this.MaxScore = this.LevelScoreTargetList[this.LevelScoreTargetList.length - 1]
    }
    SetScore(t) {
        0 < this.MaxScore && this.Score >= this.MaxScore || t !== this.Score && (0 < this.MaxScore && t > this.MaxScore ? this.Score = this.MaxScore : this.Score = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballScoreChanged, t))
    }
    SetCombo(t) {
        t !== this.Combo && (this.Combo = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballComboChanged, t))
    }
    UpdateDamageInfo(i) {
        let e = 0;
        for (let t = 0; t < i.Num(); t++) {
            var s = i.GetKey(t),
                h = this.GetRoleIdByEntityId(s);
            h && (s = i.Get(s) ?? 0, (h = this.RoleTotalMap.get(h)) && (h.Damage = s), e += s)
        }
        var t = e * this.Lip;
        this.SetScore(t)
    }
    GetPayloadData() {
        const e = Protocol_1.Aki.Protocol.kLC.create();
        return e.SMs = this.Score, e.HVC = this.DashTimes, e.hjC = this.FullEnergyTimes, e.ljC = this.AttackTimes, e.ajC = this.BossSkillTimes, this.FormationData?.forEach(t => {
            var i = Protocol_1.Aki.Protocol.VLC.create(),
                t = (i.Q6n = t.Q6n, this.RoleTotalMap.get(t.Q6n));
            i.nAs = t.Damage, i.jVC = t.SkillTimes, i.rjC = t.DropCostHp, i.ojC = t.HitCostHp, i.njC = t.DieTimes, i.sjC = t.ReviveTimes, e.LLC.push(i)
        }), e
    }
    CheckBonusFullWin() {
        return !(this.MaxScore <= 0) && this.Score >= this.MaxScore
    }
    GetRoleAttrsAndBuffs(t, i, e) {
        var s = ConfigManager_1.ConfigManager.PinballBattleConfig,
            h = s.GetRoleConfig(t.Q6n);
        if (h) {
            var r = s.GetRoleLevelConfig(t.gG_);
            r && (r = s.GetAttrConfig(r.Prop)) && this.L5C(i, r);
            for (const o of h.BornBuff) e.add(o)
        }
        if (t.ALC) {
            r = s.GetWeaponConfig(t.zys);
            if (r)
                for (const n of r.PropList) {
                    var a = s.GetWeaponAttrConfig(n);
                    a?.KscAttrType && (this.b5C(i, a.KscAttrType, a.ProperVal), 2 === a.KscAttrType) && (this.b5C(i, 3, a.ProperVal), this.b5C(i, 13, a.ProperVal))
                }
        }
    }
    GetTeamAttrs(t, i) {
        t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAttrConfig(t);
        t && this.L5C(i, t, !0)
    }
    GetCommonAttrs(t, i) {
        t.set(2, i.LifeMax), t.set(3, i.Life), t.set(13, i.Life), t.set(7, i.Atk), t.set(10, i.Def), t.set(8, i.Crit), t.set(9, i.CritDamage), t.set(15, i.DamageChange), t.set(44, i.DamageAmplify1), t.set(201, i.DamageChangeAuto), t.set(202, i.DamageChangeStrong), t.set(203, i.DamageChangeSkill), t.set(204, i.DamageChangeSprint), t.set(205, i.DamageChangeSummon), t.set(16, i.DamageReduce), t.set(230, i.DamageReduceAuto), t.set(231, i.DamageReduceStrong), t.set(232, i.DamageReduceSkill), t.set(233, i.DamageReduceSprint), t.set(234, i.DamageReduceSummon), t.set(35, i.HealEfficiency), t.set(51, i.ProtectEfficiency), t.set(50, i.ProtectMax)
    }
    L5C(t, i, e = !1) {
        this.GetCommonAttrs(t, i), e ? (t.set(76, i.SprintEnergyMax), t.set(75, i.SprintEnergy), t.set(77, i.SprintEnergyRecoverSpeed), t.set(79, i.SprintEnergyEfficiency), t.set(81, i.FeverEnergyMax), t.set(80, i.FeverEnergy), t.set(82, i.FeverEnergyRecoverSpeed), t.set(84, i.FeverEnergyEfficiency)) : (t.set(71, i.EnergyMax), t.set(70, i.Energy), t.set(72, i.EnergyRecoverSpeed), t.set(74, i.EnergyEfficiency))
    }
    b5C(t, i, e) {
        var s;
        i && (s = t.get(i) ?? 0, t.set(i, e + s))
    }
    InitMonsterAttrConfigs() {
        var t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllMonsterAttrConfigs();
        if (t)
            for (const e of t) {
                var i = new Map;
                i.set(2, e.LifeMax), i.set(3, e.Life), i.set(13, e.Life), i.set(7, e.Atk), i.set(10, e.Def), i.set(8, e.Crit), i.set(9, e.CritDamage), i.set(44, e.DamageAmplify1), i.set(16, e.DamageReduce), i.set(230, e.DamageReduceAuto), i.set(231, e.DamageReduceStrong), i.set(232, e.DamageReduceSkill), i.set(233, e.DamageReduceSprint), i.set(234, e.DamageReduceSummon), i.set(50, e.ProtectMax), this.PinballMonsterAttrConfigs.set(e.Id, i)
            }
    }
    SetLevelConfig(t) {
        t = t ? t.ScoreRatio : 0;
        this.Lip = 1 + t * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND
    }
    GetMaxWave() {
        return ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWaveConfigListByLevel(this.LevelId)?.length ?? 0
    }
}
exports.PinballBattleSubModel = PinballBattleSubModel;
//# sourceMappingURL=PinballBattleSubModel.js.map