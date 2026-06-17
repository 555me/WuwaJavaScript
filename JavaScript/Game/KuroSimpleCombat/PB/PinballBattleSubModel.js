"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattleSubModel = exports.EntitySpawnTracker = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
KscSubControllerBase_1 = require("../KscSubControllerBase");
KscSubModelBase_1 = require("../KscSubModelBase");
PinballBattleHeadStateManager_1 = require("./PinballBattleHeadStateManager");
class EntitySpawnTracker
{

    constructor()
    {

        this.fQp = new Set;
        this.SpawnedEntities = [];
        this.CQp = !1;
        this.OnAllSpawned = void 0
    }
    Add(t)
    {

        this.CQp || this.fQp.add(t)
    }
    Complete(t, i)
    {

        i && this.SpawnedEntities.push(i);
        this.fQp.delete(t);
        this.pQp()
    }
    MarkServerDone()
    {

        this.CQp = !0;
        this.pQp()
    }
    pQp()
    {

        this.CQp && 0 === this.fQp.size && (this.OnAllSpawned?.(); this.Reset())
    }
    Reset()
    {

        this.CQp = !1;
        this.fQp.clear();
        this.SpawnedEntities.length = 0
    }
}
exports.EntitySpawnTracker = EntitySpawnTracker;
class PinballBattleSubModel extends KscSubModelBase_1.KscSubModelBase
{

