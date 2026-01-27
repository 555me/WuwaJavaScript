"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowSubController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    MotorFightAttrAll_1 = require("../../../Core/Define/ConfigQuery/MotorFightAttrAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    InputController_1 = require("../../Input/InputController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DigitalHpHeadState_1 = require("../../Module/GameMainView/MotorArrow/HeadState/DigitalHpHeadState"),
    MotorcycleBuffGateHeadState_1 = require("../../Module/GameMainView/MotorArrow/HeadState/MotorcycleBuffGateHeadState"),
    MotorcycleDropBuffGateHeadState_1 = require("../../Module/GameMainView/MotorArrow/HeadState/MotorcycleDropBuffGateHeadState"),
    UiManager_1 = require("../../Ui/UiManager"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    MAInputHandler_1 = require("./MAInput/MAInputHandler"),
    MotorcycleArrowEffectManager_1 = require("./MotorcycleArrowEffectManager"),
    MotorcycleArrowSubModel_1 = require("./MotorcycleArrowSubModel"),
    MOTOR_ENTITY_KEY = 1002,
    MAX_ROT_ANGLE = 18,
    ANGLE_CHANGE_RATE = 50,
    DAMAGE_TEXT_ID = 13,
    CURE_DAMAGE_TEXT_ID = 14,
    MERGE_DAMAGE_DURATION = .1;
class MotorcycleArrowSubController extends KscSubControllerBase_1.KscSubControllerBase {
    constructor() {
        super(...arguments), this.EffectManager = MotorcycleArrowEffectManager_1.MotorcycleArrowEffectManager.Create(this), this.Yhg = e => {
            var t = this.GetModel();
            for (const o of (t.MotorFightRoundInfo = e).AQf) t.ViewModeCollectionSelect.AddItemData(o.DQf);
            t.ViewModeCollectionSelect.SetMaxRefreshCount(e.OPg), t.Score = e.SMs, this.EffectManager.AddMonsterBornEffect(e.Qwg), this.EnterFirstSubLevel()
        }, this.OnSceneSegmentFinish = () => {
            var e = this.GetModel();
            e.InLoopSceneSegment || (e.InLoopSceneSegment = !0, this.SetSceneSegmentId(e.SubLevelConfig.SegmentId, -1))
        }, this.PFf = e => {
            var t;
            KscEnv_1.KscEnv.KscWorld ? (t = this.GetModel()).IsCountDownEnd ? this.H_g(e) : t.PendingMotorFightRefreshNotify = e : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]不在KSC场景中")
        }, this.Z4l = () => {
            this.GetModel().IsCountDownEnd = !0, this.j_g()
        }, this.xHf = e => {
            var t = this.GetModel();
            "Motorcycle" === e.GetComponent(245)?.VehicleType && (e = e.GetComponent(0)?.GetCreatureDataId(), 0 !== t.MotorcycleCreatureDataId ? KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]重复的摩托", ["creatureId", e]) : e ? (t.MotorcycleCreatureDataId = e, this.CreateVehicleKscEntity(), this.TryAutoDriver()) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]摩托没有CreatureDataId"))
        }, this.BHf = () => {
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]玩家编队创建完毕"), this.TryAutoDriver()
        }, this.InputHandler = void 0, this.BlockHandler = void 0, this.zhg = e => {
            var t = this.GetModel();
            t.Score = e.SMs, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowScoreUpdate, t.Score)
        }, this.MotorFightBossDropNotify = e => {
            var t = this.GetModel();
            t.ViewModeCollectionSelect.SetCollectionList(e), t.ViewModeCollectionSelect.OnOpenView(), t.IsGameOver, UiManager_1.UiManager.OpenView("MotorcycleArrowCollectionSelectView", t.ViewModeCollectionSelect)
        }, this.MotorFightAddCollectionNotify = e => {
            var t = this.GetModel();
            for (const o of e.AQf) t.ViewModeCollectionSelect.AddItemData(o.DQf)
        }, this.MotorFightRefreshCollectionTimesChangeNotify = e => {
            this.GetModel().ViewModeCollectionSelect.SetMaxRefreshCount(e.OPg)
        }, this.Jhg = e => {
            this.GetModel().Generate.CreateBuffDropGate(e.vjf, e.pjf, e.TIs, e.GZf)
        }, this.e1g = e => {
            this.IsPlayerInitFinish() ? this.EffectManager.AddPlayerBornEffect(e.tE_) : this.GetModel().PendingPlayerBuff.push(...e.tE_)
        }, this.OnChangedTimeScale = () => {
            0 < Time_1.Time.TimeDilation ? this.GetModel().DelayShowCollectionSelectViewTimer?.Resume() : this.GetModel().DelayShowCollectionSelectViewTimer?.Pause()
        }, this.KDg = t => {
            var o = this.GetModel().Generate,
                r = o.GetCurGenerateGroup() ?? o.GetLastGenerateGroup();
            if (r) {
                var s = t.Num();
                for (let e = 0; e < s; e++) {
                    var n = o.GetSpawnUid(),
                        i = t.Get(e);
                    o.SpawnMonsterByMonsterId(n, i.EntityId, i.EntityTrans, r)
                }
            } else KscLog_1.KscLog.Error("Skill", 20, KscEnv_1.KscEnv.KscWorld, "curGroup为空")
        }, this.nPg = e => {
            this.EffectManager.AddMonsterBornEffect(e.Qwg)
        }, this.J3g = () => {
            var e = this.GetModel(),
                t = (e.Generate.StopGenerate(), e.IsGameOver = !0, e.GetAllEntityIds()),
                o = e.KscPlayerCreatureDataId,
                r = e.MotorcycleCreatureDataId;
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]关卡结束移除实体");
            for (const s of t) s !== o && s !== r && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(s, 0)
        }
    }
    CreateModel() {
        this.SubModel = new MotorcycleArrowSubModel_1.MotorcycleArrowSubModel
    }
    GetModel() {
        return this.SubModel
    }
    IsTargetMap(e) {
        return 44 === e
    }
    InitEntityAndSkillDt() {
        super.InitEntityAndSkillDt(), KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld, this.GetModel().SceneSegmentDtPath(), this.GetModel().SceneSegmentDataDt)
    }
    OnInit() {
        Net_1.Net.Register(25476, this.PFf), Net_1.Net.Register(22638, this.Yhg), Net_1.Net.Register(16785, this.MotorFightBossDropNotify), Net_1.Net.Register(24458, this.zhg), Net_1.Net.Register(26867, this.Jhg), Net_1.Net.Register(20320, this.e1g), Net_1.Net.Register(26070, this.nPg), Net_1.Net.Register(27674, this.MotorFightAddCollectionNotify), Net_1.Net.Register(20144, this.MotorFightRefreshCollectionTimesChangeNotify)
    }
    OnClear() {
        Net_1.Net.UnRegister(25476), Net_1.Net.UnRegister(22638), Net_1.Net.UnRegister(16785), Net_1.Net.UnRegister(24458), Net_1.Net.UnRegister(26867), Net_1.Net.UnRegister(20320), Net_1.Net.UnRegister(26070), Net_1.Net.UnRegister(27674), Net_1.Net.UnRegister(20144)
    }
    OnInitMap() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id,
            o = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetLevelByInstId(e);
        if (o) {
            var r = this.GetModel();
            r.LevelConfig = o, r.MotorArrowDropThreshold = CommonParamById_1.configCommonParamById.GetIntConfig("MotorArrowDropThreshold") ?? 1e3;
            let t = 0;
            for (let e = r.WaveGroupCount[0] = 0; e < o.SubLevels.length; e++) {
                var s = o.SubLevels[e],
                    s = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetSubLevelByInstId(s);
                t += s?.WaveGroupIds.length ?? 0, r.WaveGroupCount[e + 1] = t
            }
            var n = new UE.DamageConfig;
            n.PcFontSizeScale = .6, n.MobileFontSizeScale = .9, n.MaxDamagePerFrame = 1, n.AtkDamageId = DAMAGE_TEXT_ID, n.CureDamageId = CURE_DAMAGE_TEXT_ID, n.EnableCompactNumberFormat = !0, n.MergeDurationByDamageId.Add(DAMAGE_TEXT_ID, MERGE_DAMAGE_DURATION), ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(n, !0), this.AddListenEvent(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IncreaseDisableCount()
        } else KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]关卡配置为空", ["instanceId", e])
    }
    OnWorldDone() {
        super.OnWorldDone(), this.CreateVehicleKscEntity(), this.nLg(), this.GetModel().LevelStartTime = Time_1.Time.WorldTime - (this.GetModel().MotorFightRoundInfo?.Y3g ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND, KscEnv_1.KscEnv.KscWorld?.AssignKSCEntitySpawn((0, puerts_1.toManualReleaseDelegate)(this.KDg)), this.uco()
    }
    OnMapLoaded() {
        super.OnMapLoaded(), this.InitSceneMovement(), this.PGf(), this.EnterFirstSubLevel(), this.TryAddPlayerAndMotorBuff(), (0, puerts_1.releaseManualReleaseDelegate)(this.KDg)
    }
    OnEntityRemoved(e, t) {
        var o = this.GetModel();
        o.IsGameOver || o.Generate.OnEntityRemove(e.CreatureDataId, e.ReasonName, e.Location), e.CreatureDataId === o.KscPlayerCreatureDataId && this.RequestPlayerDead()
    }
    OnWorldReset() {
        ControllerHolder_1.ControllerHolder.BulletController.StopKuroBulletWorld(), this.RemoveListenEvent(), this.RemoveInputHandler(), this.EffectManager.Clear(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.DecreaseDisableCount()
    }
    OnTick(e) {
        this.TickBossFight(), this.GetModel().HeadStateManager.Tick();
        var t = this.GetModel().MotorcycleKscEntityId;
        0 !== t && (this.Model?.KscEntities.get(t))?.SyncEntityLocation()
    }
    PGf() {
        ControllerHolder_1.ControllerHolder.BulletController.StartKuroBulletWorld();
        var e = ResourceSystem_1.ResourceSystem.Load(MotorcycleArrowSubModel_1.MotorcycleArrowSubModel.BulletDtPath, UE.DataTable),
            t = (e?.IsValid() ? this.GetModel().BulletDataTable = e : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "加载子弹DT失败"), ControllerHolder_1.ControllerHolder.BulletController.KuroBulletWorld);
        t && e && t.AddCommonBulletDataTable(e)
    }
    nLg() {
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]InitBulletWorldGround");
        var e = ControllerHolder_1.ControllerHolder.BulletController.KuroBulletWorld,
            t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        t?.Valid ? (t = t.Entity.GetComponent(3).ActorLocation, e?.EnableFlatGroundByAbovePoint(t)) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "Ksc找不到玩家角色,未设置地面坐标")
    }
    uco() {
        KscEnv_1.KscEnv.KscWorld.AttributeIdsWithMax.Add(211, 210);
        var e = KscEnv_1.KscEnv.KscWorld.AttributeEffectiveDamageType;
        e.Add(20, this.uOg([0, 3])), e.Add(17, this.uOg([3]))
    }
    uOg(e) {
        let t = 0;
        for (const o of e) 32 <= o || (t |= 1 << o);
        return t
    }
    OnPlayerEntityCreated() {
        super.OnPlayerEntityCreated();
        var e = this.GetModel();
        0 < e.MotorFightRoundInfo.Cjf && e.KscPlayerEntity?.SetAttr(3, e.MotorFightRoundInfo.Cjf), this.TryAddPlayerAndMotorBuff()
    }
    IsPlayerInitFinish() {
        var e = this.GetModel();
        return 0 !== e.KscPlayerEntityId && 0 !== e.MotorcycleKscEntityId && e.IsMapLoadOrWorldDone()
    }
    TryAddPlayerAndMotorBuff() {
        var e = this.GetModel();
        this.IsPlayerInitFinish() && (this.EffectManager.AddPlayerBornEffect(e.MotorFightRoundInfo.tE_), this.EffectManager.AddPlayerBornEffect(e.PendingPlayerBuff), e.PendingPlayerBuff.length = 0)
    }
    EnterFirstSubLevel() {
        var e = this.GetModel();
        e.IsMapLoadOrWorldDone() && e.MotorFightRoundInfo && (e = e.MotorFightRoundInfo?.Ysg, this.EnterSubLevel(e + 1))
    }
    EnterNextSubLevel() {
        var e = this.GetModel(),
            t = e.SubLevelIndex + 1;
        t >= e.LevelConfig.SubLevels.length || this.EnterSubLevel(t)
    }
    EnterSubLevel(e) {
        var t = this.GetModel();
        const o = t.LevelConfig.SubLevels[e];
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]进入子关卡", ["currentSubLevelId", o], ["levelIndex", e]);
        var r, s = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetSubLevelByInstId(o);
        s ? (t.SubLevelIndex = e, t.CurrentGroupWaveIndex = 0, t.EndDistance = 0, t.IsInBossBattle = !1, t.BossCreatureDataId = 0, t.CurrentSubLevelId = o, t.SubLevelConfig = s, t.Generate.Clear(), t.Generate.EndDistance = s.DistanceToNext, this.EffectManager.OnEnterNextSubLevel(), r = t.PlayerDirect.Multiply(s.BornDistance, MathUtils_1.MathUtils.CommonTempVector), t.PlayerBornPos.Addition(r, t.Generate.BornPos), KscEnv_1.KscEnv.KscWorld.SetWorldAttr(4, t.LevelConfig.BaseWorldSpeed * s.WorldSpeedMultiply * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), (KscEnv_1.KscEnv.KscWorld.SceneMovement.MoveDistance = 0) < s.PreSegmentLength ? (t.InLoopSceneSegment = !1, r = Math.ceil(s.PreSegmentLength / t.LevelConfig.SceneSegmentLength), this.SetSceneSegmentId(s.PreSegmentId, r)) : (t.InLoopSceneSegment = !0, this.SetSceneSegmentId(s.SegmentId, -1)), (r = Protocol_1.Aki.Protocol.aPf.create()).vjf = e, Net_1.Net.Call(24136, r, e => {
            e && e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]请求进入子关卡失败", ["Id", o], ["ErrCode", e.G9n])
        })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]子关卡配置为空", ["currentSubLevelId", o])
    }
    InitSceneMovement() {
        var e, t, o = this.GetModel(),
            r = o.LevelConfig,
            s = KscEnv_1.KscEnv.KscWorld?.SceneMovement;
        s ? (t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r.InstId), o.PlayerBornPos.Set(t.BornPosition[0], t.BornPosition[1], t.BornPosition[2]), (e = o.PlayerBornRot).Set(t.BornRotation[0], t.BornRotation[2], t.BornRotation[1]), e.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy, o.PlayerDirect), e.Quaternion().RotateVector(Vector_1.Vector.RightVectorProxy, o.PlayerRight), t = MathUtils_1.MathUtils.WrapAngle(e.Yaw + 180), o.Generate.SetBornRotation(e.Pitch, t, e.Roll), s.SetSegmentRotation(o.Generate.BornRotation.ToUeRotator()), t = MathUtils_1.MathUtils.CommonTempVector, o.PlayerBornPos.Subtraction(o.PlayerDirect.Multiply(r.SceneSegmentLength, t), t), s.D_SetMovementTarget(t.ToUeVector()), s.SceneSegmentLength = r.SceneSegmentLength, s.MoveDistance = 0, s.OnSceneSegmentFinish?.Bind(this.OnSceneSegmentFinish)) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景移动组件为空")
    }
    SetSceneSegmentId(e, t) {
        const o = this.GetModel().SceneSegmentDataDt.get(e)?.[1];
        o ? (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "开始加载[摩托战斗]场景段", ["assetPath", o], ["generateCount", t]), KscUtil_1.KscUtil.AsyncLoadKscAsset({
            Context: KscEnv_1.KscEnv.KscWorld,
            Id: e,
            Path: o,
            Callback: e => {
                KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产加载成功", ["assetPath", o]), KscEnv_1.KscEnv.KscWorld?.SceneMovement?.SetSceneSegment(e, t)
            },
            FailCallback: e => {
                KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产加载失败", ["assetPath", o])
            },
            KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
        })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产路径为空", ["segmentId", e])
    }
    JOf(e, t, o, r) {
        var s, n = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveById(t);
        n ? (s = MathUtils_1.MathUtils.GetRandomFloatNumber(n.BornDistance[0], n.BornDistance[1]), 2 === r && 1 === ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBossRefreshById(o)?.BossType && (r = 4), e.GenerateList.push({
            BornTrack: n.BornTrack,
            BornDistance: s,
            GenerateType: r,
            RefreshId: o,
            BuffGateBornGroup: n.BuffGateBornGroup
        })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]波次配置不存在", ["waveId", t])
    }
    AFf(e, t) {
        var o = this.GetModel(),
            r = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveGroupById(e.fPf);
        if (r) {
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加波次数据", ["id", e.fPf], ["monster", e.QRs], ["boss", e.gPf], ["BuffGates", e.OZf]);
            var s = o.Generate.GetLastGenerateGroup(),
                n = o.Generate.CreateGenerateGroup();
            for (const i of e.QRs) this.JOf(n, i.AEs, i.TIs, 1);
            for (const _ of e.gPf) this.JOf(n, _.AEs, _.CPf, 2);
            for (const a of e.OZf) this.JOf(n, a.AEs, a.GZf, 3);
            n.GroupStartDistance = s ? s.GroupEndDistance : KscEnv_1.KscEnv.KscWorld.SceneMovement.MoveDistance, n.WaveGroupId = e.fPf, n.WaveGroupIndex = t, n.BossFightTime = r.BossFightTime, n.GroupEndDistance = n.GroupStartDistance + r.GroupLength, n.GenerateList.sort((e, t) => e.BornDistance - t.BornDistance)
        } else KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]波次组配置不存在", ["Id", e.fPf])
    }
    H_g(e) {
        var t = this.GetModel();
        if (e.vjf !== t.SubLevelIndex) KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]子关卡刷新SubLevelIndex不匹配", ["SubLevelIndex", t.SubLevelIndex], ["proto_SubLevelIndex", e.vjf]);
        else {
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加子关卡数据", ["index", e.vjf]);
            for (var [o, r] of e.TGf.entries()) this.AFf(r, o);
            t.EndDistance = t.Generate.GetLastGenerateGroup()?.GetEndDistance() ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowSubLevelNotify, t.SubLevelIndex, !1), t.Generate.StartGenerate()
        }
    }
    j_g() {
        var e = this.GetModel();
        e.PendingMotorFightRefreshNotify && (this.H_g(e.PendingMotorFightRefreshNotify), e.PendingMotorFightRefreshNotify = void 0)
    }
    InitPropertyConfigs() {
        if (this.GetModel())
            for (const e of MotorFightAttrAll_1.configMotorFightAttrAll.GetConfigList()) this.GetModel().MotorPropertyConfigs.set(e.Id, e)
    }
    GetAttrsDefault(e) {
        var e = this.GetModel().MotorPropertyConfigs.get(e),
            t = new Map;
        return e && (t.set(2, e.LifeMax), t.set(3, e.Life), t.set(7, e.Atk), t.set(4, e.Shield), t.set(8, e.Crit), t.set(9, e.CritDamage), t.set(11, e.AtkChange), t.set(12, e.MaxLifeShieldChange), t.set(14, e.CritChange), t.set(15, e.DamageChange), t.set(16, e.DamageReduce), t.set(17, e.DamageLifeSteal), t.set(36, e.HealedChange), t.set(19, e.DamageReduceCollision), t.set(18, e.HealBase), t.set(190, e.MoveSpeed), t.set(20, e.DamageAbsorptionCount), t.set(220, e.AttackSpeed), t.set(221, e.AttackSpeedChange)), t
    }
    GetOverrideAttrs(e, t) {
        var o = {},
            t = this.GetModel().MotorPropertyConfigs.get(t);
        return t && (e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveGroupById(e.WaveGroupId)) && (e = e.AttrRate, o[7] = Math.ceil(t.Atk * e[0] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), o[3] = Math.ceil(t.Life * e[1] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), o[2] = Math.ceil(t.LifeMax * e[1] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), o[20] = Math.ceil(t.DamageAbsorptionCount * e[2] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND)), o
    }
    AddListenEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVehicleActivate, this.xHf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.BHf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowGameOver, this.J3g), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation, this.OnChangedTimeScale)
    }
    RemoveListenEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVehicleActivate, this.xHf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.BHf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowGameOver, this.J3g), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation, this.OnChangedTimeScale)
    }
    CreateVehicleKscEntity() {
        const t = this.GetModel();
        var e;
        3 !== t.KscInitState || 0 === t.MotorcycleCreatureDataId ? KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]等待创建摩托实体", ["KscInitState", t.KscInitState], ["id", t.MotorcycleCreatureDataId]) : (e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.MotorcycleCreatureDataId)?.Entity) ? (KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加Ksc摩托实体", ["motorcycle", t.MotorcycleCreatureDataId]), e = e.GetComponent(1).ActorTransform, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(t.MotorcycleCreatureDataId, MOTOR_ENTITY_KEY, void 0, e, e => {
            t.SetMotorcycleKscEntity(e), this.TryAddPlayerAndMotorBuff()
        })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]没有找到摩托实体", ["id", t.MotorcycleCreatureDataId])
    }
    TryAutoDriver() {
        var e, t, o, r, s, n, i = this.GetModel();
        0 !== i.MotorcycleCreatureDataId && ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady && ((t = (e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(i.MotorcycleCreatureDataId)?.Entity)?.GetComponent(245)) ? (o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity) ? (r = e.GetComponent(246), s = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorFloorToCenter") ?? 0, (n = MathUtils_1.MathUtils.CommonTempVector).DeepCopy(i.PlayerBornPos), n.Z += s, s = new UE.TransformDouble(i.PlayerBornRot.Quaternion().ToUeQuat(), n.ToUeVector(), Vector_1.Vector.OneVectorDouble), KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车"), r?.SetActorTransform(s, "SummonAndRideMotorcycle", !1), t?.TryEnterAtOnce(o, 0), (i = e.GetComponent(248)) && (i.IsSpecialMove = !0, i.DisableUeMovementTick("摩托箭箭箭"), i.SetMotorSubState(1), i.VehicleMovement.MoveMotorcycle(Vector_1.Vector.ZeroVectorProxy.ToUeVectorOld(), Quat_1.Quat.Identity, !1)), (n = CommonParamById_1.configCommonParamById.GetStringConfig("MotorArrowEngineAudioEvent")) && (e?.GetComponent(298))?.SetAudioEventOverride("play_sfx_motor_engine", n), this.AddInputHandler()) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车失败:玩家实体为空") : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车失败:vehiclePerformComp为空"))
    }
    AddInputHandler() {
        return this.InputHandler || (this.InputHandler = new MAInputHandler_1.MotorcycleArrowInputHandler), this.BlockHandler || (this.BlockHandler = new MAInputHandler_1.MotorcycleArrowBlockHandler), InputController_1.InputController.AddInputHandler(this.InputHandler), InputController_1.InputController.AddInputHandler(this.BlockHandler), KscLog_1.KscLog.Info("Input", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加输入处理"), !1
    }
    RemoveInputHandler() {
        this.InputHandler && (InputController_1.InputController.RemoveInputHandler(this.InputHandler), this.InputHandler = void 0), this.BlockHandler && (InputController_1.InputController.RemoveInputHandler(this.BlockHandler), this.BlockHandler = void 0), KscLog_1.KscLog.Info("Input", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]移除输入处理")
    }
    jGg(e, t) {
        var o = this.GetModel(),
            t = 0 < t ? MAX_ROT_ANGLE : t < 0 ? -MAX_ROT_ANGLE : 0,
            e = ANGLE_CHANGE_RATE * e;
        o.MotorRollRot < t ? o.MotorRollRot = Math.min(o.MotorRollRot + e, t) : o.MotorRollRot > t && (o.MotorRollRot = Math.max(o.MotorRollRot - e, t))
    }
    MoveRight(e, t, o) {
        var r, s, n, i, _, a, l = this.GetModel();
        0 !== l.MotorcycleCreatureDataId && (r = (i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(l.MotorcycleCreatureDataId)?.Entity).GetComponent(246)) && l.MotorcycleKscEntity && l.MotorcycleKscEntity.IsValid() && (s = l.MotorcycleKscEntity.GetSkillComp()?.AttrSet_?.Attrs_) && (s = s.Get(190) ?? 0, (i = i.GetComponent(248)) && (_ = (a = i.VehicleMovement)?.WheelDisplayInfosObj, n = KscEnv_1.KscEnv.KscWorld.GetWorldAttr(4) * (1 + KscEnv_1.KscEnv.KscWorld.GetWorldAttr(5) * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), i.SetForceSpeed(Vector_1.Vector.Create(n, t * s, 0)), _ && 2 <= _.DisplayInfos.Num() && (_.DisplayInfos.Get(0).WheelSpeed = n, _.DisplayInfos.Get(1).WheelSpeed = n, _.DisplayInfos.Get(0).WheelAccel = 10, _.DisplayInfos.Get(1).WheelAccel = 10), a?.SetMotorInput(new UE.Vector(0, t, 0), 0, 0, new UE.Vector(0, 0, 0))), n = e * s, this.jGg(o, t), MathUtils_1.MathUtils.CommonTempRotator.Set(0, 0, l.MotorRollRot), r.SetActorRotation(MathUtils_1.MathUtils.CommonTempRotator.ToUeRotator(), "MotorcycleArrow", !1), 0 != n) && (i = l.MotorHorizontalMoveDistance + n, l.MotorHorizontalMoveDistance = MathUtils_1.MathUtils.Clamp(i, -MotorcycleArrowSubModel_1.MOTOR_HORIZONTAL_MOVE_LIMIT, MotorcycleArrowSubModel_1.MOTOR_HORIZONTAL_MOVE_LIMIT), _ = l.MotorHorizontalMoveDistance - i + n, a = r.ActorLocationProxy, e = MathUtils_1.MathUtils.CommonTempVector, a.Addition(l.PlayerRight.Multiply(_, MathUtils_1.MathUtils.CommonTempVector2), e), r.SetActorLocation(e.ToUeVector(), "MotorcycleArrow", !1))
    }
    ExecSkillAction() {
        var e, t = this.GetModel().GetMotorcycleArrowBattleSkillData();
        t.IsEnable() && t.IsVisible() && (t = this.SubModel.KscPlayerEntity) && (!(e = t.GetSkillComp()?.Skills_) || e.Num() <= 0 || (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]技能释放成功"), t.TryActiveSKill(0)))
    }
    RequestPlayerDead() {
        var e = Protocol_1.Aki.Protocol.M6f.create();
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]通知玩家死亡"), Net_1.Net.Call(22875, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]通知玩家死亡失败", ["ErrCode", e.G9n]) : this.J3g())
        })
    }
    static RequestEnterInst(e, t, o) {
        var r, s = Protocol_1.Aki.Protocol.dxf.create(),
            n = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetLevelByLevelId(e);
        n ? (r = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightRoleById(o)) ? (s.NId = t, s.gG_ = e, s.Q6n = o, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.dxf = s, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(n.InstId, [r.TrialRole])) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]副本进入请求异常：角色配置为空", ["roleId", o]) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]副本进入请求异常：关卡配置为空", ["levelId", e])
    }
    OnBossCreate(e, t, o) {
        this.GetModel().BossCreatureDataId = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossCreate, o), KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(6, 0), this.OnBossFightStart(t), (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(216)?.AddTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("系统.活动.箭箭剑.boss战斗"))
    }
    OnBossFightStart(e) {
        var t = this.GetModel();
        t.IsInBossBattle = !0, t.BossFightTime = e, t.BossFightStartTime = Time_1.Time.WorldTime, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossStateChange, t.SubLevelIndex, 2)
    }
    TickBossFight() {
        var e = this.GetModel();
        e.IsInBossBattle && e.BossFightTime <= Time_1.Time.WorldTime - e.BossFightStartTime && (e.IsInBossBattle = !1, e.BossFightTime = 0, KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(6, 2))
    }
    OnBossRemove() {
        var e = this.GetModel();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossRemove), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossStateChange, e.SubLevelIndex, 3), (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(216)?.RemoveTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("系统.活动.箭箭剑.boss战斗"))
    }
    async RequestCollectionSelect(e, t) {
        var o = Protocol_1.Aki.Protocol.wQf.create();
        o.l8n = t.Pos, o.vjf = e.SubLevelIndex, o.pjf = e.WaveGroupIndex, o.CPf = e.BossId;
        var t = this.GetModel().KscPlayerEntity?.GetSkillComp()?.AttrSet_?.Attrs_,
            e = (o.Cjf = t ? t.Get(3) ?? 0 : 0, await Net_1.Net.CallAsync(18543, o));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || (e = (t = this.GetModel().Generate).WaitCollectionSelect, o = t.GenerateUniqueId(o.vjf, o.pjf, o.CPf), e.has(o) ? e.delete(o) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]藏品选择找不到对应的boss", ["recordId", o]), 0 === e.size && t.IsFinish() && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowSave), t.WaitToNextSubLevel || this.EnterNextSubLevel()), 0))
    }
    async RequestCollectionRefresh(e) {
        var t = Protocol_1.Aki.Protocol.Wsg.create(),
            e = (t.vjf = e.SubLevelIndex, t.pjf = e.WaveGroupIndex, t.CPf = e.BossId, await Net_1.Net.CallAsync(20465, t));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || (this.GetModel().ViewModeCollectionSelect.UpdateDrop(e.UQf), 0))
    }
    OnHandleHeadHpInfo(e) {
        var t, o, r = this.GetModel();
        3 === e.HeadUiType ? (t = r.GetEntityCreatureId(e.EntityId), o = (t = r.Generate.BuffGateDescInfoMap.get(t))?.IsDropBuffGate ? MotorcycleDropBuffGateHeadState_1.MotorcycleDropBuffGateHeadState : MotorcycleBuffGateHeadState_1.MotorcycleBuffGateHeadState, r.HeadStateManager.UpdateHeadState(o, e, t)) : 5 === e.HeadUiType ? r.HeadStateManager.UpdateHeadState(DigitalHpHeadState_1.DigitalHpHeadStateHeadState, e) : 4 === e.HeadUiType ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossHpChange, e) : super.OnHandleHeadHpInfo(e)
    }
    GetMonsterExtraBuffs() {
        return this.EffectManager.MonsterBuff
    }
}
exports.MotorcycleArrowSubController = MotorcycleArrowSubController;
//# sourceMappingURL=MotorcycleArrowSubController.js.map