"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowSubController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    KSCBuffById_1 = require("../../../Core/Define/ConfigQuery/KSCBuffById"),
    MotorFightAttrAll_1 = require("../../../Core/Define/ConfigQuery/MotorFightAttrAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PreCreateEffect_1 = require("../../Effect/PreCreateEffect"),
    InputController_1 = require("../../Input/InputController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DigitalHpHeadState_1 = require("../../Module/GameMainView/MotorArrow/HeadState/DigitalHpHeadState"),
    MotorcycleBuffGateHeadState_1 = require(
        "../../Module/GameMainView/MotorArrow/HeadState/MotorcycleBuffGateHeadState"),
    MotorcycleDropBuffGateHeadState_1 = require(
        "../../Module/GameMainView/MotorArrow/HeadState/MotorcycleDropBuffGateHeadState"),
    UiManager_1 = require("../../Ui/UiManager"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    ActivityPlayerHpHandle_1 = require("../SR/ActivityPlayerHpHandle"),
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
        super(...arguments), this.EffectManager = MotorcycleArrowEffectManager_1.MotorcycleArrowEffectManager
            .Create(this), this.xem = new ActivityPlayerHpHandle_1.ActivityPlayerHpHandle, this
            .TemptTransformDouble = new UE.TransformDouble, this.zhg = e => {
                var t = this.GetModel();
                for (const o of (t.MotorFightRoundInfo = e)
                        .DQf) t.ViewModeCollectionSelect.AddItemData(o.UQf);
                t.ViewModeCollectionSelect.SetMaxRefreshCount(e.HPg), t.Score = e.SMs, t.SubLevelIndex = e.zsg +
                    1, this.y9g(), this.EffectManager.AddMonsterBornEffect(e.sPg), this.EnterFirstSubLevel()
            }, this.OnSceneSegmentFinish = () => {
                var e = this.GetModel();
                e.InLoopSceneSegment || (e.InLoopSceneSegment = !0, this.SetSceneSegmentId(Info_1.Info
                    .IsMobilePlatform() ? e.SubLevelConfig.MobileSegmentId : e.SubLevelConfig.SegmentId,
                    -1))
            }, this.AFf = e => {
                var t;
                KscEnv_1.KscEnv.KscWorld ? (t = this.GetModel())
                    .IsCountDownEnd ? this.j_g(e) : t.PendingMotorFightRefreshNotify = e : KscLog_1.KscLog
                    .Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]不在KSC场景中")
            }, this.Z4l = () => {
                this.GetModel()
                    .IsCountDownEnd = !0, this.$_g()
            }, this.BHf = e => {
                var t = this.GetModel();
                "Motorcycle" === e.GetComponent(250)
                    ?.VehicleType && (e = e.GetComponent(0)
                        ?.GetCreatureDataId(), 0 !== t.MotorcycleCreatureDataId ? KscLog_1.KscLog.Warn("Common",
                            85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]重复的摩托", ["creatureId", e]) : e ? (t
                            .MotorcycleCreatureDataId = e, this.CreateVehicleKscEntity(), this.TryAutoDriver()
                            ) : KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld,
                            "[摩托战斗]摩托没有CreatureDataId"))
            }, this.kHf = () => {
                KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]玩家编队创建完毕"), this
                    .TryAutoDriver()
            }, this.InputHandler = void 0, this.BlockHandler = void 0, this.Jhg = e => {
                var t = this.GetModel();
                t.Score = e.SMs, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowScoreUpdate,
                    t.Score)
            }, this.MotorFightBossDropNotify = e => {
                var t = this.GetModel();
                t.DelayShowCollectionSelectViewTimer || UiManager_1.UiManager.IsViewOpen(
                        "MotorcycleArrowCollectionSelectView") ? t.ViewModeCollectionSelect.PushPendingData(e) :
                    (t.ViewModeCollectionSelect.SetCollectionList(e), this.hjg())
            }, this.MotorFightAddCollectionNotify = e => {
                var t = this.GetModel();
                for (const o of e.DQf) t.ViewModeCollectionSelect.AddItemData(o.UQf)
            }, this.MotorFightRefreshCollectionTimesChangeNotify = e => {
                this.GetModel()
                    .ViewModeCollectionSelect.SetMaxRefreshCount(e.HPg)
            }, this.Zhg = e => {
                this.GetModel()
                    .Generate.CreateBuffDropGate(e.yjf, e.vjf, e.TIs, e.FZf)
            }, this.t1g = e => {
                this.IsPlayerInitFinish() ? this.EffectManager.AddPlayerBornEffect(e.tE_) : this.GetModel()
                    .PendingPlayerBuff.push(...e.tE_)
            }, this.OnChangedTimeScale = () => {
                0 < Time_1.Time.TimeDilation ? this.GetModel()
                    .DelayShowCollectionSelectViewTimer?.Resume() : this.GetModel()
                    .DelayShowCollectionSelectViewTimer?.Pause()
            }, this.rUg = (t, o) => {
                var r = this.GetModel()
                    .Generate,
                    s = r.GetCurGenerateGroup() ?? r.GetLastGenerateGroup();
                if (s) {
                    var n = o.Num();
                    for (let e = 0; e < n; e++) {
                        var i = r.GetSpawnUid(),
                            a = o.Get(e),
                            _ = UE.KismetMathLibrary.D_ComposeTransforms(a.EntityTrans, t);
                        r.SpawnMonsterByMonsterId(i, a.EntityId, _, s)
                    }
                } else KscLog_1.KscLog.Error("Skill", 20, KscEnv_1.KscEnv.KscWorld, "curGroup为空")
            }, this._Pg = e => {
                this.EffectManager.AddMonsterBornEffect(e.sPg)
            }, this.T8g = (e = !1) => {
                const t = this.GetModel();
                if (!t.IsGameOver) {
                    t.Generate.StopGenerate(), t.IsGameOver = !0;
                    const o = t.KscPlayerCreatureDataId,
                        r = t.MotorcycleCreatureDataId;
                    (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
                    ?.Entity?.GetComponent(221)
                        ?.RemoveTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("系统.活动.箭箭剑.boss战斗")), t
                        .DelayShowCollectionSelectViewTimer?.Valid() && (t.DelayShowCollectionSelectViewTimer
                            .Remove(), t.DelayShowCollectionSelectViewTimer = void 0), UiManager_1.UiManager
                        .IsViewOpen("MotorcycleArrowCollectionSelectView") && UiManager_1.UiManager.CloseView(
                            "MotorcycleArrowCollectionSelectView"), KscLog_1.KscLog.Info("Common", 85, KscEnv_1
                            .KscEnv.KscWorld, "[摩托战斗]关卡结束移除实体");
                    const s = () => {
                        for (const e of t.GetAllEntityIds()) e !== o && e !== r && ControllerHolder_1
                            .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e, 0)
                    };
                    e ? TimerSystem_1.TimerSystem.Next(() => {
                        s()
                    }) : s()
                }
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
        super.InitEntityAndSkillDt(), KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld, this.GetModel()
            .SceneSegmentDtPath(), this.GetModel()
            .SceneSegmentDataDt)
    }
    OnInit() {
        Net_1.Net.Register(20933, this.AFf), Net_1.Net.Register(18862, this.zhg), Net_1.Net.Register(23433, this
                .MotorFightBossDropNotify), Net_1.Net.Register(18801, this.Jhg), Net_1.Net.Register(25927, this
                .Zhg), Net_1.Net.Register(18661, this.t1g), Net_1.Net.Register(22865, this._Pg), Net_1.Net
            .Register(21319, this.MotorFightAddCollectionNotify), Net_1.Net.Register(27956, this
                .MotorFightRefreshCollectionTimesChangeNotify), this.TemptTransformDouble.SetScale3D(Vector_1
                .Vector.OneVectorDouble)
    }
    OnClear() {
        Net_1.Net.UnRegister(20933), Net_1.Net.UnRegister(18862), Net_1.Net.UnRegister(23433), Net_1.Net
            .UnRegister(18801), Net_1.Net.UnRegister(25927), Net_1.Net.UnRegister(18661), Net_1.Net.UnRegister(
                22865), Net_1.Net.UnRegister(21319), Net_1.Net.UnRegister(27956)
    }
    OnInitMap() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id,
            o = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetLevelByInstId(e);
        if (o) {
            var r = this.GetModel();
            r.LevelConfig = o, r.MotorArrowDropThreshold = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "MotorArrowDropThreshold") ?? 1e3, r.MotorArrowAccelerateTime = CommonParamById_1
                .configCommonParamById.GetFloatConfig("MotorArrowAccelerateTime") ?? 0, r
                .MotorArrowDecelerateTime = CommonParamById_1.configCommonParamById.GetFloatConfig(
                    "MotorArrowDecelerateTime") ?? 0;
            let t = 0;
            for (let e = r.WaveGroupCount[0] = 0; e < o.SubLevels.length; e++) {
                var s = o.SubLevels[e],
                    s = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetSubLevelByInstId(s);
                t += s?.WaveGroupIds.length ?? 0, r.WaveGroupCount[e + 1] = t
            }
            var n = new UE.DamageConfig;
            n.PcFontSizeScale = .6, n.MobileFontSizeScale = .9, n.MaxDamagePerFrame = 1, n.AtkDamageId =
                DAMAGE_TEXT_ID, n.CureDamageId = CURE_DAMAGE_TEXT_ID, n.EnableCompactNumberFormat = !0, n
                .MergeDurationByDamageId.Add(DAMAGE_TEXT_ID, MERGE_DAMAGE_DURATION), ControllerHolder_1
                .ControllerHolder.DamageUiController.SetUeDamageConfig(n, !0), this.AddListenEvent(),
                ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IncreaseDisableCount(), ModelManager_1
                .ModelManager.PreloadModel.PreCreateEffect.SetForceLruCapacity(PreCreateEffect_1
                    .FIGHT_EFFECT_LRU_SIZE), ModelManager_1.ModelManager.PreloadModelNew.PreCreateEffect
                .SetForceLruCapacity(PreCreateEffect_1.FIGHT_EFFECT_LRU_SIZE)
        } else KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]关卡配置为空", ["instanceId", e])
    }
    OnWorldDone() {
        super.OnWorldDone(), this.CreateVehicleKscEntity(), this._Lg();
        var e = this.GetModel(),
            t = (e.LevelStartTime = Time_1.Time.WorldTime - (e.MotorFightRoundInfo?.U6g ?? 0) * CommonDefine_1
                .MILLIONSECOND_PER_SECOND, KscEnv_1.KscEnv.KscWorld?.AssignKSCEntitySpawn((0, puerts_1
                    .toManualReleaseDelegate)(this.rUg)), this.uco(), CommonParamById_1.configCommonParamById
                .GetIntConfig("MotorArrowPlayerHurtUICueId") ?? 0),
            o = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorArrowPlayerHurtUICueIdCD") ?? 0,
            t = (this.xem.Init(0, 0, t, o), e.KscPlayerHeadStateData);
        t && this.xem.OnPlayerHpChange(t), e.DelayShowCollectionSelectView = CommonParamById_1
            .configCommonParamById.GetFloatConfig("MotorArrowCollectionSelectDelay") ?? 0, this.PlayMusic(e
                .LevelConfig.NormalMusic)
    }
    OnMapLoaded() {
        super.OnMapLoaded(), this.InitSceneMovement(), this.InitBulletWorld(), this.EnterFirstSubLevel(), this
            .TryAddPlayerAndMotorBuff(), (0, puerts_1.releaseManualReleaseDelegate)(this.rUg), this
            .PreloadBuffDa()
    }
    OnEntityRemoved(e, t) {
        var o = this.GetModel();
        o.IsGameOver || o.Generate.OnEntityRemove(e.CreatureDataId, e.ReasonName, e.Location), e
            .CreatureDataId === o.KscPlayerCreatureDataId && this.RequestPlayerDead()
    }
    OnWorldReset() {
        this.ClearBulletWorld(), this.RemoveListenEvent(), this.RemoveInputHandler(), this.EffectManager
        .Clear(), this.xem.Clear(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .DecreaseDisableCount();
        var e = this.GetModel(),
            t = (this.PlayMusic(e.LevelConfig.StopMusic), ModelManager_1.ModelManager.PreloadModel
                .PreCreateEffect.SetForceLruCapacity(), ModelManager_1.ModelManager.PreloadModelNew
                .PreCreateEffect.SetForceLruCapacity(), KscEnv_1.KscEnv.KscWorld?.SceneMovement?.SceneSegments);
        if (t) {
            for (let e = 0; e < t.Num(); e++) t.Get(e)
                .K2_DestroyActor();
            t.Empty()
        }
    }
    OnTick(e) {
        this.TickBossFight(), this.GetModel()
            .HeadStateManager.Tick();
        var t = this.GetModel()
            .MotorcycleKscEntityId;
        0 !== t && (this.Model?.KscEntities.get(t))
            ?.SyncEntityLocation()
    }
    InitBulletWorld() {
        super.InitBulletWorld();
        var e = ResourceSystem_1.ResourceSystem.Load(MotorcycleArrowSubModel_1.MotorcycleArrowSubModel
                .BulletDtPath, UE.DataTable),
            t = (e?.IsValid() ? this.GetModel()
                .BulletDataTable = e : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
                "加载子弹DT失败"), ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld());
        t && e && t.AddCommonBulletDataTable(e)
    }
    _Lg() {
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]InitBulletWorldGround");
        var e = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld(),
            t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        t?.Valid ? (t = t.Entity.GetComponent(3)
            .ActorLocation, e?.EnableFlatGroundByAbovePoint(t)) : KscLog_1.KscLog.Warn("Common", 85,
            KscEnv_1.KscEnv.KscWorld, "Ksc找不到玩家角色,未设置地面坐标")
    }
    uco() {
        KscEnv_1.KscEnv.KscWorld.AttributeIdsWithMax.Add(211, 210);
        var e = KscEnv_1.KscEnv.KscWorld.AttributeEffectiveDamageType;
        e.Add(20, this.VOg([0, 3])), e.Add(17, this.VOg([3]))
    }
    VOg(e) {
        let t = 0;
        for (const o of e) 32 <= o || (t |= 1 << o);
        return t
    }
    y9g() {
        var e, t = this.GetModel(),
            o = t.BossIconPathList;
        o.length = 0;
        let r = !1;
        for (const s of t.MotorFightRoundInfo.e3g) r ? r = !1 : (e = ConfigManager_1.ConfigManager
            .MotorcycleArrowConfig.GetBossRefreshById(s), e = ConfigManager_1.ConfigManager
            .MotorcycleArrowConfig.GetMonsterConfigById(e.MonsterId), o.push(e.TextureIcon), 0 < e
            .MonsterGroup && (r = !0));
        o.length !== t.LevelConfig.SubLevels.length && KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv
            .KscWorld, "[摩托战斗]bossIconPathList长度与子关卡数不一致", ["bossIconPathList", o], ["SubLevels", t
                .LevelConfig.SubLevels
            ])
    }
    OnPlayerEntityCreated() {
        super.OnPlayerEntityCreated();
        var e = this.GetModel();
        0 < e.MotorFightRoundInfo.pjf && e.KscPlayerEntity?.SetAttr(3, e.MotorFightRoundInfo.pjf), this
            .TryAddPlayerAndMotorBuff()
    }
    IsPlayerInitFinish() {
        var e = this.GetModel();
        return 0 !== e.KscPlayerEntityId && 0 !== e.MotorcycleKscEntityId && e.IsMapLoadOrWorldDone()
    }
    TryAddPlayerAndMotorBuff() {
        var e = this.GetModel();
        this.IsPlayerInitFinish() && (this.EffectManager.AddPlayerBornEffect(e.MotorFightRoundInfo.tE_), this
            .EffectManager.AddPlayerBornEffect(e.PendingPlayerBuff), e.PendingPlayerBuff.length = 0)
    }
    EnterFirstSubLevel() {
        var e = this.GetModel();
        e.IsMapLoadOrWorldDone() && e.MotorFightRoundInfo && (e = e.MotorFightRoundInfo?.zsg, this
            .EnterSubLevel(e + 1))
    }
    EnterNextSubLevel() {
        var e = this.GetModel(),
            t = e.SubLevelIndex + 1;
        t >= e.LevelConfig.SubLevels.length || this.EnterSubLevel(t)
    }
    EnterSubLevel(e) {
        var t = this.GetModel();
        const o = t.LevelConfig.SubLevels[e];
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]进入子关卡", ["currentSubLevelId", o], [
            "levelIndex", e
        ]);
        var r, s = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetSubLevelByInstId(o);
        s ? (t.SubLevelIndex = e, t.CurrentGroupWaveIndex = 0, t.EndDistance = 0, t.IsInBossBattle = !1, t
            .BossCreatureDataId = 0, t.CurrentSubLevelId = o, t.SubLevelConfig = s, t.Generate.Clear(), t
            .Generate.EndDistance = s.DistanceToNext, this.EffectManager.OnEnterNextSubLevel(), r = t
            .PlayerDirect.Multiply(s.BornDistance, MathUtils_1.MathUtils.CommonTempVector), t.PlayerBornPos
            .Addition(r, t.Generate.BornPos), KscEnv_1.KscEnv.KscWorld.SetWorldAttr(4, t.LevelConfig
                .BaseWorldSpeed * s.WorldSpeedMultiply * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), (
                KscEnv_1.KscEnv.KscWorld.SceneMovement.MoveDistance = 0) < s.PreSegmentLength ? (t
                .InLoopSceneSegment = !1, r = Math.ceil(s.PreSegmentLength / t.LevelConfig
                    .SceneSegmentLength), this.SetSceneSegmentId(Info_1.Info.IsMobilePlatform() ? s
                    .MobilePreSegmentId : s.PreSegmentId, r)) : (t.InLoopSceneSegment = !0, this
                .SetSceneSegmentId(Info_1.Info.IsMobilePlatform() ? s.MobileSegmentId : s.SegmentId, -1)), (
                r = Protocol_1.Aki.Protocol.hPf.create())
            .yjf = e, Net_1.Net.Call(18362, r, e => {
                e && e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && KscLog_1.KscLog.Error("Common", 85,
                    KscEnv_1.KscEnv.KscWorld, "[摩托战斗]请求进入子关卡失败", ["Id", o], ["ErrCode", e.G9n])
            })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]子关卡配置为空", [
            "currentSubLevelId", o
        ])
    }
    InitSceneMovement() {
        var e, t, o = this.GetModel(),
            r = o.LevelConfig,
            s = KscEnv_1.KscEnv.KscWorld?.SceneMovement;
        s ? (t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r.InstId), o.PlayerBornPos.Set(t
                    .BornPosition[0], t.BornPosition[1], t.BornPosition[2]), (e = o.PlayerBornRot)
                .Set(t.BornRotation[0], t.BornRotation[2], t.BornRotation[1]), e.Quaternion()
                .RotateVector(Vector_1.Vector.ForwardVectorProxy, o.PlayerDirect), e.Quaternion()
                .RotateVector(Vector_1.Vector.RightVectorProxy, o.PlayerRight), t = MathUtils_1.MathUtils
                .WrapAngle(e.Yaw + 180), o.Generate.SetBornRotation(e.Pitch, t, e.Roll), s.SetSegmentRotation(o
                    .Generate.BornRotation.ToUeRotator()), t = MathUtils_1.MathUtils.CommonTempVector, o
                .PlayerBornPos.Subtraction(o.PlayerDirect.Multiply(r.SceneSegmentLength, t), t), s
                .D_SetMovementTarget(t.ToUeVector()), s.SceneSegmentLength = r.SceneSegmentLength, s
                .MoveDistance = 0, s.OnSceneSegmentFinish?.Bind(this.OnSceneSegmentFinish)) : KscLog_1.KscLog
            .Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景移动组件为空")
    }
    SetSceneSegmentId(e, t) {
        const o = this.GetModel()
            .SceneSegmentDataDt.get(e)
            ?.[1];
        o ? (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "开始加载[摩托战斗]场景段", ["assetPath", o], [
            "generateCount", t
        ]), KscUtil_1.KscUtil.AsyncLoadKscAsset({
            Context: KscEnv_1.KscEnv.KscWorld,
            Id: e,
            Path: o,
            Callback: e => {
                KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产加载成功",
                        ["assetPath", o]), KscEnv_1.KscEnv.KscWorld?.SceneMovement
                    ?.SetSceneSegment(e, t)
            },
            FailCallback: e => {
                KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产加载失败",
                    ["assetPath", o])
            },
            KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
        })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]场景段资产路径为空", ["segmentId",
            e
        ])
    }
    ZOf(e, t, o, r) {
        var s, n = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveById(t);
        n ? (s = MathUtils_1.MathUtils.GetRandomFloatNumber(n.BornDistance[0], n.BornDistance[1]), 2 === r &&
            1 === ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBossRefreshById(o)
            ?.BossType && (r = 4), e.GenerateList.push({
                BornTrack: n.BornTrack,
                BornDistance: s,
                GenerateType: r,
                RefreshId: o,
                BuffGateBornGroup: n.BuffGateBornGroup
            })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]波次配置不存在", ["waveId",
            t
        ])
    }
    DFf(e, t) {
        var o = this.GetModel(),
            r = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveGroupById(e.gPf);
        if (r) {
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加波次数据", ["id", e.gPf], [
                "monster", e.QRs
            ], ["boss", e.CPf], ["BuffGates", e.GZf]);
            var s = o.Generate.GetLastGenerateGroup(),
                n = o.Generate.CreateGenerateGroup();
            for (const i of e.QRs) this.ZOf(n, i.AEs, i.TIs, 1);
            for (const a of e.CPf) this.ZOf(n, a.AEs, a.pPf, 2);
            for (const _ of e.GZf) this.ZOf(n, _.AEs, _.FZf, 3);
            n.GroupStartDistance = s ? s.GroupEndDistance : KscEnv_1.KscEnv.KscWorld.SceneMovement.MoveDistance,
                n.WaveGroupId = e.gPf, n.WaveGroupIndex = t, n.BossFightTime = r.BossFightTime, n
                .GroupEndDistance = n.GroupStartDistance + r.GroupLength, n.GenerateList.sort((e, t) => e
                    .BornDistance - t.BornDistance)
        } else KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]波次组配置不存在", ["Id", e.gPf])
    }
    j_g(e) {
        var t = this.GetModel();
        if (e.yjf !== t.SubLevelIndex) KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
            "[摩托战斗]子关卡刷新SubLevelIndex不匹配", ["SubLevelIndex", t.SubLevelIndex], ["proto_SubLevelIndex", e
                .yjf]);
        else {
            KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加子关卡数据", ["index", e.yjf]);
            for (var [o, r] of e.mFf.entries()) this.DFf(r, o);
            t.EndDistance = t.Generate.GetLastGenerateGroup()
                ?.GetEndDistance() ?? 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .MotorArrowSubLevelNotify, t.SubLevelIndex, !1), t.Generate.StartGenerate()
        }
    }
    $_g() {
        var e = this.GetModel();
        e.PendingMotorFightRefreshNotify && (this.j_g(e.PendingMotorFightRefreshNotify), e
            .PendingMotorFightRefreshNotify = void 0)
    }
    InitPropertyConfigs() {
        if (this.GetModel())
            for (const e of MotorFightAttrAll_1.configMotorFightAttrAll.GetConfigList()) this.GetModel()
                .MotorPropertyConfigs.set(e.Id, e)
    }
    GetAttrsDefault(e) {
        var e = this.GetModel()
            .MotorPropertyConfigs.get(e),
            t = new Map;
        return e && (t.set(2, e.LifeMax), t.set(3, e.Life), t.set(13, e.LifeMax), t.set(7, e.Atk), t.set(4, e
            .Shield), t.set(8, e.Crit), t.set(9, e.CritDamage), t.set(11, e.AtkChange), t.set(12, e
            .MaxLifeShieldChange), t.set(14, e.CritChange), t.set(15, e.DamageChange), t.set(16, e
            .DamageReduce), t.set(17, e.DamageLifeSteal), t.set(36, e.HealedChange), t.set(19, e
            .DamageReduceCollision), t.set(18, e.HealBase), t.set(190, e.MoveSpeed), t.set(20, e
            .DamageAbsorptionCount), t.set(220, e.AttackSpeed), t.set(221, e.AttackSpeedChange)), t
    }
    GetOverrideAttrs(e, t) {
        var o, r, s = {},
            t = this.GetModel()
            .MotorPropertyConfigs.get(t);
        return t && (e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveGroupById(e
                .WaveGroupId), o = this.GetModel()
            .SubLevelConfig, e) && o && (e = e.AttrRate, o = o.LevelAttrRate, s[7] = Math.ceil(t.Atk * e[
                0] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND * o[0] * KscSubControllerBase_1
                .DIVIDED_TEN_THOUSAND), r = e[1] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND * o[1] *
            KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, s[3] = Math.ceil(t.Life * r), s[2] = Math.ceil(t
                .LifeMax * r), s[13] = Math.ceil(t.LifeMax * r), s[20] = Math.ceil(t.DamageAbsorptionCount *
                e[2] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND * o[2] * KscSubControllerBase_1
                .DIVIDED_TEN_THOUSAND)), s
    }
    AddListenEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVehicleActivate, this.BHf), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.kHf), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.MotorArrowGameOver, this.T8g), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TriggerUiTimeDilation, this.OnChangedTimeScale)
    }
    RemoveListenEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVehicleActivate, this.BHf), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.kHf), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.MotorArrowGameOver, this.T8g), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation, this.OnChangedTimeScale)
    }
    CreateVehicleKscEntity() {
        const t = this.GetModel();
        var e;
        3 !== t.KscInitState || 0 === t.MotorcycleCreatureDataId ? KscLog_1.KscLog.Info("Common", 85, KscEnv_1
            .KscEnv.KscWorld, "[摩托战斗]等待创建摩托实体", ["KscInitState", t.KscInitState], ["id", t
                .MotorcycleCreatureDataId
            ]) : (e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.MotorcycleCreatureDataId)
            ?.Entity) ? (KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]添加Ksc摩托实体", [
                "motorcycle", t.MotorcycleCreatureDataId
            ]), e = e.GetComponent(1)
            .ActorTransform, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(t
                .MotorcycleCreatureDataId, MOTOR_ENTITY_KEY, void 0, e, e => {
                    t.SetMotorcycleKscEntity(e), this.TryAddPlayerAndMotorBuff()
                })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]没有找到摩托实体", ["id",
            t.MotorcycleCreatureDataId
        ])
    }
    TryAutoDriver() {
        var e, t, o, r, s, n, i = this.GetModel();
        0 !== i.MotorcycleCreatureDataId && ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady && ((t = (e =
                    ModelManager_1.ModelManager.CreatureModel?.GetEntity(i.MotorcycleCreatureDataId)
                    ?.Entity)
                ?.GetComponent(250)) ? (o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
                ?.Entity) ? (r = e.GetComponent(251), s = CommonParamById_1.configCommonParamById
                .GetFloatConfig("MotorFloorToCenter") ?? 0, (n = MathUtils_1.MathUtils.CommonTempVector)
                .DeepCopy(i.PlayerBornPos), n.Z += s, i.MotorPosZ = n.Z, s = new UE.TransformDouble(i
                    .PlayerBornRot.Quaternion()
                    .ToUeQuat(), n.ToUeVector(), Vector_1.Vector.OneVectorDouble), KscLog_1.KscLog.Info(
                    "Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车"), r?.SetActorTransform(s,
                    "SummonAndRideMotorcycle", !1), t?.TryEnterAtOnce(o, 0), (i = e.GetComponent(253)) && (i
                    .IsSpecialMove = !0, i.DisableUeMovementTick("摩托箭箭箭"), i.SetMotorSubState(1), i
                    .VehicleMovement.MoveMotorcycle(Vector_1.Vector.ZeroVectorProxy.ToUeVectorOld(), Quat_1
                        .Quat.Identity, !1)), (n = CommonParamById_1.configCommonParamById.GetStringConfig(
                    "MotorArrowEngineAudioEvent")) && (e?.GetComponent(307))
                ?.SetAudioEventOverride("play_sfx_motor_engine", n), this.AddInputHandler()) : KscLog_1
            .KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车失败:玩家实体为空") : KscLog_1.KscLog
            .Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]自动上车失败:vehiclePerformComp为空"))
    }
    AddInputHandler() {
        return this.InputHandler || (this.InputHandler = new MAInputHandler_1.MotorcycleArrowInputHandler), this
            .BlockHandler || (this.BlockHandler = new MAInputHandler_1.MotorcycleArrowBlockHandler),
            InputController_1.InputController.AddInputHandler(this.InputHandler), InputController_1
            .InputController.AddInputHandler(this.BlockHandler), KscLog_1.KscLog.Info("Input", 85, KscEnv_1
                .KscEnv.KscWorld, "[摩托战斗]添加输入处理"), !1
    }
    RemoveInputHandler() {
        this.InputHandler && (InputController_1.InputController.RemoveInputHandler(this.InputHandler), this
            .InputHandler = void 0), this.BlockHandler && (InputController_1.InputController
            .RemoveInputHandler(this.BlockHandler), this.BlockHandler = void 0), KscLog_1.KscLog.Info(
            "Input", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]移除输入处理")
    }
    OFg(e, t) {
        var o = this.GetModel(),
            t = 0 < t ? MAX_ROT_ANGLE : t < 0 ? -MAX_ROT_ANGLE : 0,
            e = ANGLE_CHANGE_RATE * e;
        o.MotorRollRot < t ? o.MotorRollRot = Math.min(o.MotorRollRot + e, t) : o.MotorRollRot > t && (o
            .MotorRollRot = Math.max(o.MotorRollRot - e, t))
    }
    deC(e, t, o) {
        var r, s, n = this.GetModel(),
            e = 0 === e ? 0 : 0 < e ? o : -o;
        let i = n.MotorArrowCurSpeed;
        0 === i && 0 === e || 0 != (r = e - i) && (s = 0 === e ? n.MotorArrowDecelerateTime : n
            .MotorArrowAccelerateTime, (0 < i && e < 0 || i < 0 && 0 < e) && (i = 0), o = 0 < s ? o / s *
            t : Math.abs(r), i = 0 < r ? Math.min(i + o, e) : Math.max(i - o, e), n.MotorArrowCurSpeed = i)
    }
    MoveRight(e, t) {
        var o, r, s, n, i, a, _ = this.GetModel();
        t *= Time_1.Time.TimeDilation, 0 !== _.MotorcycleCreatureDataId && (o = (s = ModelManager_1.ModelManager
                .CreatureModel?.GetEntity(_.MotorcycleCreatureDataId)
                ?.Entity)
            .GetComponent(251)) && _.MotorcycleKscEntity && _.MotorcycleKscEntity.IsValid() && (r = _
            .MotorcycleKscEntity.GetSkillComp()
            ?.AttrSet_?.Attrs_) && (r = r.Get(190) ?? 0, (s = s.GetComponent(253)) && (i = (a = s
                    .VehicleMovement)
                ?.WheelDisplayInfosObj, n = KscEnv_1.KscEnv.KscWorld.GetWorldAttr(4) * (1 + KscEnv_1.KscEnv
                    .KscWorld.GetWorldAttr(5) * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), s
                .SetForceSpeed(Vector_1.Vector.Create(n, e * r, 0)), i && 2 <= i.DisplayInfos.Num() && (i
                    .DisplayInfos.Get(0)
                    .WheelSpeed = n, i.DisplayInfos.Get(1)
                    .WheelSpeed = n, i.DisplayInfos.Get(0)
                    .WheelAccel = 10, i.DisplayInfos.Get(1)
                    .WheelAccel = 10), a?.SetMotorInput(new UE.Vector(0, e, 0), 0, 0, new UE.Vector(0, 0,
                    0))), this.OFg(t, e), MathUtils_1.MathUtils.CommonTempRotator.Set(0, 0, _.MotorRollRot),
            this.deC(e, t, r), s = t * _.MotorArrowCurSpeed, n = _.MotorHorizontalMoveDistance + s, _
            .MotorHorizontalMoveDistance = MathUtils_1.MathUtils.Clamp(n, -MotorcycleArrowSubModel_1
                .MOTOR_HORIZONTAL_MOVE_LIMIT, MotorcycleArrowSubModel_1.MOTOR_HORIZONTAL_MOVE_LIMIT), i = _
            .MotorHorizontalMoveDistance - n + s, a = o.ActorLocationProxy, e = MathUtils_1.MathUtils
            .CommonTempVector, a.Addition(_.PlayerRight.Multiply(i, MathUtils_1.MathUtils
                .CommonTempVector2), e), e.Z = _.MotorPosZ, this.TemptTransformDouble.SetRotation(
                MathUtils_1.MathUtils.CommonTempRotator.ToUeRotator()
                .Quaternion()), this.TemptTransformDouble.SetLocation(e.ToUeVector()), o.SetActorTransform(
                this.TemptTransformDouble, "MotorcycleArrow", !1))
    }
    ExecSkillAction() {
        var e, t = this.GetModel()
            .GetMotorcycleArrowBattleSkillData();
        t.IsEnable() && t.IsVisible() && (t = this.SubModel.KscPlayerEntity) && (!(e = t.GetSkillComp()
            ?.Skills_) || e.Num() <= 0 || (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld,
            "[摩托战斗]技能释放成功"), t.TryActiveSKill(0)))
    }
    RequestPlayerDead() {
        var e = Protocol_1.Aki.Protocol.E6f.create();
        KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]通知玩家死亡"), this.T8g(!0), Net_1.Net
            .Call(26071, e, e => {
                e && e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && KscLog_1.KscLog.Error("Common", 85,
                    KscEnv_1.KscEnv.KscWorld, "[摩托战斗]通知玩家死亡失败", ["ErrCode", e.G9n])
            })
    }
    static RequestEnterInst(e, t, o) {
        var r, s = Protocol_1.Aki.Protocol.pxf.create(),
            n = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetLevelByLevelId(e);
        n ? (r = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightRoleById(o)) ? (s.NId = t, s
            .gG_ = e, s.Q6n = o, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText
            .pxf = s, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(n
                .InstId, [r.TrialRole])) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
            "[摩托战斗]副本进入请求异常：角色配置为空", ["roleId", o]) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv
            .KscWorld, "[摩托战斗]副本进入请求异常：关卡配置为空", ["levelId", e])
    }
    OnBossCreate(e, t, o) {
        var r = this.GetModel();
        r.BossCreatureDataId = e, r.ActiveBossCount++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MotorArrowBossCreate, o), KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(6, 0), this.OnBossFightStart(
                t), (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
            ?.Entity?.GetComponent(221)
            ?.AddTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("系统.活动.箭箭剑.boss战斗"))
    }
    OnBossFightStart(e) {
        var t = this.GetModel();
        t.IsInBossBattle = !0, t.BossFightTime = e, t.BossFightStartTime = Time_1.Time.WorldTime, this
            .PlayMusic(t.LevelConfig.BossMusic), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MotorArrowBossStateChange, t.SubLevelIndex, 2)
    }
    TickBossFight() {
        var e = this.GetModel();
        e.IsInBossBattle && e.BossFightTime <= Time_1.Time.WorldTime - e.BossFightStartTime && (e
            .IsInBossBattle = !1, e.BossFightTime = 0, KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(6, 2))
    }
    OnBossRemove() {
        var e = this.GetModel(),
            t = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowBossRemove), ModelManager_1
                .ModelManager.SceneTeamModel?.GetCurrentEntity);
        e.ActiveBossCount--, e.ActiveBossCount <= 0 && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MotorArrowBossStateChange, e.SubLevelIndex, 3), this.PlayMusic(e.LevelConfig.NormalMusic),
            t?.Entity?.GetComponent(221)
            ?.RemoveTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("系统.活动.箭箭剑.boss战斗")))
    }
    hjg() {
        const e = this.GetModel();
        e.IsGameOver ? KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]打开藏品选择界面失败:关卡已结束") :
            0 < e.DelayShowCollectionSelectView ? e.DelayShowCollectionSelectViewTimer = TimerSystem_1
            .TimerSystem.Delay(() => {
                e.DelayShowCollectionSelectViewTimer = void 0, e.ViewModeCollectionSelect.OnOpenView(),
                    UiManager_1.UiManager.OpenView("MotorcycleArrowCollectionSelectView", e
                        .ViewModeCollectionSelect)
            }, e.DelayShowCollectionSelectView) : (e.ViewModeCollectionSelect.OnOpenView(), UiManager_1
                .UiManager.OpenView("MotorcycleArrowCollectionSelectView", e.ViewModeCollectionSelect))
    }
    async RequestCollectionSelect(e, t) {
        var o = Protocol_1.Aki.Protocol.PQf.create();
        o.l8n = t.Pos, o.yjf = e.SubLevelIndex, o.vjf = e.WaveGroupIndex, o.pPf = e.BossId;
        var t = this.GetModel()
            .KscPlayerEntity?.GetSkillComp()
            ?.AttrSet_?.Attrs_,
            e = (o.pjf = t ? t.Get(3) ?? 0 : 0, await Net_1.Net.CallAsync(19013, o));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || (e = (t = this.GetModel()
                .Generate)
            .WaitCollectionSelect, o = t.GenerateUniqueId(o.yjf, o.vjf, o.pPf), e.has(o) ? e.delete(o) :
            KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]藏品选择找不到对应的boss", [
                "recordId", o
            ]), 0 === e.size && t.IsFinish() && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .MotorArrowSave), t.WaitToNextSubLevel || this.EnterNextSubLevel()), 0))
    }
    async RequestCollectionRefresh(e) {
        var t = Protocol_1.Aki.Protocol.Qsg.create(),
            e = (t.yjf = e.SubLevelIndex, t.vjf = e.WaveGroupIndex, t.pPf = e.BossId, await Net_1.Net.CallAsync(
                24584, t));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || (this.GetModel()
            .ViewModeCollectionSelect.UpdateDrop(e.xQf), 0))
    }
    OnHandleHeadHpInfo(e) {
        var t, o, r = this.GetModel();
        3 === e.HeadUiType ? (t = r.GetEntityCreatureId(e.EntityId), o = (t = r.Generate.BuffGateDescInfoMap
                .get(t))
            ?.IsDropBuffGate ? MotorcycleDropBuffGateHeadState_1.MotorcycleDropBuffGateHeadState :
            MotorcycleBuffGateHeadState_1.MotorcycleBuffGateHeadState, r.HeadStateManager.UpdateHeadState(o,
                e, t)) : 5 === e.HeadUiType ? r.HeadStateManager.UpdateHeadState(DigitalHpHeadState_1
            .DigitalHpHeadStateHeadState, e) : 4 === e.HeadUiType ? EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.MotorArrowBossHpChange, e) : super.OnHandleHeadHpInfo(e)
    }
    OnHandlePlayerHeadHpInfo(e, t) {
        super.OnHandlePlayerHeadHpInfo(e, t), this.xem.OnPlayerHpChange(e)
    }
    GetMonsterExtraBuffs() {
        return this.EffectManager.MonsterBuff
    }
    PlayMusic(e) {
        e && (this.GetModel()
            .AudioEventHandle = AudioSystem_1.AudioSystem.PostEvent(e))
    }
    PreloadBuffDa() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("MotorArrowPreloadBuff");
        if (e)
            for (const o of e) {
                var t = KSCBuffById_1.configKSCBuffById.GetConfig(o)
                    ?.AssetPath;
                if (!t) return;
                KscUtil_1.KscUtil.AsyncLoadKscAsset({
                    Context: KscEnv_1.KscEnv.KscWorld,
                    Id: o,
                    Path: t,
                    NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedBuffDa,
                    Callback: e => {
                        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.WorldInit &&
                            KscEnv_1.KscEnv.KscWorld?.BuffData?.AddBuffDA(BigInt(o), e)
                    },
                    KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
                })
            }
    }
}
exports.MotorcycleArrowSubController = MotorcycleArrowSubController;
//# sourceMappingURL=MotorcycleArrowSubController.js.map
