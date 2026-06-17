"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleSubController = exports.PINBALL_TEAM_PLAYER_ENTITY_KEY = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    KSCBuffById_1 = require("../../../Core/Define/ConfigQuery/KSCBuffById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder"),
    PinballBattleLaunchDirectionItem_1 = require(
        "../../Module/GameMainView/PinballBattle/ChildPanel/Battle/PinballBattleLaunchDirectionItem"),
    LguiUtil_1 = require("../../Module/Util/LguiUtil"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiTimeDilation_1 = require("../../Ui/Base/UiTimeDilation"),
    InputExtraShowCursorCenter_1 = require("../../Ui/Input/InputExtraShowCursorCenter"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    KscData_1 = require("../KscData"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    PinballBattleEntityRedirectFilter_1 = require("./PinballBattleEntityRedirectFilter"),
    PinballBattleFeverBarController_1 = require("./PinballBattleFeverBarController"),
    PinballBattleLaunchDirectionController_1 = require("./PinballBattleLaunchDirectionController"),
    PinballBattleLaunchPhaseController_1 = require("./PinballBattleLaunchPhaseController"),
    PinballBattlePlayerBarController_1 = require("./PinballBattlePlayerBarController"),
    PinballBattlePlayerHpHandle_1 = require("./PinballBattlePlayerHpHandle"),
    PinballBattleSubModel_1 = require("./PinballBattleSubModel"),
    playerEntityKeys = [5001, 4001, 4017],
    TEAM_PLAYER_ATTR_ID = (exports.PINBALL_TEAM_PLAYER_ENTITY_KEY = 10001, 1001),
    MAX_FORMATION_ROLES = 3,
    BASE_ASPECT_RATIO = 16 / 9,
    SCENE_BG_ACTOR_TAG = "Background",
    BG_MAT_TEX_PARAM_NAME = "Background",
    GAME_SYNC_INTERVAL = 1e4,
    GAME_SYNC_REJECT_TIME = GAME_SYNC_INTERVAL / 2,
    LAUNCH_WAY_SPLINE_ID = 31985e4,
    entityHidePosition = new UE.VectorDouble(0, 0, 0),
    FORCE_SHOW_CURSOR_TAG = "PinballBattleInstanceForceShowCursor",
    DASH_SKILL_INDEX = 1,
    MAIN_SKILL_INDEX = 0,
    DEATHRATTLE_ADD_BUFF_TYPE = 2,
    EFFECT_TYPE_ALLY = 1,
    EFFECT_TYPE_ENEMY = 2,
    ROLE_ID_FEIXUE = 80850019;
class PinballBattleSubController extends KscSubControllerBase_1.KscSubControllerBase {
        constructor() {
            super(...arguments), this.xem = new PinballBattlePlayerHpHandle_1.PinballBattlePlayerHpHandle, this
                .EYc = new PinballBattleEntityRedirectFilter_1.PinballBattleEntityRedirectFilter, this.jCC = 0, this
                .QGg = void 0, this.XGg = void 0, this.YGg = void 0, this.hip = void 0, this.s_p = void 0, this
                .a_p = void 0, this.h_p = void 0, this.zGg = 0, this.JGg = Vector_1.Vector.Create(), this.RXC =
                Transform_1.Transform.Create(), this.ZGg = Transform_1.Transform.Create(), this.qne = Vector_1
                .Vector.Create(), this.J9C = !1, this.eQp = !1, this.KscTeamPlayer = void 0, this.Z9C = [], this
                .eHC = [], this.tHC = 0, this.iHC = !1, this.rHC = !1, this.hup = !1, this.Qdp = void 0, this.qyp =
                void 0, this.cfp = !1, this.G5p = void 0, this.O5p = void 0, this.rAC = 0, this.FJp = 0, this.gr0 =
                0, this.eUC = void 0, this.A1p = void 0, this.L5C = void 0, this.Hx0 = 0, this.BJC = void 0, this
                .kJC = void 0, this.qJC = void 0, this.kpp = void 0, this.qpp = void 0, this.Rxp = !1, this.qKp =
                void 0, this.Cs0 = void 0, this.eFg = t => {
                    t.IsA(UE.KSC_Shape2D_Entity_Bar.StaticClass()) && this.OnAddKscBar(t)
                }, this.rXp = t => {
                    1 === t.AEs && this.GetModel()
                        .FirstWaveMonsterTracker.MarkServerDone()
                }, this.F5p = t => {
                    t.UAC && (this.GetModel()
                        .PreloadFormationData = t.UAC.kAC, ModelManager_1.ModelManager.PinballModel
                        .CurLevelConfigId = t.UAC.gG_), t.fzp && (ModelManager_1.ModelManager.PinballModel
                        .CurLevelId = t.fzp)
                }, this.HLp = t => {
                    t = t.AEs;
                    this.GetModel()
                        .CurWave = t, this.GetModel()
                        .CurWaveMachineTracker.MarkServerDone()
                }, this.btp = t => {
                    var e = t.GAC,
                        i = this.GetModel();
                    for (let t = 0; t < e.length; t++) i.StarInfo[t] = e[t]
                }, this.LUC = t => {
                    var e, i = t.DAC,
                        a = this.GetModel();
                    (a.GameState = i) === Protocol_1.Aki.Protocol.ZAC._2s ? (e = t.UAC, a.LevelId = e.gG_, a
                            .UsedReviveTime = e.BAC, a.MaxReviveTime = e.Sec, a.SetFormationData(e.kAC), a
                            .MonsterAttrRate.set(7, e.$tp[0] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), a
                            .MonsterAttrRate.set(10, e.$tp[1] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), a
                            .MonsterAttrRate.set(3, e.$tp[2] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), a
                            .TeamBuffList = e.m_p, this.nHC()) : i === Protocol_1.Aki.Protocol.ZAC
                        .Proto_SettlePreSubmit && (e = t.xAC, a.UsedReviveTime = e.BAC, a.MaxReviveTime = e.Sec),
                        i === Protocol_1.Aki.Protocol.ZAC._2s ? this.b5C() : this.jLp(), this.X7p(t.Qaf)
                }, this.bUC = t => {
                    this.ps0(t)
                }, this.$Ge = (t, e) => {
                    "PinballBattlePauseView" === t && this.Cs0?.SetResult()
                }, this.OKp = () => {
                    this.qKp?.SetResult()
                }, this.uDp = () => {
                    this.Rxp || this.GetModel()
                        .CheckBonusFullWin() && (this.Rxp = !0, this.RequestBonusFullWin())
                }, this.$CC = (i, a, r) => {
                    var t = a.Num();
                    for (let e = 0; e < t; e++) {
                        var s = a.Get(e);
                        let t = void 0;
                        t = s.IsUseAbsoluteTrans ? UE.KismetMathLibrary.D_ComposeTransforms(s.EntityTrans, this.RXC
                                .ToUeTransform()) : UE.KismetMathLibrary.D_ComposeTransforms(s.EntityTrans, i), this
                            .SpawnEntityById(this.GetCreatureSpawnId(), s.EntityId, t, r)
                    }
                }, this.Mip = () => {
                    this.ReadyLaunch()
                }, this.Eip = () => {
                    this.RequestTeamAllDie()
                }, this.N5p = () => {
                    if (!Info_1.Info.IsBuildShipping && this.QGg) {
                        var t = this.QGg.Entities_.Num(),
                            e = this.QGg.ToAddEntities_.Num();
                        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "角色初始化更新", ["EntityNum",
                                t
                            ], ["ToAddEntityNum", e]), 0 < e)
                            for (let t = 0; t < e; t++) {
                                var i = this.QGg.ToAddEntities_.Get(t);
                                Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "存在等待加入的Entity", [
                                    "Name", i.GetName()
                                ])
                            }
                    }
                    var a = this.GetModel()
                        .FormationData ?? [];
                    for (let t = 0; t < this.eHC.length; t++) {
                        var r = this.eHC[t],
                            s = a.length > t ? a[t] : void 0;
                        s && this.V5p(r, s)
                    }
                    this.G5p && ((0, puerts_1.releaseManualReleaseDelegate)(this.N5p), this.G5p = void 0)
                }, this.gwC = 0, this.fwC = () => {
                    var t, e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                        ?.DisplayComponent?.CurSceneSubCamera?.Camera?.GetCineCameraComponent();
                    e && (t = this.AdjustCameraFovByScreenHeight(this.gwC), e.SetFieldOfView(t))
                }, this.LaunchPhaseController = void 0, this.Gyp = [], this.Oyp = [], this.Fyp = void 0, this
                .OnBossSkillStateChange = (t, e) => {
                    1 === e && (this.GetModel()
                        .BossSkillTimes++, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("PinballBattle", 90,
                        "[弹球战斗统计] Boss 技能释放次数增加 当前值" + this.GetModel()
                        .BossSkillTimes)
                }, this.Nyp = void 0
        }
        get oHC() {
            return 9801 === ModelManager_1.ModelManager.CreatureModel?.GetInstanceId()
        }
        CreateModel() {
            this.SubModel = new PinballBattleSubModel_1.PinballBattleSubModel
        }
        GetModel() {
            return this.SubModel
        }
        IsTargetMap(t) {
            return 45 === t
        }
        GetKscWorldClass() {
            return UE.KSC_Shape2D_World.StaticClass()
        }
        GetCollisionAlgorithmConfig() {
            return {
                AlgorithmClass: UE.KuroFastCollisionAlgorithm_PhysicalGrid.StaticClass(),
                TickEnabled: !1
            }
        }
        OnInitMap() {
            var t = new UE.DamageConfig;
            t.AtkDamageId = 331, t.SpecialElement1DamageId = 331, t.SpecialElement2DamageId = 332, t
                .SpecialElement3DamageId = 333, t.SpecialElement4DamageId = 334, t.SpecialElement5DamageId = 335, t
                .CureDamageId = 336, t.ShieldDamageId = 337, t.EnableCompactNumberFormat = !0, t.DamageFormatType =
                1, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(t), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnInitMap")
        }
        OnMapLoaded() {
            this.InitBulletWorld(), this.gAf(), this.dFd()
        }
        gAf() {
            var t, e = ModelManager_1.ModelManager.PinballModel.CurLevelId;
            0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
                "PinballBattleSubController OnWorldDone levelId is 0") : (t = this.GetModel(), 2 === (e =
                    ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e))
                .Type && t.SetLevelScoreTargetList(Array.from(e.ScoreLevelReward.keys())), t.SetLevelConfig(e))
        }
        OnWorldDone() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67,
                "PinballBattleSubController OnWorldDone"), this.xem.Init();
            var t = this.GetModel()
                .KscPlayerHeadStateData;
            t && this.xem.OnPlayerHpChange(t), this.sHC(), this.f8C(), this.oHC && this.oFg(), this.nFg(), this
                .tUC(), this.fwC(), this.aHC(), this.rAC = UE.KismetSystemLibrary.GetConsoleVariableIntValue(
                    "r.Kuro.KuroBloomEnable"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                    .World, "r.Kuro.KuroBloomEnable 0"), this.FJp = UE.KismetSystemLibrary
                .GetConsoleVariableIntValue("r.ScreenSizeCullRatioFactor"), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenSizeCullRatioFactor 0"), this.gr0 =
                UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.DefaultFeature.AntiAliasing"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.DefaultFeature.AntiAliasing 0"), InputExtraShowCursorCenter_1.InputExtraShowCursorCenter
                .RegisterExtraRefreshData(FORCE_SHOW_CURSOR_TAG, {
                    IsShowCursor: () => !0
                }), this.CreateLaunchController();
            const e = UE.NewArray(UE.BuiltinInt);
            ConfigManager_1.ConfigManager.PinballConfig?.GetPinballBroadcastBuffIdAll()
                ?.forEach(t => {
                    e.Add(t)
                }), this.QGg?.SetBroadcastBuffIdList(e)
        }
        OnWorldReset() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67,
                    "PinballBattleSubController OnWorldReset"), this.ClearBulletWorld(), this.XGg = void 0, this
                .YGg = void 0, this.a_p?.Destroy(), this.h_p?.Destroy(), this.a_p = void 0, this.h_p = void 0, this
                .s_p?.Destroy(), this.s_p = void 0, this.hip?.K2_DestroyActor(), this.hip = void 0, this.A1p =
                void 0, this.KscTeamPlayer = void 0, this.eHC.length = 0, this.mFd(), this.xem.Clear(), this.Qdp =
                void 0, (this.O5p = void 0, puerts_1.releaseManualReleaseDelegate)(this.$CC), (0, puerts_1
                    .releaseManualReleaseDelegate)(this.Mip), (0, puerts_1.releaseManualReleaseDelegate)(this.Eip),
                this.G5p && ((0, puerts_1.releaseManualReleaseDelegate)(this.N5p), this.G5p = void 0), this.Vyp(),
                this.QGg?.ClearDamageInfo(), this.QGg?.ClearDamageTotalInfo(), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroBloomEnable " + this.rAC), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.ScreenSizeCullRatioFactor " + this.FJp), UE.KismetSystemLibrary.ExecuteConsoleCommand(
                    GlobalData_1.GlobalData.World, "r.DefaultFeature.AntiAliasing " + this.gr0), this.jLp(), this
                .Hx0 = 0, this.rHC = !1, this.iHC = !1, this.J9C = !1, this.LaunchPhaseController?.Destroy(), this
                .LaunchPhaseController = void 0, this.qJC?.Destroy(), this.qJC = void 0, this.qpp?.Destroy(), this
                .qpp = void 0, this.kpp?.Destroy(), this.kpp = void 0, this.Rxp = !1, this.eQp = !1,
                InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.UnRegisterExtraRefreshData(
                    FORCE_SHOW_CURSOR_TAG), UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(
                    PinballBattleEntityRedirectFilter_1.PINBALL_PRE_RESET_TAG)
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged, this.fwC), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnPinballScoreChanged, this.uDp), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.fwC),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballScoreChanged, this.uDp),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge)
        }
        OnTick(t) {
            PinballBattleSubController.L1r.Start(), this.Xdp(), this.Hyp(), this.C8C(), this.a_p?.Update(), this.h_p
                ?.Update(), this.LaunchPhaseController?.Tick(t), this.qpp?.Update(this.XGg, this.YGg),
                PinballBattleSubController.L1r.Stop()
        }
        async PreloadAsync() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnPreload"),
                await super.PreloadAsync(), await Promise.all([this.LoadBulletDt(), this.LoadShapeWorldDa(), this
                    .LoadShapeWorldBoundsDa(), this.LoadShapeMaterialDt(), this.GJC(), this.OJC(), this
                    .LoadFeverBarClass(), this.LoadFeverBarMaterial(), this.Gpp()
                ]);
            var t = ModelManager_1.ModelManager.GameModeModel?.BornLocation,
                t = (t && (this.JGg.FromConfigVector(t), this.RXC.SetLocation(this.JGg)), KscEnv_1.KscEnv
                    .KscSubsystem?.GetKSCWorld()),
                e = (t && (t.SetWorldOrigin(this.JGg.ToUeVector()), (e = this.GetModel()
                        .ShapeWorldDa) && (t.SetShape2DWorldDA(e), this.qne.X = e.InitLocation.X + this.JGg.X,
                        this.qne.Y = e.InitLocation.Y + this.JGg.Y), (e = this.GetModel()
                        .ShapeWorldBoundsDa) && (t.SetWorldBounds(e), this.zGg = e.GroundPositionZ + this.JGg.Z,
                        this.qne.Z = this.zGg, this.RXC.GetLocation()
                        .Z = this.zGg), this.ZGg.SetLocation(this.qne), (e = this.GetModel()
                        .ShapeMaterialDt) && t.SetShapeMaterialDT(e), this.QGg = t), this.GetModel()
                    .BulletDataTable),
                i = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
            i && e && i.AddCommonBulletDataTable(e), t?.AssignKSCEntitySummon((0, puerts_1.toManualReleaseDelegate)(
                    this.$CC)), t?.AssignRelaunchPlayer((0, puerts_1.toManualReleaseDelegate)(this.Mip)), t
                ?.AssignTeamAllDead((0, puerts_1.toManualReleaseDelegate)(this.Eip)), await this.LoadSummonBuffDa(),
                await this.LoadRoleBornBuffDa(), await this.LoadShowBuffDa()
        }
        async LoadBulletDt() {
            const e = new CustomPromise_1.CustomPromise,
                i = this.GetModel()
                .GetBulletDtPath();
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.DataTable, t => {
                t?.IsValid() ? this.GetModel()
                    .BulletDataTable = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67,
                        "加载子弹DT失败", ["Path", i]), e.SetResult(!0)
            }), await e.Promise
        }
        async LoadShapeWorldDa() {
            const e = new CustomPromise_1.CustomPromise,
                i = this.GetModel()
                .GetWorldDaPath();
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KSC_DA_Shape2D_World, t => {
                t?.IsValid() ? this.GetModel()
                    .ShapeWorldDa = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67,
                        "加载ShapeWorldDa失败", ["Path", i]), e.SetResult(!0)
            }), await e.Promise
        }
        async LoadShapeWorldBoundsDa() {
            const e = new CustomPromise_1.CustomPromise,
                i = this.GetModel()
                .GetWorldBoundsDaPath();
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KSC_DA_Shape2D_WorldBounds, t => {
                t?.IsValid() ? this.GetModel()
                    .ShapeWorldBoundsDa = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67,
                        "加载ShapeWorldBoundsDa失败", ["Path", i]), e.SetResult(!0)
            }), await e.Promise
        }
        async LoadShapeMaterialDt() {
            const e = new CustomPromise_1.CustomPromise,
                i = this.GetModel()
                .GetShapeMaterialDtPath();
            ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.DataTable, t => {
                t?.IsValid() ? this.GetModel()
                    .ShapeMaterialDt = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67,
                        "加载ShapeMaterial失败", ["Path", i]), e.SetResult(!0)
            }), await e.Promise
        }
        async LoadShowBuffDa() {
            var t = [],
                e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballBroadcastBuffIdAll();
            if (e && 0 < e.length)
                for (const i of e) this.H5p(i, t);
            await Promise.all(t)
        }
        async LoadSummonBuffDa() {
            var t = [],
                e = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllCreatureConfigs();
            if (e)
                for (const a of e) {
                    var i = a.SummonBuffId;
                    i && this.H5p(i, t)
                }
            await Promise.all(t)
        }
        async LoadRoleBornBuffDa() {
            var e = [],
                i = this.GetModel(),
                a = i.PreloadFormationData ?? [],
                r = i.WorldConfigCache?.ComboEfficiencyBuffs,
                s = 0 < a.length ? a[0].Q6n : 0;
            for (let t = i.ComboEfficiency = 0; t < a.length; t++) {
                var o = a[t],
                    l = o.Q6n,
                    n = 0 === t || s === ROLE_ID_FEIXUE,
                    o = i.GetRoleBornBuffs(o, n);
                if (o) {
                    i.RoleBornBuffsMap.set(l, o);
                    for (const h of o) this.H5p(h, e) && (r?.has(h) && (i.ComboEfficiency += r.get(h) ?? 0), Log_1
                        .Log.CheckDebug()) && Log_1.Log.Debug("PinballBattle", 67, "预加载角色初始Buff", ["buffId", h])
                }
            }
            var t = i.TeamBuffList;
            if (t)
                for (const _ of t) this.H5p(_, e) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67,
                    "预加载角色初始TeamBuff", ["buffId", _]);
            await Promise.all(e)
        }
        H5p(e, t) {
            if (this.O5p) {
                if (this.O5p.has(e)) return !1
            } else this.O5p = new Set;
            var i = KSCBuffById_1.configKSCBuffById.GetConfig(e)
                ?.AssetPath;
            if (!i) return !1;
            const a = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KSC_DA_Buff, t => {
                t && (this.QGg?.LoadedBuffDa.Add(t, e), this.GetModel()
                    .LoadedBuffDaMap.set(e, t)), a.SetResult(!0)
            }), t.push(a.Promise), this.O5p.add(e), !0
        }
        async GJC() {
            var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("LaunchBallSpeedCurve"),
                e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("LaunchBallDegCurve"),
                [t, e] = await Promise.all([this.FJC(t), this.FJC(e)]);
            this.BJC = t, this.kJC = e
        }
        async OJC() {
            this.qJC = new UiPanelBase_1.UiPanelBase, await this.qJC.CreateByResourceIdAsync("UiItem_LaunchBall")
        }
        async LoadFeverBarClass() {
            const t = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_Fever_Bar_C", () => {
                t.SetResult(!0)
            }), await t.Promise
        }
        async LoadFeverBarMaterial() {
            var t = ModelManager_1.ModelManager.PinballModel.CurLevelId;
            if (0 !== t) {
                const e = (ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t))
                    ?.FeverBarMaterialPath;
                if (e) {
                    const i = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInstance, t => {
                        t?.IsValid() ? this.A1p = t : Log_1.Log.CheckError() && Log_1.Log.Error(
                            "PinballBattle", 67, "加载FeverBarMaterial失败", ["Path", e]), i.SetResult(!0)
                    }), await i.Promise
                }
            }
        }
        async Gpp() {
            this.kpp = new PinballBattleLaunchDirectionItem_1.PinballBattleLaunchDirectionItem, await this.kpp
                .CreateByResourceIdAsync("UiItem_LaunchBall")
        }
        OnEntityRemoved(t, e) {
            var i, a = this.GetModel()
                .GetKscEntityHandle(t.CreatureDataId),
                a = (a?.KscEntity && this.SetSpineCompTickEnabled(a.KscEntity, !1), this.GetModel()
                    .GetEntity(t.CreatureDataId));
            a && (a = Protocol_1.Aki.Protocol.RWc.create(), (i = Protocol_1.Aki.Protocol.Gks.create())
                .X = t.Location.X, i.Y = t.Location.Y, i.Z = t.Location.Z, a.DJc = i, FNameUtil_1.FNameUtil
                .GetDynamicFName(t.ReasonName.toString()) !== KscData_1.KscEntityRemoveReason.Dead ? Log_1.Log
                .CheckError() && Log_1.Log.Error("PinballBattle", 90, "移除星弹奇游实体失败: 未处理移除原因", ["creatureDataId",
                    t.CreatureDataId
                ], ["reasonName", t.ReasonName]) : (this.jyp(t.CreatureDataId), (i = Protocol_1.Aki.Protocol.i1p
                        .create())
                    .F4n = t.KillerId, a.t1p = i, e[t.CreatureDataId] = a))
        }
        InitPropertyConfigs() {
            if (this.GetModel()) {
                var t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllAttrConfigs();
                if (t)
                    for (const e of t) this.GetModel()
                        .PinballPropertyConfigs.set(e.Id, e);
                this.GetModel()
                    .InitMonsterAttrConfigs()
            }
        }
        GetAttrsDefault(t) {
            var e = this.GetModel()
                .PinballPropertyConfigs.get(t),
                i = new Map;
            return e ? (this.GetModel()
                    .GetCommonAttrs(i, e), i) : this.GetModel()
                .PinballMonsterAttrConfigs.get(t) || i
        }
        InitDamageConfigs() {}
        f8C() {
            var t = this.QGg;
            if (t) {
                var e = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetAllDamageConfigs();
                if (e) {
                    var i = t.DamageData;
                    if (i && i.IsValid()) {
                        t.SetDamageHandler(UE.KSC_DamageHandler_WF.StaticClass());
                        var a = this.Model.DamageIds;
                        for (const s of e) {
                            var r = new UE.KSCDamage,
                                r = (r.DamageID = s.Id, r.CalculateType = s.CalculateType, r.Element = s.Element, r
                                    .Amplify = s.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, r
                                    .RelatedProperty = s.RelatedProperty, a.set(s.Id, r), i.AddDamageData(s.Id, r),
                                    new UE.KSC_Shape2D_DamageEffect(1 === s.IsRecordedCombo, s.RecoverSkillEnergy, s
                                        .RecoverSprintEnergy, s.RecoverFeverEnergy, 1 === s.IsRecoverTeamSkillEnergy
                                        ));
                            t.AddDamageEffectData(s.Id, r)
                        }
                    } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld,
                        "InitDamageIdConfig failed, No DamageData")
                } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld,
                    "InitDamageConfigsNew failed, No Configs")
            } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld,
                "InitDamageConfigsNew failed, No World")
        }
        InitEntityAndSkillDt() {
            KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld, this.GetModel()
                .GetEntityDtPath(), this.GetModel()
                .EntityDataDt)
        }
        sHC() {
            var t = KscEnv_1.KscEnv.KscWorld.AttributeIdsWithMax;
            t.Add(3, 2), t.Add(13, 2), t.Add(4, 50), t.Add(70, 71), t.Add(75, 76), t.Add(80, 81)
        }
        CreateEntityFilter() {
            this.RedirectFilter = this.EYc
        }
        GetPossessedPlayerEntity() {}
        SyncPlayerTransform() {}
        dFd() {}
        mFd() {}
        OnPlayerEntityCreated() {}
        hHC(t, e) {
            this.j5p(t, e.Q6n);
            var e = t.GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass()),
                i = (e && e.IsValid() && e.SetTickableWhenPaused(!1), t.K2_GetComponentsByClass(UE
                    .SpineSkeletonRendererComponent.StaticClass()));
            for (let t = 0; t < i.Num(); t++) {
                var a = i.Get(t);
                a && a.IsValid() && a.SetTickableWhenPaused(!1)
            }
        }
        lHC(t) {
            var e, i, a = new Map;
            this.GetModel()
                .GetTeamAttrs(TEAM_PLAYER_ATTR_ID, a);
            for ([e, i] of a) t.SetAttr(e, i);
            this.s_p?.BindAttr(t)
        }
        InitKscPlayerEntities() {
            if (this.J9C && (this.oHC || this.iHC) && !this.rHC) {
                this.rHC = !0;
                let s = MAX_FORMATION_ROLES,
                    i = void 0;
                if (this.iHC) {
                    if (!(i = this.GetModel()
                            ?.FormationData) || 0 === i.length) return void(Log_1.Log.CheckError() && Log_1.Log
                        .Error("PinballBattle", 67, "角色编队加载失败", ["FormationData", i]));
                    s = i.length
                }
                ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(this
                .GetCreatureSpawnId(), exports.PINBALL_TEAM_PLAYER_ENTITY_KEY, void 0, this.RXC.ToUeTransform(),
                    t => {
                        t.IsA(UE.KSC_Shape2D_Entity_TeamPlayer.StaticClass()) && (this.lHC(t = t), this
                            .KscTeamPlayer = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .OnPinballEntityCreated, exports.PINBALL_TEAM_PLAYER_ENTITY_KEY))
                    }), this.Z9C.length = s, this.eHC.length = s;
                for (let e = this.tHC = 0; e < s; e++) {
                    let t = void 0,
                        r = void 0;
                    if (void 0 !== (t = this.iHC ? (r = i[e], ConfigManager_1.ConfigManager.PinballBattleConfig
                            .GetRoleConfig(r.Q6n)
                            ?.KscEntityId) : playerEntityKeys[e])) {
                        var a = this.GetCreatureSpawnId();
                        void 0 !== r && this.GetModel()
                            .SetRoleId2CreatureId(r.Q6n, a);
                        const o = e;
                        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(a, t, void 0,
                            this.ZGg.ToUeTransform(), t => {
                                if (t.IsA(UE.KSC_Shape2D_Entity_Player.StaticClass())) {
                                    var e = t,
                                        t = (r && this.hHC(e, r), this.eHC[o] = e, this.Z9C[o] = t.EntityId_,
                                            this.tHC += 1, this.SetPlayerEntityActive(e, !1), this.GetModel()
                                            .RoleTotalMap.get(r?.Q6n ?? 0));
                                    if (this.$yp(e, t, r?.Q6n ?? 0), this.tHC === s) {
                                        var i = UE.NewArray(UE.BuiltinInt);
                                        for (const a of this.Z9C) i.Add(a);
                                        this.QGg?.InitTeamPlayerEntityIds(i), EventSystem_1.EventSystem.Emit(
                                                EventDefine_1.EEventName.OnKscPlayerCreate), this.G5p = (0,
                                                puerts_1.toManualReleaseDelegate)(this.N5p), this.QGg
                                            ?.AssignWorldUpdateOnce(this.G5p)
                                    }
                                }
                            })
                    }
                }
            }
        }
        AddKscPlayerEntity() {
            this.oHC && this.InitKscPlayerEntities()
        }
        oFg() {
            var t = ModelManager_1.ModelManager.GameModeModel?.MapConfig.MapId ?? 0,
                t = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetWorldEntities(t);
            if (t) {
                var e = Vector_1.Vector.Create(),
                    i = Rotator_1.Rotator.Create();
                for (const r of t) {
                    var a = Transform_1.Transform.Create();
                    e.FromConfigVector(r.Location), e.AdditionEqual(this.JGg), e.Z = this.zGg, a.SetLocation(e), i
                        .Pitch = r.Rotation.X, i.Yaw = r.Rotation.Y, i.Roll = r.Rotation.Z, a.SetRotation(i
                            .Quaternion()), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                        .AddEntityDt(this.GetCreatureSpawnId(), r.KscEntityId, void 0, a.ToUeTransform(), this.eFg)
                }
            }
        }
        aHC() {
            this.J9C = !0, PinballBattleSubController.EnableSpineParallelUpdate ? UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "spine.Renderer.EnableParallelUpdate 1") : UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "spine.Renderer.EnableParallelUpdate 0"), PinballBattleSubController.EnableSpineShadow ? UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "ksc.Shape.SpineShadowEnable 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                    .GlobalData.World, "ksc.Shape.SpineShadowEnable 0"), this.lip(), this.Opp(), this
                .InitKscPlayerEntities()
        }
        nHC() {
            this.iHC = !0, this.InitKscPlayerEntities()
        }
        GetEntityTransform(t, e) {
            t.AdditionEqual(this.JGg), t.Z = this.zGg;
            var i = Transform_1.Transform.Create();
            return i.SetLocation(t), i.SetRotation(e.Quaternion()), i
        }
        GetPlayerEntityTransform() {
            return this.ZGg
        }
        OnAddKscBar(t) {
            var e = new PinballBattlePlayerBarController_1.PinballBattlePlayerBarController;
            e.Init(t, this.GetModel()), 0 === t.Side ? (this.XGg = t, this.a_p = e) : (this.YGg = t, this.h_p = e)
        }
        nFg(t) {
            var e, i, a = this.GetModel()
                .WorldConfigCache;
            a && ((e = Vector_1.Vector.Create(this.JGg))
                .X += a.CameraLocation.X, e.Y += a.CameraLocation.Y, e.Z += a.CameraLocation.Z, i = Rotator_1
                .Rotator.Create(a.CameraRotation.X, a.CameraRotation.Y, a.CameraRotation.Z), t = t ?? a
                .CameraFov, this.gwC = t, this.iQp(e, i, t))
        }
        OnInit() {
            super.OnInit(), Net_1.Net.Register(23083, this.F5p), Net_1.Net.Register(18093, this.LUC), Net_1.Net
                .Register(27193, this.bUC), Net_1.Net.Register(18857, this.btp), Net_1.Net.Register(21056, this
                .HLp), Net_1.Net.Register(19764, this.rXp), this.GetModel()
                .FirstWaveMonsterTracker.OnAllSpawned = () => {
                    this.FirstStartLaunch()
                }, this.GetModel()
                .CurWaveMachineTracker.OnAllSpawned = () => {
                    this.OnAllCurWaveMachineSpawned()
                }
        }
        OnClear() {
            super.OnClear(), Net_1.Net.UnRegister(23083), Net_1.Net.UnRegister(18093), Net_1.Net.UnRegister(27193),
                Net_1.Net.UnRegister(18857), Net_1.Net.UnRegister(21056), Net_1.Net.UnRegister(19764), this
                .GetModel()
                .FirstWaveMonsterTracker.OnAllSpawned = void 0, this.GetModel()
                .CurWaveMachineTracker.OnAllSpawned = void 0
        }
        X7p(t) {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.PinballController;
            switch (t) {
                case Protocol_1.Aki.Protocol.eDC.Proto_SettlePreSubmit_AllTeamDeadNoRevive:
                    this.RequestSettle();
                    break;
                case Protocol_1.Aki.Protocol.eDC.Proto_SettlePreSubmit_AllTeamDeadHaveRevive:
                    var i = {
                        ConfirmCallback: () => {
                            this.RequestTeamRevive()
                        },
                        CancelCallback: () => {
                            this.RequestSettle()
                        }
                    };
                    UiManager_1.UiManager.OpenView("PinballRevivePopupView", i);
                    break;
                case Protocol_1.Aki.Protocol.eDC.Proto_SettlePreSubmit_TimeZero:
                case Protocol_1.Aki.Protocol.eDC.Proto_SettlePreSubmit_WaveClear:
                    this.RequestSettle();
                    break;
                case Protocol_1.Aki.Protocol.eDC.Proto_InProgress_FirstStart:
                    e?.ShowLevelStartTips(this.GetModel()
                        .CurWave, this.GetModel()
                        .GetMaxWave());
                    break;
                case Protocol_1.Aki.Protocol.eDC.Proto_InProgress_AllTeamRevive:
                    this.QGg?.ReviveTeam(), this.hup = !0
            }
        }
        FirstStartLaunch() {
            this.ReadyLaunch(), this.hup = !0, this.cfp = !0, this.StartAutoLaunchTimer()
        }
        async ps0(e) {
            UiManager_1.UiManager.IsViewOpen("PinballBattlePauseView") && (this.Cs0 = new CustomPromise_1
                .CustomPromise, await this.Cs0?.Promise, this.Cs0 = void 0);
            const i = e.j7n,
                a = i.gG_,
                r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(a),
                s = new Map;
            let t = 0;
            for (const v of i.qAC) {
                var o = MathUtils_1.MathUtils.LongToNumber(v.nAs);
                t += o
            }
            var l = new Map;
            let n = 0;
            for (const d of i.qAC) {
                var h = this.GetModel()
                    .GetRoleContribution(d, t);
                n += h, s.set(d.Q6n, 0), l.set(d.Q6n, h)
            }
            if (0 < n)
                for (const c of i.qAC) {
                    var _ = (l.get(c.Q6n) ?? 0) / n;
                    s.set(c.Q6n, _)
                }
            let u = e.ulu;
            (u = 2 === r.Type ? !0 : u) && this.QGg?.SetVictory();
            this.GKp(u, () => {
                var t = {
                    LevelId: a,
                    LevelType: r.Type,
                    IsWin: u,
                    MostValuablePlayerRoleId: i.OAC,
                    Roles: s,
                    StarInfo: i.GAC.map(t => 0 !== t),
                    Score: ModelManager_1.ModelManager.PinballModel?.ActivityData?.GetLevelData(a)
                        ?.LevelScore ?? 0,
                    IsFirstPass: i.Ylg
                };
                UiManager_1.UiManager.OpenView("PinballSettleResultView", t, () => {
                    e.ulu && 0 < r.ShowRoleId && i.Ylg && 0 < i.SMs && UiManager_1.UiManager
                        .OpenView("PinballRoleGainView", {
                            RoleId: r.ShowRoleId
                        }), this.tQp()
                }), this.ClearGame()
            }), this.jLp()
        }
        async GKp(t, e) {
            ControllerHolder_1.ControllerHolder.ComicController.IsFadeBeforeHide && (this.qKp = new CustomPromise_1
                    .CustomPromise, EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnBlackFadeScreenFinish,
                        this.OKp), await this.qKp?.Promise, this.qKp = void 0), t ? ActivityControllerHolder_1
                .ActivityControllerHolder.PinballController?.ShowSuccessTips(e) : ActivityControllerHolder_1
                .ActivityControllerHolder.PinballController?.ShowFailureTips(e)
        }
        RequestGameDataSync() {
            var t;
            Time_1.Time.Now - this.Hx0 < GAME_SYNC_REJECT_TIME || (this.Hx0 = Time_1.Time.Now, (t = new Protocol_1
                    .Aki.Protocol.PAC)
                .YBs = this.GetModel()
                .GetPayloadData(), Net_1.Net.Call(23428, t, t => {
                    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log
                        .Warn("PinballBattle", 90, "战斗数据定时同步返回错误", ["errorCode", t.Q4n], ["messageId",
                            29177])
                }))
        }
        b5C() {
            this.L5C || (this.L5C = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                this.RequestGameDataSync()
            }, GAME_SYNC_INTERVAL))
        }
        w5C() {
            this.L5C && (TimerSystem_1.GameplayTimerSystem.Remove(this.L5C), this.L5C = void 0)
        }
        jLp() {
            this.w5C(), this.StopAutoLaunchTimer()
        }
        RequestTeamAllDie() {
            var t = new Protocol_1.Aki.Protocol.EAC;
            Net_1.Net.Call(29468, t, t => {
                t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 15224)
            })
        }
        RequestTeamRevive() {
            var t = new Protocol_1.Aki.Protocol.CAC;
            Net_1.Net.Call(16397, t, t => {
                t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 25763)
            })
        }
        RequestQuit() {
            this.jLp();
            var t = new Protocol_1.Aki.Protocol.TAC;
            t.YBs = this.GetModel()
                .GetPayloadData(), t.rYC = !0, Net_1.Net.Call(26252, t, t => {
                    t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(t.G9n, 15335)
                })
        }
        async Restart(t) {
            this.tQp();
            var e, i, a = new Protocol_1.Aki.Protocol.TAC,
                a = (a.YBs = this.GetModel()
                    .GetPayloadData(), a.rYC = !1, await Net_1.Net.CallAsync(26252, a));
            a && (a.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(a.G9n, 15335), e = (a = this.GetModel())
                .LevelId, (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e)) ? (i =
                    0 < i.TrailRole.length, PinballBattleSubController.RequestEnterInst(e, i ? [] : t || a
                        .FormationData.map(t => t.Q6n))) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "PinballBattle", 87, "Restart,关卡配置为空", ["levelId", e]))
        }
        RequestBonusFullWin() {
            this.jLp();
            var t = new Protocol_1.Aki.Protocol.LAC;
            t.YBs = this.GetModel()
                .GetPayloadData(), Net_1.Net.Call(17467, t, t => {
                    t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(t.G9n, 19938)
                })
        }
        RequestSettle() {
            this.jLp();
            var t = new Protocol_1.Aki.Protocol.vAC;
            t.YBs = this.GetModel()
                .GetPayloadData(), Net_1.Net.Call(29533, t, t => {
                    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 15561)
                })
        }
        lup() {
            var t = new Protocol_1.Aki.Protocol.zop;
            Net_1.Net.Call(15401, t, t => {
                t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 28517)
            })
        }
        static RequestEnterInst(e, i) {
            var a = Protocol_1.Aki.Protocol.$AC.create(),
                r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e);
            if (r) {
                for (const s of i)
                    if (!ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(s))
                    return void KscLog_1.KscLog.Error("Common", 90, KscEnv_1.KscEnv.KscWorld,
                            "[星弹奇游]副本进入请求异常：角色配置为空", ["roleId", s]);
                a.gG_ = e, a.jAC = i, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText
                    .$AC = a;
                let t = r.InstId;
                4 === r.Type && 0 < (i = ModelManager_1.ModelManager.PinballModel.ActivityData
                        .GetDailyRandomLevelId()) && (a = ConfigManager_1.ConfigManager.PinballConfig
                        .GetPinballLevelConfigById(i), t = a.InstId), ControllerHolder_1.ControllerHolder
                    .InstanceDungeonController.PrewarTeamFightRequest(t, [])
            } else KscLog_1.KscLog.Error("Common", 90, KscEnv_1.KscEnv.KscWorld, "[星弹奇游]副本进入请求异常：关卡配置为空", [
                "levelId", e
            ])
        }
        OnHandleHeadHpInfo(t) {
            var e = 4 === t.HeadUiType,
                i = 6 === t.HeadUiType;
            e || i ? (e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballEntityHpChanged, t),
                i && this.GetModel()
                .PinballBattleHeadStateManager?.UpdateHeadState(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "PinballBattle", 90, "未处理的KSC头部UI数据！EKSC_HeadUiType = " + t.HeadUiType)
        }
        OnHandlePlayerHeadHpInfo(t, e) {
            super.OnHandlePlayerHeadHpInfo(t, e), this.xem.OnPlayerHpChange(t), this.OnHandleHeadHpInfo(e)
        }
        async LoadHeadStateCurve() {
            const e = new CustomPromise_1.CustomPromise;
            var t = CommonParamById_1.configCommonParamById.GetStringConfig("HeadStateScaleCurvePath");
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
                t ? this.HeadStateScaleCurve = t : KscLog_1.KscLog.Error("Common", 17, KscEnv_1.KscEnv
                    .KscWorld, "LoadHeadStateCurve失败"), e.SetResult()
            }), e.Promise
        }
        async LoadHeadStateDynamicBatchActor() {
            this.HeadStateDynamicBatchActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(
                "UiItem_TowerDefenseHPDynamicBatch", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1
                .GlobalData.World, 100, "Ui.HeadStateUi")
        }
        async LoadHeadStateViewActor() {
            this.HeadStateViewActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(
                "UiItem_FlipperMonsterHP", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1.GlobalData
                .World, 100, "Ui.HeadStateUi")
        }
        OnInputTriggerBar() {
            this.LaunchPhaseController?.IsActive() ? this.LaunchBall() : (this.XGg?.TriggerBar(), this.YGg
                ?.TriggerBar())
        }
        OnInputRebuildBounds() {
            var t = this.GetModel()
                .ShapeWorldBoundsDa;
            t && this.QGg?.RebuildWorldBounds(t)
        }
        OnInputResetPlayerPosition() {
            var t = this.QGg?.TeamPlayerEntities.Get(0);
            t && t.SetEntityTransformDebug(this.ZGg.ToUeTransformOld())
        }
        OnInputUseSkill(t, e = 0) {
            if (t < this.eHC.length) {
                t = this.eHC[t];
                if (t && t.IsPlayerAlive) return t.UseSkill(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnPinballRoleUseSkill, this.GetModel()
                    .GetRoleIdByEntityId(t.EntityId_) ?? 0), !0
            }
            return !1
        }
        OnInputUseTeamSkill(t) {
            this.KscTeamPlayer && this.KscTeamPlayer.UseSkill(t, !0)
        }
        GetCreatureSpawnId() {
            return this.jCC += 1, this.jCC
        }
        V5p(t, e) {
            var i = this.GetModel(),
                a = t.GetSkillComp()
                .AttrSet_.Attrs_,
                r = i.GetDefaultAttrs(a),
                s = i.RoleBornBuffsMap.get(e.Q6n);
            if (s)
                for (const C of s) {
                    var o = i.LoadedBuffDaMap.get(C);
                    o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "添加角色初始Buff", ["buffId",
                        C], ["buffDa", o]), t.ApplyBuffSelf(o))
                }
            s = i.TeamBuffList;
            if (s)
                for (const f of s) {
                    var l = i.LoadedBuffDaMap.get(f);
                    l && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "添加角色初始TeamBuff", [
                        "buffId", f
                    ], ["buffDa", l]), t.ApplyBuffSelf(l))
                }
            var n = new Map;
            this.GetModel()
                .GetRoleBornAttrs(e, n);
            for (let t = 0; t < a.Num(); t++) {
                var h = a.GetKey(t),
                    _ = (a.Get(h) ?? 0) - (r.get(h) ?? 0);
                0 != _ && n.set(h, (n.get(h) ?? 0) + _)
            }
            var u, v, d, c, s = n.get(2) ?? 0;
            0 < s && (u = n.get(52) ?? 0, v = n.get(56) ?? 0, s = Math.ceil(s * (1 + u * KscSubControllerBase_1
                .DIVIDED_TEN_THOUSAND) + v), n.set(2, s), n.set(3, s), n.set(13, s));
            for ([d, c] of n) t.SetAttr(d, c);
            this.GetModel()
                .SetRoleBaseAttrsRecord(e, n)
        }
        SpawnEntityById(t, e, i, a) {
            const r = ConfigManager_1.ConfigManager.PinballBattleConfig.GetCreatureConfigById(e);
            if (!r) return KscLog_1.KscLog.Error("Common", 67, KscEnv_1.KscEnv.KscWorld, "[弹球玩法]实体配置不存在", [
                "creatureConfig", r
            ]), !1;
            var s, o, e = r.KscEntityId,
                l = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetEntityPathById(e);
            if (!l) return KscLog_1.KscLog.Error("Common", 67, KscEnv_1.KscEnv.KscWorld, "[弹球玩法]实体资产路径不存在", [
                "simpleCombatId", e
            ]), !1;
            let n = void 0;
            return a && 0 < r.SummonLifeInherit && (o = (this.GetModel()
                    .KscEntities.get(a)
                    ?.KscEntity)
                ?.GetSkillComp()
                ?.AttrSet_?.Attrs_) && (n = {}, o = o.Get(2) ?? 0, s = r.SummonLifeInherit *
                KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, 0 < (o = Math.ceil(o * s))) && (n[2] = o, n[3] = o,
                n[13] = o), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                CreatureId: t,
                SimpleCombatId: e,
                AssetPath: l,
                PropertyId: r.AttrId,
                Transform: i,
                Buffs: KscUtil_1.KscUtil.ToBuffParam(r.BornBuff),
                AttributeMap: n,
                FinishCallback: t => {
                    var e;
                    a && r.SummonBuffId && (e = this.GetModel()
                            .LoadedBuffDaMap.get(r.SummonBuffId)) && t.ApplyBuffByOther(e, a), this
                        .SetSpineCompTickEnabled(t, !0)
                }
            }), !0
        }
        AdjustCameraFovByScreenHeight(t) {
            var e, i, a = Global_1.Global.CharacterController;
            return a ? (e = (0, puerts_1.$ref)(void 0), i = (0, puerts_1.$ref)(void 0), a.GetViewportSize(e, i), a =
                (0, puerts_1.$unref)(e) / (0, puerts_1.$unref)(i), e = MathCommon_1.MathCommon.DegreeToRadian(
                t), i = 2 * Math.atan(BASE_ASPECT_RATIO / a * Math.tan(e / 2)), a = MathCommon_1.MathCommon
                .RadianToDegree(i), Math.max(t, a)) : t
        }
        tUC() {
            var t = UE.NewArray(UE.Actor),
                e = (0, puerts_1.$ref)(t);
            UE.GameplayStatics.GetAllActorsOfClassWithTag(GlobalData_1.GlobalData.World, UE.StaticMeshActor
                .StaticClass(), FNameUtil_1.FNameUtil.GetDynamicFName(SCENE_BG_ACTOR_TAG), e), (t = (0, puerts_1
                .$unref)(e)) && (t = (e = t.Get(0)
                    .StaticMeshComponent)
                .GetMaterial(0), e = e?.CreateDynamicMaterialInstance(0, t), this.eUC = e, 0 !== (t =
                    ModelManager_1.ModelManager.PinballModel.CurLevelId)) && (e = ConfigManager_1.ConfigManager
                .PinballConfig?.GetPinballLevelConfigById(t)) && this.iUC(e.LevelBg)
        }
        iUC(t) {
            "" !== t && (t = ResourceSystem_1.ResourceSystem.Load(t, UE.Texture), this.eUC
                ?.SetTextureParameterValue(FNameUtil_1.FNameUtil.GetDynamicFName(BG_MAT_TEX_PARAM_NAME), t))
        }
        C8C() {
            var t;
            this.QGg && (t = this.QGg.GetWorldAttr(7), this.GetModel()
                ?.SetCombo(t))
        }
        Xdp() {
            var t;
            this.QGg && (this.Qdp || (this.Qdp = UE.NewMap(UE.BuiltinInt, UE.BuiltinInt)), t = (0, puerts_1.$ref)(
                    this.Qdp), this.QGg.GetDamageInfo(t), t = (0, puerts_1.$unref)(t), this.GetModel()
                .UpdateDamageInfo(t))
        }
        CreateLaunchController() {
            var t = Vector_1.Vector.Create(this.JGg),
                e = (t.Z = this.zGg, t.Y += this.GetModel()
                    ?.WorldConfigCache?.LaunchSplineYOffset ?? 0, this.qJC?.Show(), this.qJC.GetRootActor());
            e.D_K2_SetActorLocation(t.ToUeVector(), !1, void 0, !1), this.LaunchPhaseController =
                new PinballBattleLaunchPhaseController_1.PinballBattleLaunchPhaseController, this
                .LaunchPhaseController.SetupSplineMotion(e, LAUNCH_WAY_SPLINE_ID, this.BJC, this.kJC)
        }
        ReadyLaunch() {
            this.SetAllPlayerEntityActive(!1), this.LaunchPhaseController?.StartSplineMotion()
        }
        LaunchBall() {
            if (this.LaunchPhaseController?.IsActive()) {
                var t = this.QGg?.TeamPlayerEntities.Get(0);
                if (t) {
                    this.SetAllPlayerEntityActive(!0);
                    var e = this.LaunchPhaseController.GetCurrentActorPosition(),
                        i = this.LaunchPhaseController.GetCurrentAngle(),
                        a = this.GetModel()
                        .ShapeWorldDa?.LaunchSpeed ?? 0,
                        t = t.GetMoveComponent();
                    const r = Transform_1.Transform.Create();
                    r.SetLocation(e), this.eHC.forEach(t => {
                        t.IsPlayerAlive && t.SetTransformByWorld(r.ToUeTransform())
                    });
                    e = new UE.Vector2D(0, 1)
                        .GetRotated(i);
                    t.Launch(a, e), this.LaunchPhaseController.StopSplineMotion(), this.hup && (this.hup = !1, this
                        .lup()), this.cfp && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnPinballFirstLaunch), this.cfp = !1, this.StopAutoLaunchTimer()
                }
            }
        }
        SetAllPlayerEntityActive(e, i = !0) {
            this.eHC.forEach(t => {
                this.SetPlayerEntityActive(t, e, i)
            })
        }
        SetPlayerEntityActive(t, e, i = !0) {
            i && !t.IsPlayerAlive || (t.SetEntityActive(e), t.SetActorHiddenInGame(!e), e) || t.SetLocationByWorld(
                entityHidePosition)
        }
        async FJC(t) {
            const e = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
                e.SetResult(t)
            }), e.Promise
        }
        lip() {
            var t = Transform_1.Transform.Create(this.RXC.ToUeTransform()),
                e = this.GetModel()
                .WorldConfigCache;
            let i = 0,
                a = 1;
            e && (t.GetLocation()
                    .Y += e.FeverBarYOffset, 1 < e.FeverBarDissolveRange.length) && (i = e.FeverBarDissolveRange[0],
                    a = e.FeverBarDissolveRange[1]), this.hip = ActorSystem_1.ActorSystem.Spawn(UE.BP_Fever_Bar_C
                    .StaticClass(), t.ToUeTransform(), void 0), this.s_p = new PinballBattleFeverBarController_1
                .PinballBattleFeverBarController, this.s_p.Init(this.hip, i, a, this.A1p)
        }
        Opp() {
            this.kpp && (this.qpp = new PinballBattleLaunchDirectionController_1
                .PinballBattleLaunchDirectionController, this.qpp.Init(this.kpp))
        }
        BindBossSkillStateChangeDelegate(t) {
            this.ClearBossSkillStateChangeDelegate(), this.Fyp = (0, puerts_1.toManualReleaseDelegate)(this
                .OnBossSkillStateChange), t.AssignSkillStateChange(this.Fyp)
        }
        ClearBossSkillStateChangeDelegate() {
            this.Fyp && ((0, puerts_1.releaseManualReleaseDelegate)(this.OnBossSkillStateChange), this.Fyp = void 0)
        }
        Vyp() {
            this.Gyp.forEach(t => {
                (0, puerts_1.releaseManualReleaseDelegate)(t)
            }), this.Oyp.forEach(t => {
                (0, puerts_1.releaseManualReleaseDelegate)(t)
            }), this.Gyp.length = 0, this.Oyp.length = 0, this.ClearBossSkillStateChangeDelegate()
        }
        $yp(e, i, a) {
            var t = (t, e) => {
                    1 === e && (t === DASH_SKILL_INDEX ? (this.GetModel()
                            .DashTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90,
                                "[弹球战斗统计] 冲刺次数增加", ["当前值", this.GetModel()
                                    .DashTimes
                                ])) : t === MAIN_SKILL_INDEX && (i.SkillTimes++, Log_1.Log.CheckDebug()) &&
                        Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 技能次数增加", ["当前值", i.SkillTimes]))
                },
                r = (0, puerts_1.toManualReleaseDelegate)(t),
                t = (this.Gyp.push(t), e.AssignSkillStateChange(r), t => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleStateChange, this
                        .GetModel()
                        .GetRoleIdByEntityId(e.EntityId_) ?? 0, t), t ? (i.ReviveTimes++, Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 复活次数增加 当前值" + i
                            .ReviveTimes), this.j5p(e, a)) : (i.DieTimes++, Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("PinballBattle", 90, "[弹球战斗统计] 死亡次数增加 当前值" + i.DieTimes), this.j5p(e, a,
                            1))
                }),
                r = (0, puerts_1.toManualReleaseDelegate)(t);
            this.Oyp.push(t), e.AssignPlayerStateChange(r)
        }
        Hyp() {
            if (this.QGg) {
                this.qyp || (this.qyp = UE.NewArray(UE.KSC_Shape2D_DamageTotalInfo));
                var t = (0, puerts_1.$ref)(this.qyp),
                    e = (this.QGg.GetDamageTotalInfo(t), (0, puerts_1.$unref)(t));
                for (let t = 0; t < e.Num(); t++) {
                    var i = e.Get(t);
                    this.Wyp(i)
                }
            }
        }
        Wyp(t) {
            var e = t.SourceEntityId,
                i = t.TargetEntityId,
                a = t.DamageId,
                t = t.DamageValue,
                r = this.QGg.DA_Shape2D_World.CollisionDamageId0;
            let s = this.GetModel()
                .RoleTotalMap.get(this.GetModel()
                    .GetRoleIdByEntityId(e) ?? 0);
            e === i && void 0 !== s ? (s.DropCostHp += t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle",
                90, "[弹球战斗统计] 掉落陷阱伤害增加 当前值" + s.DropCostHp + "变化值" + t)) : (void 0 !== s && (BigInt(a) === r ? (
                    this.GetModel()
                    .AttackTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90,
                        "[弹球战斗统计] 普通攻击次数增加 当前值" + this.GetModel()
                        .AttackTimes)) : (this.GetModel()
                    .FullEnergyTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90,
                        "[弹球战斗统计] 满能量攻击次数增加 当前值" + this.GetModel()
                        .FullEnergyTimes))), void 0 !== (s = this.GetModel()
                    .RoleTotalMap.get(this.GetModel()
                        .GetRoleIdByEntityId(i) ?? 0)) && (s.HitCostHp += t, Log_1.Log.CheckDebug()) && Log_1
                .Log.Debug("PinballBattle", 90, "[弹球战斗统计] 怪物攻击伤害增加 当前值" + s.HitCostHp + "变化值" + t))
        }
        StartAutoLaunchTimer() {
            this.Nyp || (this.Nyp = TimerSystem_1.FlowTimeTimerSystem.Delay(() => {
                    this.LaunchBall()
                }, this.GetModel()
                .WorldConfigCache.ForceLaunchTime))
        }
        StopAutoLaunchTimer() {
            this.Nyp && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.Nyp), this.Nyp = void 0)
        }
        jyp(t) {
            t = this.GetModel()
                .GetEntity(t);
            if (850005 === t?.EntityType) {
                t = t.ConfigId, t = ConfigManager_1.ConfigManager.PinballBattleConfig
                    ?.GetCommonItemConfigByConfigId(t);
                if (t) {
                    t = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetDeathrattleConfig(t.Deathrattle);
                    if (t && t.Type === DEATHRATTLE_ADD_BUFF_TYPE)
                        for (const i of t.BuffIdList) {
                            var e = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetEffectConfig(i);
                            if (e) switch (e.Type) {
                                case EFFECT_TYPE_ALLY:
                                    this.Kyp(e.Param1);
                                    break;
                                case EFFECT_TYPE_ENEMY:
                                    this.Qyp(e)
                            }
                        }
                }
            }
        }
        Kyp(t) {
            for (const e of this.Xyp(t))
                for (const i of this.eHC) ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                    .ModifyBuffAsync(i.EntityId_, !0, Number(e))
        }
        Qyp(t) {
            var e = [],
                i = (this.GetModel()
                    .GetAllEntities(e), this.Xyp(t.Param2)),
                a = this.Xyp(t.Param1);
            for (const l of e)
                if (850001 === l.EntityType) {
                    var r = this.GetModel()
                        .GetLogicProxy(l.Uid);
                    if (r) {
                        var s = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterConfigById(l
                        .ConfigId);
                        if (s) {
                            var o = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterTypeConfigById(s
                                .MonsterType);
                            if (o) {
                                if (i.includes(o.RiskType))
                                    for (const n of a) ControllerHolder_1.ControllerHolder
                                        .KuroSimpleCombatController.ModifyBuffAsync(r, !0, Number(n))
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
                                `获取怪物类型配置失败！ConfigId: ${l.ConfigId}, MonsterTypeId: ` + s.MonsterType)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
                            "获取怪物配置失败！ConfigId: " + l.ConfigId)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90,
                        `获取怪物实体Id失败！ConfigId: ${l.ConfigId}, Uid: ` + l.Uid)
                }
        }
        Xyp(t) {
            t = t.replace(/\[|\]/g, "")
                .trim();
            return t ? t.split(",")
                .map(t => Number(t.trim())) : []
        }
        AddRoleChargeMaxEffectBuff(t) {
            t = this.GetModel()
                .GetKscEntityByRoleId(t)
                ?.KscEntity;
            t && t.IsPlayerAlive && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t
                .EntityId_, !0, this.GetModel()
                .WorldConfigCache.RoleChargeMaxBuffId)
        }
        RemoveRoleChargeMaxEffectBuff(t) {
            t = this.GetModel()
                .GetKscEntityByRoleId(t)
                ?.KscEntity;
            t && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t.EntityId_, !1,
                this.GetModel()
                .WorldConfigCache.RoleChargeMaxBuffId)
        }
        j5p(t, e, i) {
            var a = this.GetModel()
                .GetRoleSlotIndex(e),
                r = this.GetModel()
                .FormationData?.length ?? 0;
            if (void 0 !== a && r) {
                var s = t.K2_GetComponentsByClass(UE.SpineSkeletonRendererComponent.StaticClass()),
                    o = s.Num();
                for (let t = 0; t < o; t++) {
                    var l = s.Get(t),
                        n = i ?? 2 * (r - a) + 1;
                    "SpineShadow" === l.GetName() ? l.SetTranslucentSortPriority(n - 1) : l
                        .SetTranslucentSortPriority(n)
                }
            }
        }
        HasAnyPlayerUseSkill() {
            for (const t of this.eHC) {
                var e = t.SkillComp_?.Skills_;
                if (e && 0 < e.Num())
                    for (let t = 0; t < e.Num(); t++) {
                        var i = e.Get(t)
                            .SkillState_;
                        if (0 !== i && 4 !== i && 5 !== i && 6 !== i) return !0
                    }
            }
            return !1
        }
        IsInDashCd() {
            var t = this.QGg?.CurrentPlayer;
            return !(!t || !(t = t.SkillComp_?.Skills_) || t.Num() <= DASH_SKILL_INDEX || 0 === t.Get(
                    DASH_SKILL_INDEX)
                .SkillState_)
        }
        GetDashNeedCost() {
            var t = this.QGg?.CurrentPlayer;
            if (t) {
                t = t.SkillComp_?.Skills_;
                if (t && !(t.Num() <= DASH_SKILL_INDEX)) return t.Get(DASH_SKILL_INDEX)
                    .DaSkill_?.CustomCostValue
            }
        }
        iQp(t, e, i) {
            this.eQp || (this.eQp = !0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                ?.PlayerComponent?.EnterFixSceneSubCamera(t, e, i, 0, 0, 1))
        }
        tQp() {
            this.eQp && (this.eQp = !1, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                ?.PlayerComponent?.ExitFixSceneSubCamera())
        }
        Qt0() {
            var t = ModelManager_1.ModelManager.BulletModel?.GetKuroBulletWorld();
            if (t)
                for (const e of this.GetModel()
                        .KscEntities.values()) e.KscEntity && t.DestroyAllBulletsByOwner(e.KscEntity)
        }
        SetSpineCompTickEnabled(t, e) {
            var i = t.GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass()),
                i = (i && i.IsValid() && (i.SetComponentTickEnabled(e), e) && i.SetTickableWhenPaused(!1), t
                    .GetComponentByClass(UE.SpineSkeletonRendererComponent.StaticClass()));
            i && i.IsValid() && (i.SetComponentTickEnabled(e), e) && i.SetTickableWhenPaused(!1)
        }
        OnAllCurWaveMachineSpawned() {
            this.GetModel()
                .CurWaveMachineTracker.SpawnedEntities.forEach(t => {
                    var e = t.GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass());
                    e && e.IsValid() && t.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName("SyncAnim")) && e
                        .SetAnimation(0, "Stand01", !0)
                })
        }
        ClearGame(t = !1) {
            this.Qt0(), this.QGg?.SetGameEnd(), this.eHC.forEach(t => {
                t.SetEntityActive(!1)
            }), this.EYc.PreReset(), t && this.tQp()
        }
    }(exports.PinballBattleSubController = PinballBattleSubController)
    .L1r = Stats_1.Stat.Create("PinballBattleSubController.Update"), PinballBattleSubController
    .EnableSpineParallelUpdate = !1, PinballBattleSubController.EnableSpineShadow = !0;
//# sourceMappingURL=PinballBattleSubController.js.map