    constructor()
    {

        super(...arguments);
        this.WorldConfigCache = void 0;
        this.BulletDataTable = void 0;
        this.ShapeWorldDa = void 0;
        this.ShapeWorldBoundsDa = void 0;
        this.ShapeMaterialDt = void 0;
        this.PinballBattleHeadStateManager = new PinballBattleHeadStateManager_1.PinballBattleHeadStateManager;
        this.PinballPropertyConfigs = new Map;
        this.LoadedBuffDaMap = new Map;
        this.RoleBornBuffsMap = new Map;
        this.PinballMonsterAttrConfigs = new Map;
        this.Wvp = new Map;
        this.JOp = void 0;
        this.ComboEfficiency = 0;
        this.HNu = new Map;
        this.JgC = new Map;
        this.GameState = 0;
        this.LevelId = 0;
        this.CurWave = 1;
        this.UsedReviveTime = 0;
        this.MaxReviveTime = 0;
        this.FormationData = void 0;
        this.Score = 0;
        this.Combo = 0;
        this.LevelScoreTargetList = [];
        this.MaxScore = 0;
        this.StarInfo = [0, 0, 0];
        this.MonsterAttrRate = new Map;
        this.$cp = 1;
        this.TeamBuffList = void 0;
        this.PreloadFormationData = void 0;
        this.RoleTotalMap = new Map;
        this.DashTimes = 0;
        this.FullEnergyTimes = 0;
        this.AttackTimes = 0;
        this.BossSkillTimes = 0;
        this.FirstWaveMonsterTracker = new EntitySpawnTracker;
        this.CurWaveMachineTracker = new EntitySpawnTracker
    }
    OnInit()
    {

        let t = void 0;
        var i = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
        return t = (t = i ? ConfigManager_1.ConfigManager.PinballBattleConfig.GetWorldConfigByMapId(i) : t) || ConfigManager_1.ConfigManager.PinballBattleConfig.GetWorldConfig(1);
        this.WorldConfigCache = t;
        this.PinballBattleHeadStateManager?.Init(), !0
    }
    OnClear()
    {

        return this.WorldConfigCache = void 0;
        this.BulletDataTable = void 0;
        this.ShapeWorldDa = void 0;
        this.ShapeWorldBoundsDa = void 0;
        this.ShapeMaterialDt = void 0;
        this.JOp = void 0;
        this.PinballBattleHeadStateManager?.Clear();
        this.PinballPropertyConfigs.clear();
        this.LoadedBuffDaMap.clear();
        this.RoleBornBuffsMap.clear();
        this.PinballMonsterAttrConfigs.clear();
        this.MonsterAttrRate.clear();
        this.Wvp.clear();
        this.GameState = 0;
        this.LevelId = 0;
        this.CurWave = 1;
        this.UsedReviveTime = 0;
        this.MaxReviveTime = 0;
        this.FormationData = void 0;
        this.Score = 0;
        this.Combo = 0;
        this.LevelScoreTargetList.length = 0;
        this.MaxScore = 0;
        this.StarInfo = [0, 0, 0];
        this.PreloadFormationData = void 0;
        this.RoleTotalMap.clear();
        this.DashTimes = 0;
        this.FullEnergyTimes = 0;
        this.AttackTimes = 0;
        this.BossSkillTimes = 0;
        this.FirstWaveMonsterTracker.Reset();
        this.CurWaveMachineTracker.Reset(), !0
    }
    GetSkillDtPath()
    {

        return this.WorldConfigCache?.SkillDtPath ?? ""
    }
    GetEntityDtPath()
    {

        return this.WorldConfigCache?.EntityDtPath ?? ""
    }
    GetBulletDtPath()
    {

        return this.WorldConfigCache?.BulletDtPath ?? ""
    }
    GetWorldDaPath()
    {

        return this.WorldConfigCache?.ShapeWorldDaPath ?? ""
    }
    GetWorldBoundsDaPath()
    {

        return this.WorldConfigCache?.ShapeWorldBoundsDaPath ?? ""
    }
    GetShapeMaterialDtPath()
    {

        return this.WorldConfigCache?.ShapeMaterialDtPath ?? ""
    }
    GetEntity(t)
    {

        return this.HNu.get(t)
    }
    GetAllEntities(i)
    {

        i.length = 0;
        this.HNu.forEach(t =>
        {

            i.push(t)
        })
    }
    TryAddEntity(t)
    {

        var i;
        return t && t.IsValid() ? (i = t.Uid; this.HNu.has(i) ? "实体数据已存在" : void this.HNu.set(i, t)) : "实体数据无效"
    }
    RemoveEntity(t)
    {

        var i = this.HNu.get(t);
        return i && this.HNu.delete(t), i
    }
    SetRoleId2CreatureId(t, i)
    {

        this.JgC.set(t, i)
    }
    GetKscEntityByRoleId(t)
    {

        t = this.JgC.get(t);
        if (void 0 !== t) return this.GetKscEntityHandle(t)
    }
    GetRoleIdByEntityId(t)
    {

        var i, e;
        s = this.GetEntityCreatureId(t);
        for ([i, e] of this.JgC)
            if (e === s) return i
    }
    GetRoleSlotIndex(i)
    {

        if (this.FormationData)
            for (let t = 0; t < this.FormationData.length; t++)
                if (this.FormationData[t].Q6n === i) return t
    }
    SetFormationData(t)
    {

        void 0 === this.FormationData && (this.FormationData = t; this.RoleTotalMap.clear(); this.FormationData.forEach(t =>
        {

            this.RoleTotalMap.set(t.Q6n,
            {

                Damage: 0,
                SkillTimes: 0,
                DropCostHp: 0,
                HitCostHp: 0,
                DieTimes: 0,
                ReviveTimes: 0
            })
        }))
    }
    SetLevelScoreTargetList(t)
    {

        this.LevelScoreTargetList.length = 0;
        this.LevelScoreTargetList.push(...t);
        this.MaxScore = this.LevelScoreTargetList[this.LevelScoreTargetList.length - 1]
    }
    SetScore(t)
    {

        var i;
        0 < this.MaxScore && this.Score >= this.MaxScore || (i = t < (i = 0 < this.MaxScore ? 1 : t) ? i : t) !== this.Score && (0 < this.MaxScore && i > this.MaxScore ? this.Score = this.MaxScore : this.Score = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballScoreChanged, i))
    }
    SetCombo(t)
    {

        t !== this.Combo && (this.Combo = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballComboChanged, t))
    }
    UpdateDamageInfo(i)
    {

        let e = 0;
        for (let t = 0; t < i.Num(); t++)
        {

            var s = i.GetKey(t);
            r = this.GetRoleIdByEntityId(s);
            r && (s = i.Get(s) ?? 0, (r = this.RoleTotalMap.get(r)) && (r.Damage = s), e += s)
        }
        var t = e * this.$cp;
        this.SetScore(t)
    }
    GetPayloadData()
    {

        const e = Protocol_1.Aki.Protocol.WAC.create();
        return e.SMs = this.Score;
        e.FWC = this.DashTimes;
        e.lYC = this.FullEnergyTimes;
        e._YC = this.AttackTimes;
        e.hYC = this.BossSkillTimes;
        this.FormationData?.forEach(t =>
        {

            var i = Protocol_1.Aki.Protocol.JAC.create();
            t = (i.Q6n = t.Q6n; this.RoleTotalMap.get(t.Q6n));
            i.nAs = t.Damage;
            i.NWC = t.SkillTimes;
            i.oYC = t.DropCostHp;
            i.nYC = t.HitCostHp;
            i.sYC = t.DieTimes;
            i.aYC = t.ReviveTimes, e.qAC.push(i)
        }), e
    }
    CheckBonusFullWin()
    {

        return !(this.MaxScore <= 0) && this.Score >= this.MaxScore
    }
    GetRoleBornAttrs(t, i)
    {

        var e = ConfigManager_1.ConfigManager.PinballBattleConfig;
        if (e.GetRoleConfig(t.Q6n) && (s = e.GetRoleLevelConfig(t.gG_)) && (s = e.GetAttrConfig(s.Prop)) && this._HC(i, s), t.NAC)
        {

            var s = e.GetWeaponConfig(t.zys);
            if (s)
                for (const h of s.PropList)
                {

                    var r = e.GetWeaponAttrConfig(h);
                    r?.KscAttrType && (this.uHC(i, r.KscAttrType, r.ProperVal); 2 === r.KscAttrType) && (this.uHC(i, 3, r.ProperVal); this.uHC(i, 13, r.ProperVal))
                }
        }
    }
    GetRoleBornBuffs(t, i)
    {

        var e = ConfigManager_1.ConfigManager.PinballBattleConfig;
        s = e.GetRoleConfig(t.Q6n);
        if (s)
        {

            var r = new Set;
            for (const a of s.BornBuff) r.add(a);
            if (i)
                for (const o of s.LeaderBuff) r.add(o);
            t.NAC && (i = e.GetWeaponConfig(t.zys)) && (s = e.GetWeaponMainEntryConfig(i.MainEntry)) && s.Buff && r.add(s.Buff);
            for (const n of t.VAC)
            {

                var h = e.GetWeaponSubEntryConfig(n);
                h && h.Buff && r.add(h.Buff)
            }
            return r
        }
    }
    GetTeamAttrs(t, i)
    {

        t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAttrConfig(t);
        t && this._HC(i, t, !0)
    }
    GetCommonAttrs(t, i)
    {

        t.set(2, i.LifeMax), t.set(3, i.Life), t.set(13, i.Life), t.set(7, i.Atk), t.set(10, i.Def), t.set(8, i.Crit), t.set(9, i.CritDamage), t.set(15, i.DamageChange), t.set(44, i.DamageAmplify1), t.set(201, i.DamageChangeAuto), t.set(202, i.DamageChangeStrong), t.set(203, i.DamageChangeSkill), t.set(204, i.DamageChangeSprint), t.set(205, i.DamageChangeSummon), t.set(16, i.DamageReduce), t.set(230, i.DamageReduceAuto), t.set(231, i.DamageReduceStrong), t.set(232, i.DamageReduceSkill), t.set(233, i.DamageReduceSprint), t.set(234, i.DamageReduceSummon), t.set(35, i.HealEfficiency), t.set(51, i.ProtectEfficiency), t.set(50, i.ProtectMax)
    }
    _HC(t, i; e = !1)
    {

        this.GetCommonAttrs(t, i), e ? (t.set(76, i.SprintEnergyMax), t.set(75, i.SprintEnergy), t.set(77, i.SprintEnergyRecoverSpeed), t.set(79, i.SprintEnergyEfficiency), t.set(81, i.FeverEnergyMax), t.set(80, i.FeverEnergy), t.set(82, i.FeverEnergyRecoverSpeed), t.set(84, i.FeverEnergyEfficiency)) : (t.set(71, i.EnergyMax), t.set(70, i.Energy), t.set(72, i.EnergyRecoverSpeed), t.set(74, i.EnergyEfficiency))
    }
    uHC(t, i, e)
    {

        var s;
        i && (s = t.get(i) ?? 0, t.set(i, s + e))
    }
    GetDefaultAttrs(i)
    {

        if (this.JOp) return this.JOp;
        var e = new Map;
        for (let t = 0; t < i.Num(); t++)
        {

            var s = i.GetKey(t);
            r = i.Get(s);
            void 0 !== r && e.set(s, r)
        }
        return this.JOp = e
    }
    InitMonsterAttrConfigs()
    {

        var t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllMonsterAttrConfigs();
        if (t)
            for (const e of t)
            {

                var i = new Map;
                i.set(2, e.LifeMax), i.set(3, e.Life), i.set(13, e.Life), i.set(7, e.Atk), i.set(10, e.Def), i.set(8, e.Crit), i.set(9, e.CritDamage), i.set(44, e.DamageAmplify1), i.set(16, e.DamageReduce), i.set(230, e.DamageReduceAuto), i.set(231, e.DamageReduceStrong), i.set(232, e.DamageReduceSkill), i.set(233, e.DamageReduceSprint), i.set(234, e.DamageReduceSummon), i.set(50, e.ProtectMax);
                this.PinballMonsterAttrConfigs.set(e.Id, i)
            }
    }
    SetLevelConfig(t)
    {

        t = t ? t.ScoreRatio : 0;
        this.$cp = 1 + t * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND
    }
    GetMaxWave()
    {

        return ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWaveConfigListByLevel(this.LevelId)?.length ?? 0
    }
    IsRoleLeader(t)
    {

        return !!(this.FormationData && 0 < this.FormationData?.length) && this.FormationData[0].Q6n === t
    }
    SetRoleBaseAttrsRecord(t, i)
    {

        let e = this.Wvp.get(t.Q6n);
        e || (e = new Map; this.Wvp.set(t.Q6n, e)), e.set(2, i.get(2) ?? 0), e.set(7, i.get(7) ?? 0)
    }
    GetRoleContribution(t, i)
    {

        var e = this.WorldConfigCache;
        if (!e) return 0;
        let s = i;
        var i = this.Wvp.get(t.Q6n)?.get(7) ?? 0;
        r = this.Wvp.get(t.Q6n)?.get(2) ?? 0;
        return s *= i * r / e.DamageResultAttrRatio, 1 < e.DamageResultTeamRatios.length && (s *= this.IsRoleLeader(t.Q6n) ? e.DamageResultTeamRatios[0] : e.DamageResultTeamRatios[1]), 2 < e.DamageResultClassRatios.length && (i = ConfigManager_1.ConfigManager.PinballBattleConfig.GetRoleConfig(t.Q6n)) && 0 < i.PinballClass.length && (1 === (r = i.PinballClass[0]) ? s *= e.DamageResultClassRatios[0] : 2 === r ? s *= e.DamageResultClassRatios[1] : 3 === r && (s *= e.DamageResultClassRatios[2])), s *= 1 + t.NWC * e.DamageResultSkillRatio
    }
}
exports.PinballBattleSubModel = PinballBattleSubModel;
//# sourceMappingURL=PinballBattleSubModel.js.map
