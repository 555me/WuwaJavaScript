"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleSubController = exports.PINBALL_TEAM_PLAYER_ENTITY_KEY = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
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
    PinballBattleLaunchDirectionItem_1 = require("../../Module/GameMainView/PinballBattle/ChildPanel/Battle/PinballBattleLaunchDirectionItem"),
    LguiUtil_1 = require("../../Module/Util/LguiUtil"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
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
    LAUNCH_WAY_SPLINE_ID = 31985e4,
    entityHidePosition = new UE.VectorDouble(0, 0, 0),
    FORCE_SHOW_CURSOR_TAG = "PinballBattleInstanceForceShowCursor",
    DASH_SKILL_INDEX = 1,
    DEATHRATTLE_ADD_BUFF_TYPE = 2,
    EFFECT_TYPE_ALLY = 1,
    EFFECT_TYPE_ENEMY = 2;
class PinballBattleSubController extends KscSubControllerBase_1.KscSubControllerBase {
    constructor() {
        super(...arguments), this.xem = new PinballBattlePlayerHpHandle_1.PinballBattlePlayerHpHandle, this.EYc = new PinballBattleEntityRedirectFilter_1.PinballBattleEntityRedirectFilter, this.pmC = 0, this.QGg = void 0, this.XGg = void 0, this.YGg = void 0, this.UQC = void 0, this.tip = void 0, this.iip = void 0, this.rip = void 0, this.zGg = 0, this.JGg = Vector_1.Vector.Create(), this.SHC = Transform_1.Transform.Create(), this.ZGg = Transform_1.Transform.Create(), this.qne = Vector_1.Vector.Create(), this.g5C = !1, this.KscTeamPlayer = void 0, this.f5C = [], this.C5C = [], this.p5C = 0, this.v5C = !1, this.y5C = !1, this.oip = !1, this.nip = void 0, this.sip = void 0, this.aip = !1, this.$LC = 0, this.hwC = void 0, this.gqC = void 0, this.MWC = void 0, this.EWC = void 0, this.IWC = void 0, this.hip = void 0, this.lip = void 0, this.Nrp = !1, this.eFg = t => {
            t.IsA(UE.KSC_Shape2D_Entity_Bar.StaticClass()) && this.OnAddKscBar(t)
        }, this.Vrp = t => {
            var t = t.AEs,
                t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWaveConfigById(t);
            t && (this.GetModel().CurWave = t.Wave, 1 !== t.Wave) && (t = UiManager_1.UiManager.GetViewByName("CommonGameMainView")) && t.OpenParam?.BattlePanel?.PlayCutSceneAnimation()
        }, this.VQC = t => {
            var e = t.wLC,
                i = this.GetModel();
            for (let t = 0; t < e.length; t++) i.StarInfo[t] = e[t]
        }, this.BwC = t => {
            var e, i, r = t.MLC,
                s = this.GetModel();
            (s.GameState = r) === Protocol_1.Aki.Protocol.HLC._2s ? (e = t.ELC, s.LevelId = e.gG_, s.UsedReviveTime = e.TLC, s.MaxReviveTime = e.Sec, s.SetFormationData(e.RLC), s.MonsterAttrRate.set(7, e.rXC[0] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), s.MonsterAttrRate.set(10, e.rXC[1] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), s.MonsterAttrRate.set(3, e.rXC[2] * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND), 2 === (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(s.LevelId)).Type && s.SetLevelScoreTargetList(Array.from(i.ScoreLevelReward.keys())), s.SetLevelConfig(i), s.TeamBuffList = e.nrp, this.M5C()) : r === Protocol_1.Aki.Protocol.HLC.Proto_SettlePreSubmit && (i = t.ILC, s.UsedReviveTime = i.TLC, s.MaxReviveTime = i.Sec), r === Protocol_1.Aki.Protocol.HLC._2s ? this.fqC() : this.Hrp();
            const o = ActivityControllerHolder_1.ActivityControllerHolder.PinballController;
            switch (t.Qaf) {
                case Protocol_1.Aki.Protocol.jLC.Proto_SettlePreSubmit_AllTeamDeadNoRevive:
                    o?.ShowFailureTips(() => {
                        this.RequestSettle()
                    });
                    break;
                case Protocol_1.Aki.Protocol.jLC.Proto_SettlePreSubmit_AllTeamDeadHaveRevive:
                    var a = {
                        ConfirmCallback: () => {
                            this.RequestTeamRevive()
                        },
                        CancelCallback: () => {
                            o?.ShowFailureTips(() => {
                                this.RequestSettle()
                            })
                        }
                    };
                    UiManager_1.UiManager.OpenView("PinballRevivePopupView", a);
                    break;
                case Protocol_1.Aki.Protocol.jLC.Proto_SettlePreSubmit_TimeZero:
                    o?.ShowFailureTips(() => {
                        this.RequestSettle()
                    });
                    break;
                case Protocol_1.Aki.Protocol.jLC.Proto_SettlePreSubmit_WaveClear:
                    o?.ShowSuccessTips(() => {
                        this.RequestSettle()
                    });
                    break;
                case Protocol_1.Aki.Protocol.jLC.Proto_InProgress_FirstStart:
                    o?.ShowLevelStartTips(this.GetModel().CurWave, this.GetModel().GetMaxWave(), () => {
                        this.ReadyLaunch(), this.oip = !0, this.aip = !0, this.StartAutoLaunchTimer()
                    });
                    break;
                case Protocol_1.Aki.Protocol.jLC.Proto_InProgress_AllTeamRevive:
                    this.QGg?.ReviveTeam(), this.oip = !0
            }
        }, this.kwC = t => {
            var e = t.j7n,
                i = e.gG_,
                r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i),
                s = new Map;
            let o = 0;
            for (const h of e.LLC) {
                var a = MathUtils_1.MathUtils.LongToNumber(h.nAs);
                o += a, s.set(h.Q6n, 0)
            }
            if (0 < o)
                for (const _ of e.LLC) {
                    var l = MathUtils_1.MathUtils.LongToNumber(_.nAs) / o;
                    s.set(_.Q6n, l)
                }
            let n = t.ulu;
            2 === r.Type && (n = !0);
            i = {
                LevelId: i,
                LevelType: r.Type,
                IsWin: n,
                MostValuablePlayerRoleId: e.bLC,
                Roles: s,
                StarInfo: e.wLC.map(t => 0 !== t),
                Score: e.SMs,
                IsFirstPass: e.Ylg
            };
            t.ulu && 0 < r.ShowRoleId && e.Ylg && UiManager_1.UiManager.OpenView("PinballRoleGainView", {
                RoleId: r.ShowRoleId
            }), UiManager_1.UiManager.OpenView("PinballSettleResultView", i), this.Hrp()
        }, this.jrp = () => {
            this.Nrp || this.GetModel().CheckBonusFullWin() && (this.Nrp = !0, this.RequestBonusFullWin())
        }, this.vmC = (i, r, s) => {
            var t = r.Num();
            for (let e = 0; e < t; e++) {
                var o = r.Get(e);
                let t = void 0;
                t = o.IsUseAbsoluteTrans ? UE.KismetMathLibrary.D_ComposeTransforms(o.EntityTrans, this.SHC.ToUeTransform()) : UE.KismetMathLibrary.D_ComposeTransforms(o.EntityTrans, i), this.SpawnEntityById(this.GetCreatureSpawnId(), o.EntityId, t, s)
            }
        }, this.TXC = () => {
            this.ReadyLaunch()
        }, this.RXC = () => {
            this.RequestTeamAllDie()
        }, this.ZTC = 0, this.eRC = () => {
            var t, e = ControllerHolder_1.ControllerHolder.CameraController.SceneCamera?.DisplayComponent?.CurSceneSubCamera?.Camera?.GetCineCameraComponent();
            e && (t = this.AdjustCameraFovByScreenHeight(this.ZTC), e.SetFieldOfView(t))
        }, this.LaunchPhaseController = void 0, this._ip = [], this.uip = [], this.cip = void 0, this.OnBossSkillStateChange = (t, e) => {
            1 === e && (this.GetModel().BossSkillTimes++, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] Boss 技能释放次数增加 当前值" + this.GetModel().BossSkillTimes)
        }, this.dip = void 0
    }
    get S5C() {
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
        t.AtkDamageId = 331, t.SpecialElement1DamageId = 331, t.SpecialElement2DamageId = 332, t.SpecialElement3DamageId = 333, t.SpecialElement4DamageId = 334, t.SpecialElement5DamageId = 335, t.CureDamageId = 336, t.ShieldDamageId = 337, t.EnableCompactNumberFormat = !0, t.DamageFormatType = 1, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnInitMap")
    }
    OnMapLoaded() {
        this.InitBulletWorld(), this.dFd()
    }
    OnWorldDone() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnWorldDone"), this.xem.Init();
        var t = this.GetModel().KscPlayerHeadStateData;
        t && this.xem.OnPlayerHpChange(t), this.E5C(), this.FFC(), this.S5C && this.oFg(), this.nFg(), this.lwC(), this.eRC(), this.I5C(), this.$LC = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Kuro.KuroBloomEnable"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroBloomEnable 0"), InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.RegisterExtraRefreshData(FORCE_SHOW_CURSOR_TAG, {
            IsShowCursor: () => !0
        }), this.CreateLaunchController();
        const e = UE.NewArray(UE.BuiltinInt);
        ConfigManager_1.ConfigManager.PinballConfig?.GetPinballBroadcastBuffIdAll()?.forEach(t => {
            e.Add(t)
        }), this.QGg?.SetBroadcastBuffIdList(e)
    }
    OnWorldReset() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnWorldReset"), this.ClearBulletWorld(), this.XGg = void 0, this.YGg = void 0, this.iip?.Destroy(), this.rip?.Destroy(), this.iip = void 0, this.rip = void 0, this.tip?.Destroy(), this.tip = void 0, this.UQC?.K2_DestroyActor(), this.UQC = void 0, this.KscTeamPlayer = void 0, this.C5C.length = 0, this.mFd(), this.xem.Clear(), (this.nip = void 0, puerts_1.releaseManualReleaseDelegate)(this.vmC), (0, puerts_1.releaseManualReleaseDelegate)(this.TXC), (0, puerts_1.releaseManualReleaseDelegate)(this.RXC), this.mip(), this.QGg?.ClearDamageInfo(), this.QGg?.ClearDamageTotalInfo(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroBloomEnable " + this.$LC), this.Hrp(), this.y5C = !1, this.v5C = !1, this.g5C = !1, this.LaunchPhaseController?.Destroy(), this.LaunchPhaseController = void 0, this.IWC?.Destroy(), this.IWC = void 0, this.lip?.Destroy(), this.lip = void 0, this.hip?.Destroy(), this.hip = void 0, this.Nrp = !1, InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.UnRegisterExtraRefreshData(FORCE_SHOW_CURSOR_TAG)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged, this.eRC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballScoreChanged, this.jrp)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.eRC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballScoreChanged, this.jrp)
    }
    OnTick(t) {
        PinballBattleSubController.L1r.Start(), this.gip(), this.fip(), this.NFC(), this.iip?.Update(), this.rip?.Update(), this.LaunchPhaseController?.Tick(t), this.lip?.Update(this.XGg, this.YGg), PinballBattleSubController.L1r.Stop()
    }
    async PreloadAsync() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 67, "PinballBattleSubController OnPreload"), await super.PreloadAsync(), await Promise.all([this.LoadBulletDt(), this.LoadShapeWorldDa(), this.LoadShapeWorldBoundsDa(), this.LoadShapeMaterialDt(), this.LoadSummonBuffDa(), this.TWC(), this.RWC(), this.LoadFeverBarClass(), this.Cip()]);
        var t = ModelManager_1.ModelManager.GameModeModel?.BornLocation,
            t = (t && (this.JGg.FromConfigVector(t), this.SHC.SetLocation(this.JGg)), KscEnv_1.KscEnv.KscSubsystem?.GetKSCWorld()),
            e = (t && (t.SetWorldOrigin(this.JGg.ToUeVector()), (e = this.GetModel().ShapeWorldDa) && (t.SetShape2DWorldDA(e), this.qne.X = e.InitLocation.X + this.JGg.X, this.qne.Y = e.InitLocation.Y + this.JGg.Y), (e = this.GetModel().ShapeWorldBoundsDa) && (t.SetWorldBounds(e), this.zGg = e.GroundPositionZ + this.JGg.Z, this.qne.Z = this.zGg, this.SHC.GetLocation().Z = this.zGg), this.ZGg.SetLocation(this.qne), (e = this.GetModel().ShapeMaterialDt) && t.SetShapeMaterialDT(e), this.QGg = t), this.GetModel().BulletDataTable),
            i = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
        i && e && i.AddCommonBulletDataTable(e), t?.AssignKSCEntitySummon((0, puerts_1.toManualReleaseDelegate)(this.vmC)), t?.AssignRelaunchPlayer((0, puerts_1.toManualReleaseDelegate)(this.TXC)), t?.AssignTeamAllDead((0, puerts_1.toManualReleaseDelegate)(this.RXC))
    }
    async LoadBulletDt() {
        const e = new CustomPromise_1.CustomPromise,
            i = this.GetModel().GetBulletDtPath();
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.DataTable, t => {
            t?.IsValid() ? this.GetModel().BulletDataTable = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67, "加载子弹DT失败", ["Path", i]), e.SetResult(!0)
        }), await e.Promise
    }
    async LoadShapeWorldDa() {
        const e = new CustomPromise_1.CustomPromise,
            i = this.GetModel().GetWorldDaPath();
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KSC_DA_Shape2D_World, t => {
            t?.IsValid() ? this.GetModel().ShapeWorldDa = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67, "加载ShapeWorldDa失败", ["Path", i]), e.SetResult(!0)
        }), await e.Promise
    }
    async LoadShapeWorldBoundsDa() {
        const e = new CustomPromise_1.CustomPromise,
            i = this.GetModel().GetWorldBoundsDaPath();
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.KSC_DA_Shape2D_WorldBounds, t => {
            t?.IsValid() ? this.GetModel().ShapeWorldBoundsDa = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67, "加载ShapeWorldBoundsDa失败", ["Path", i]), e.SetResult(!0)
        }), await e.Promise
    }
    async LoadShapeMaterialDt() {
        const e = new CustomPromise_1.CustomPromise,
            i = this.GetModel().GetShapeMaterialDtPath();
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.DataTable, t => {
            t?.IsValid() ? this.GetModel().ShapeMaterialDt = t : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67, "加载ShapeMaterial失败", ["Path", i]), e.SetResult(!0)
        }), await e.Promise
    }
    async LoadSummonBuffDa() {
        var t, e = [],
            i = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllCreatureConfigs();
        if (i)
            for (const r of i) {
                const s = new CustomPromise_1.CustomPromise,
                    o = r.SummonBuffId;
                o && (t = KSCBuffById_1.configKSCBuffById.GetConfig(o)?.AssetPath) && (ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KSC_DA_Buff, t => {
                    t && this.GetModel().SummonBuffDaMap.set(o, t), s.SetResult(!0)
                }), e.push(s.Promise))
            }
        await Promise.all(e)
    }
    async TWC() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("LaunchBallSpeedCurve"),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("LaunchBallDegCurve"),
            [t, e] = await Promise.all([this.LWC(t), this.LWC(e)]);
        this.MWC = t, this.EWC = e
    }
    async RWC() {
        this.IWC = new UiPanelBase_1.UiPanelBase, await this.IWC.CreateByResourceIdAsync("UiItem_LaunchBall")
    }
    async LoadFeverBarClass() {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_Fever_Bar_C", () => {
            t.SetResult(!0)
        }), await t.Promise
    }
    async Cip() {
        this.hip = new PinballBattleLaunchDirectionItem_1.PinballBattleLaunchDirectionItem, await this.hip.CreateByResourceIdAsync("UiItem_LaunchBall")
    }
    OnEntityRemoved(t, e) {
        var i, r;
        this.GetModel().GetEntity(t.CreatureDataId) && (i = Protocol_1.Aki.Protocol.RWc.create(), (r = Protocol_1.Aki.Protocol.Gks.create()).X = t.Location.X, r.Y = t.Location.Y, r.Z = t.Location.Z, i.DJc = r, FNameUtil_1.FNameUtil.GetDynamicFName(t.ReasonName.toString()) !== KscData_1.KscEntityRemoveReason.Dead ? Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "移除星弹奇游实体失败: 未处理移除原因", ["creatureDataId", t.CreatureDataId], ["reasonName", t.ReasonName]) : (this.pip(t.CreatureDataId), (r = Protocol_1.Aki.Protocol.yep.create()).F4n = t.KillerId, i.vep = r, e[t.CreatureDataId] = i))
    }
    InitPropertyConfigs() {
        if (this.GetModel()) {
            var t = ConfigManager_1.ConfigManager.PinballBattleConfig.GetAllAttrConfigs();
            if (t)
                for (const e of t) this.GetModel().PinballPropertyConfigs.set(e.Id, e);
            this.GetModel().InitMonsterAttrConfigs()
        }
    }
    GetAttrsDefault(t) {
        var e = this.GetModel().PinballPropertyConfigs.get(t),
            i = new Map;
        return e ? (this.GetModel().GetCommonAttrs(i, e), i) : this.GetModel().PinballMonsterAttrConfigs.get(t) || i
    }
    InitDamageConfigs() {}
    FFC() {
        var t = this.QGg;
        if (t) {
            var e = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetAllDamageConfigs();
            if (e) {
                var i = t.DamageData;
                if (i && i.IsValid()) {
                    t.SetDamageHandler(UE.KSC_DamageHandler_WF.StaticClass());
                    var r = this.Model.DamageIds;
                    for (const o of e) {
                        var s = new UE.KSCDamage(o.Id, o.CalculateType, o.Element, o.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty, 0),
                            s = (r.set(o.Id, s), i.AddDamageData(o.Id, s), new UE.KSC_Shape2D_DamageEffect(1 === o.IsRecordedCombo, o.RecoverSkillEnergy, o.RecoverSprintEnergy, o.RecoverFeverEnergy, 1 === o.IsRecoverTeamSkillEnergy));
                        t.AddDamageEffectData(o.Id, s)
                    }
                } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld, "InitDamageIdConfig failed, No DamageData")
            } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld, "InitDamageConfigsNew failed, No Configs")
        } else KscLog_1.KscLog.Error("Load", 67, KscEnv_1.KscEnv.KscWorld, "InitDamageConfigsNew failed, No World")
    }
    InitEntityAndSkillDt() {
        KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld, this.GetModel().GetEntityDtPath(), this.GetModel().EntityDataDt)
    }
    E5C() {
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
    T5C(t, e) {
        var i, r, s = new Map;
        const o = new Set;
        this.GetModel().GetRoleAttrsAndBuffs(e, s, o);
        for ([i, r] of s) t.SetAttr(i, r);
        this.GetModel().TeamBuffList?.forEach(t => {
            o.add(t)
        });
        for (const a of o) ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t.EntityId_, !0, a)
    }
    R5C(t) {
        var e, i, r = new Map;
        this.GetModel().GetTeamAttrs(TEAM_PLAYER_ATTR_ID, r);
        for ([e, i] of r) t.SetAttr(e, i);
        this.tip?.BindAttr(t)
    }
    InitKscPlayerEntities() {
        if (this.g5C && (this.S5C || this.v5C) && !this.y5C) {
            this.y5C = !0;
            let o = MAX_FORMATION_ROLES,
                i = void 0;
            if (this.v5C) {
                if (!(i = this.GetModel()?.FormationData) || 0 === i.length) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 67, "角色编队加载失败", ["FormationData", i]));
                o = i.length
            }
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(this.GetCreatureSpawnId(), exports.PINBALL_TEAM_PLAYER_ENTITY_KEY, void 0, this.SHC.ToUeTransform(), t => {
                t.IsA(UE.KSC_Shape2D_Entity_TeamPlayer.StaticClass()) && (this.R5C(t = t), this.KscTeamPlayer = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballEntityCreated, exports.PINBALL_TEAM_PLAYER_ENTITY_KEY))
            }), this.f5C.length = o, this.C5C.length = o;
            for (let e = this.p5C = 0; e < o; e++) {
                let t = void 0,
                    s = void 0;
                if (void 0 !== (t = this.v5C ? (s = i[e], ConfigManager_1.ConfigManager.PinballBattleConfig.GetRoleConfig(s.Q6n)?.KscEntityId) : playerEntityKeys[e])) {
                    var r = this.GetCreatureSpawnId();
                    void 0 !== s && this.GetModel().SetRoleId2CreatureId(s.Q6n, r);
                    const a = e;
                    ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(r, t, void 0, this.ZGg.ToUeTransform(), t => {
                        t.IsA(UE.KSC_Shape2D_Entity_Player.StaticClass()) && (e = t, s && this.T5C(e, s), this.C5C[a] = e), this.f5C[a] = t.EntityId_, this.p5C += 1, this.SetPlayerEntityActive(t, !1);
                        var e = t,
                            t = this.GetModel().RoleTotalMap.get(s?.Q6n ?? 0);
                        if (this.vip(e, t), this.p5C === o) {
                            var i = UE.NewArray(UE.BuiltinInt);
                            for (const r of this.f5C) i.Add(r);
                            this.QGg?.InitTeamPlayerEntityIds(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKscPlayerCreate)
                        }
                    })
                }
            }
        }
    }
    AddKscPlayerEntity() {
        this.S5C && this.InitKscPlayerEntities()
    }
    oFg() {
        var t = ModelManager_1.ModelManager.GameModeModel?.MapConfig.MapId ?? 0,
            t = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetWorldEntities(t);
        if (t) {
            var e = Vector_1.Vector.Create(),
                i = Rotator_1.Rotator.Create();
            for (const s of t) {
                var r = Transform_1.Transform.Create();
                e.FromConfigVector(s.Location), e.AdditionEqual(this.JGg), e.Z = this.zGg, r.SetLocation(e), i.Pitch = s.Rotation.X, i.Yaw = s.Rotation.Y, i.Roll = s.Rotation.Z, r.SetRotation(i.Quaternion()), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(this.GetCreatureSpawnId(), s.KscEntityId, void 0, r.ToUeTransform(), this.eFg)
            }
        }
    }
    I5C() {
        this.g5C = !0, this.DQC(), this.yip(), this.InitKscPlayerEntities()
    }
    M5C() {
        this.v5C = !0, this.InitKscPlayerEntities()
    }
    GetEntityTransform(t, e) {
        t.AdditionEqual(this.JGg), t.Z = this.zGg;
        var i = Transform_1.Transform.Create();
        return i.SetLocation(t), i.SetRotation(e.Quaternion()), i
    }
    GetPlayerEntityTransform() {
        return this.ZGg
    }
    OnAddKscBar(t, e) {
        var i = new PinballBattlePlayerBarController_1.PinballBattlePlayerBarController;
        i.Init(t, this.GetModel(), e), 0 === t.Side ? (this.XGg = t, this.iip = i) : (this.YGg = t, this.rip = i)
    }
    nFg(t) {
        var e, i, r = this.GetModel().WorldConfigCache;
        r && ((e = Vector_1.Vector.Create(this.JGg)).X += r.CameraLocation.X, e.Y += r.CameraLocation.Y, e.Z += r.CameraLocation.Z, i = Rotator_1.Rotator.Create(r.CameraRotation.X, r.CameraRotation.Y, r.CameraRotation.Z), t = t ?? r.CameraFov, this.ZTC = t, ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(e, i, t, 0, 0, 1))
    }
    OnInit() {
        super.OnInit(), Net_1.Net.Register(20587, this.BwC), Net_1.Net.Register(25597, this.kwC), Net_1.Net.Register(24933, this.VQC), Net_1.Net.Register(23583, this.Vrp)
    }
    OnClear() {
        super.OnClear(), Net_1.Net.UnRegister(20587), Net_1.Net.UnRegister(25597), Net_1.Net.UnRegister(24933), Net_1.Net.UnRegister(23583)
    }
    RequestGameDataSync() {
        var t = new Protocol_1.Aki.Protocol.yLC;
        t.YBs = this.GetModel().GetPayloadData(), Net_1.Net.Call(19796, t, t => {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 23630)
        })
    }
    fqC() {
        this.gqC || (this.gqC = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.RequestGameDataSync()
        }, GAME_SYNC_INTERVAL))
    }
    CqC() {
        this.gqC && (TimerSystem_1.GameplayTimerSystem.Remove(this.gqC), this.gqC = void 0)
    }
    Hrp() {
        this.CqC(), this.StopAutoLaunchTimer()
    }
    RequestTeamAllDie() {
        var t = new Protocol_1.Aki.Protocol.dLC;
        Net_1.Net.Call(27441, t, t => {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 26050)
        })
    }
    RequestTeamRevive() {
        var t = new Protocol_1.Aki.Protocol.hLC;
        Net_1.Net.Call(16090, t, t => {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 27430)
        })
    }
    RequestQuit() {
        var t = new Protocol_1.Aki.Protocol.gLC;
        t.YBs = this.GetModel().GetPayloadData(), t.ijC = !0, Net_1.Net.Call(22674, t, t => {
            t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.G9n, 25851)
        })
    }
    async Restart(t) {
        var e, i, r = new Protocol_1.Aki.Protocol.gLC,
            r = (r.YBs = this.GetModel().GetPayloadData(), r.ijC = !1, await Net_1.Net.CallAsync(22674, r));
        r && (r.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 25851), e = (r = this.GetModel()).LevelId, (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e)) ? (i = 0 < i.TrailRole.length, PinballBattleSubController.RequestEnterInst(e, i ? [] : t || r.FormationData.map(t => t.Q6n))) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "Restart,关卡配置为空", ["levelId", e]))
    }
    RequestBonusFullWin() {
        var t = new Protocol_1.Aki.Protocol.CLC;
        t.YBs = this.GetModel().GetPayloadData(), Net_1.Net.Call(22293, t, t => {
            t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.G9n, 16602)
        })
    }
    RequestSettle() {
        var t = new Protocol_1.Aki.Protocol._LC;
        t.YBs = this.GetModel().GetPayloadData(), Net_1.Net.Call(19548, t, t => {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 18666)
        })
    }
    Sip() {
        var t = new Protocol_1.Aki.Protocol.wzC;
        Net_1.Net.Call(22683, t, t => {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 24029)
        })
    }
    static RequestEnterInst(e, i) {
        var r = Protocol_1.Aki.Protocol.BLC.create(),
            s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e);
        if (s) {
            for (const o of i)
                if (!ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(o)) return void KscLog_1.KscLog.Error("Common", 90, KscEnv_1.KscEnv.KscWorld, "[星弹奇游]副本进入请求异常：角色配置为空", ["roleId", o]);
            r.gG_ = e, r.xLC = i, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.BLC = r, ModelManager_1.ModelManager.PinballModel.CurLevelId = e;
            let t = s.InstId;
            4 === s.Type && 0 < (i = ModelManager_1.ModelManager.PinballModel.ActivityData.GetDailyRandomLevelId()) && (r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(i), t = r.InstId), ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(t, [])
        } else KscLog_1.KscLog.Error("Common", 90, KscEnv_1.KscEnv.KscWorld, "[星弹奇游]副本进入请求异常：关卡配置为空", ["levelId", e])
    }
    OnHandleHeadHpInfo(t) {
        var e = 4 === t.HeadUiType,
            i = 6 === t.HeadUiType;
        e || i ? (e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballEntityHpChanged, t), i && this.GetModel().PinballBattleHeadStateManager?.UpdateHeadState(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PinballBattle", 90, "未处理的KSC头部UI数据！EKSC_HeadUiType = " + t.HeadUiType)
    }
    OnHandlePlayerHeadHpInfo(t, e) {
        super.OnHandlePlayerHeadHpInfo(t, e), this.xem.OnPlayerHpChange(t), this.OnHandleHeadHpInfo(e)
    }
    async LoadHeadStateCurve() {
        const e = new CustomPromise_1.CustomPromise;
        var t = CommonParamById_1.configCommonParamById.GetStringConfig("HeadStateScaleCurvePath");
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
            t ? this.HeadStateScaleCurve = t : KscLog_1.KscLog.Error("Common", 17, KscEnv_1.KscEnv.KscWorld, "LoadHeadStateCurve失败"), e.SetResult()
        }), e.Promise
    }
    async LoadHeadStateDynamicBatchActor() {
        this.HeadStateDynamicBatchActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_TowerDefenseHPDynamicBatch", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1.GlobalData.World, 100, "Ui.HeadStateUi")
    }
    async LoadHeadStateViewActor() {
        this.HeadStateViewActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_FlipperMonsterHP", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1.GlobalData.World, 100, "Ui.HeadStateUi")
    }
    OnInputTriggerBar() {
        this.LaunchPhaseController?.IsActive() ? this.LaunchBall() : (this.XGg?.TriggerBar(), this.YGg?.TriggerBar())
    }
    OnInputRebuildBounds() {
        var t = this.GetModel().ShapeWorldBoundsDa;
        t && this.QGg?.RebuildWorldBounds(t)
    }
    OnInputResetPlayerPosition() {
        var t = this.QGg?.TeamPlayerEntities.Get(0);
        t && t.SetEntityTransformDebug(this.ZGg.ToUeTransformOld())
    }
    OnInputUseSkill(t, e = 0) {
        if (t < this.C5C.length) {
            t = this.C5C[t];
            if (t && t.IsPlayerAlive) return t.UseSkill(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballRoleUseSkill, this.GetModel().GetRoleIdByEntityId(t.EntityId_) ?? 0), !0
        }
        return !1
    }
    OnInputUseTeamSkill(t) {
        this.KscTeamPlayer && this.KscTeamPlayer.UseSkill(t, !0)
    }
    GetCreatureSpawnId() {
        return this.pmC += 1, this.pmC
    }
    SpawnEntityById(t, e, i, r) {
        const s = ConfigManager_1.ConfigManager.PinballBattleConfig.GetCreatureConfigById(e);
        var o;
        return s ? (e = s.KscEntityId, (o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetEntityPathById(e)) ? (ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
            CreatureId: t,
            SimpleCombatId: e,
            AssetPath: o,
            PropertyId: s.AttrId,
            Transform: i,
            Buffs: KscUtil_1.KscUtil.ToBuffParam(s.BornBuff),
            FinishCallback: t => {
                var e;
                r && s.SummonBuffId && (e = this.GetModel().SummonBuffDaMap.get(s.SummonBuffId)) && t.ApplyBuffByOther(e, r)
            }
        }), !0) : (KscLog_1.KscLog.Error("Common", 67, KscEnv_1.KscEnv.KscWorld, "[弹球玩法]实体资产路径不存在", ["simpleCombatId", e]), !1)) : (KscLog_1.KscLog.Error("Common", 67, KscEnv_1.KscEnv.KscWorld, "[弹球玩法]实体配置不存在", ["creatureConfig", s]), !1)
    }
    AdjustCameraFovByScreenHeight(t) {
        var e, i, r = Global_1.Global.CharacterController;
        return r ? (e = (0, puerts_1.$ref)(void 0), i = (0, puerts_1.$ref)(void 0), r.GetViewportSize(e, i), r = (0, puerts_1.$unref)(e) / (0, puerts_1.$unref)(i), e = MathCommon_1.MathCommon.DegreeToRadian(t), i = 2 * Math.atan(BASE_ASPECT_RATIO / r * Math.tan(e / 2)), r = MathCommon_1.MathCommon.RadianToDegree(i), Math.max(t, r)) : t
    }
    lwC() {
        var t = UE.NewArray(UE.Actor),
            e = (0, puerts_1.$ref)(t);
        UE.GameplayStatics.GetAllActorsOfClassWithTag(GlobalData_1.GlobalData.World, UE.StaticMeshActor.StaticClass(), FNameUtil_1.FNameUtil.GetDynamicFName(SCENE_BG_ACTOR_TAG), e), (t = (0, puerts_1.$unref)(e)) && (t = (e = t.Get(0).StaticMeshComponent).GetMaterial(0), e = e?.CreateDynamicMaterialInstance(0, t), this.hwC = e, 0 !== (t = ModelManager_1.ModelManager.PinballModel.CurLevelId)) && (e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t)) && this._wC(e.LevelBg)
    }
    _wC(t) {
        "" !== t && (t = ResourceSystem_1.ResourceSystem.Load(t, UE.Texture), this.hwC?.SetTextureParameterValue(FNameUtil_1.FNameUtil.GetDynamicFName(BG_MAT_TEX_PARAM_NAME), t))
    }
    NFC() {
        var t;
        this.QGg && (t = this.QGg.GetWorldAttr(7), this.GetModel()?.SetCombo(t))
    }
    gip() {
        var t;
        this.QGg && (this.nip || (this.nip = UE.NewMap(UE.BuiltinInt, UE.BuiltinFloat)), t = (0, puerts_1.$ref)(this.nip), this.QGg.GetDamageInfo(t), t = (0, puerts_1.$unref)(t), this.GetModel().UpdateDamageInfo(t))
    }
    CreateLaunchController() {
        var t = Vector_1.Vector.Create(this.JGg),
            e = (t.Z = this.zGg, t.Y += this.GetModel()?.WorldConfigCache?.LaunchSplineYOffset ?? 0, this.IWC?.Show(), this.IWC.GetRootActor());
        e.D_K2_SetActorLocation(t.ToUeVector(), !1, void 0, !1), this.LaunchPhaseController = new PinballBattleLaunchPhaseController_1.PinballBattleLaunchPhaseController, this.LaunchPhaseController.SetupSplineMotion(e, LAUNCH_WAY_SPLINE_ID, this.MWC, this.EWC)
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
                    r = this.GetModel().ShapeWorldDa?.LaunchSpeed ?? 0,
                    t = t.GetMoveComponent();
                const s = Transform_1.Transform.Create();
                s.SetLocation(e), this.C5C.forEach(t => {
                    t.SetTransformByWorld(s.ToUeTransform())
                });
                e = new UE.Vector2D(0, 1).GetRotated(i);
                t.Launch(r, e), this.LaunchPhaseController.StopSplineMotion(), this.oip && (this.oip = !1, this.Sip()), this.aip && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFirstLaunch), this.aip = !1, this.StopAutoLaunchTimer()
            }
        }
    }
    SetAllPlayerEntityActive(e) {
        this.C5C.forEach(t => {
            this.SetPlayerEntityActive(t, e)
        })
    }
    SetPlayerEntityActive(t, e) {
        t.SetEntityActive(e), t.SetActorHiddenInGame(!e), e || t.SetLocationByWorld(entityHidePosition)
    }
    async LWC(t) {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, t => {
            e.SetResult(t)
        }), e.Promise
    }
    DQC() {
        var t = Transform_1.Transform.Create(this.SHC.ToUeTransform()),
            e = this.GetModel().WorldConfigCache;
        let i = 0,
            r = 1;
        e && (t.GetLocation().Y += e.FeverBarYOffset, 1 < e.FeverBarDissolveRange.length) && (i = e.FeverBarDissolveRange[0], r = e.FeverBarDissolveRange[1]), this.UQC = ActorSystem_1.ActorSystem.Spawn(UE.BP_Fever_Bar_C.StaticClass(), t.ToUeTransform(), void 0), this.tip = new PinballBattleFeverBarController_1.PinballBattleFeverBarController, this.tip.Init(this.UQC, i, r)
    }
    yip() {
        this.hip && (this.lip = new PinballBattleLaunchDirectionController_1.PinballBattleLaunchDirectionController, this.lip.Init(this.hip))
    }
    BindBossSkillStateChangeDelegate(t) {
        this.ClearBossSkillStateChangeDelegate(), this.cip = (0, puerts_1.toManualReleaseDelegate)(this.OnBossSkillStateChange), t.AssignSkillStateChange(this.cip)
    }
    ClearBossSkillStateChangeDelegate() {
        this.cip && ((0, puerts_1.releaseManualReleaseDelegate)(this.OnBossSkillStateChange), this.cip = void 0)
    }
    mip() {
        this._ip.forEach(t => {
            (0, puerts_1.releaseManualReleaseDelegate)(t)
        }), this.uip.forEach(t => {
            (0, puerts_1.releaseManualReleaseDelegate)(t)
        }), this._ip.length = 0, this.uip.length = 0, this.ClearBossSkillStateChangeDelegate()
    }
    vip(t, i) {
        var e = (t, e) => {
                1 === e && (t === DASH_SKILL_INDEX ? (this.GetModel().DashTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 冲刺次数增加", ["当前值", this.GetModel().DashTimes])) : (i.SkillTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 技能次数增加", ["当前值", i.SkillTimes])))
            },
            r = (0, puerts_1.toManualReleaseDelegate)(e),
            e = (this._ip.push(e), t.AssignSkillStateChange(r), t => {
                t ? (i.ReviveTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 复活次数增加 当前值" + i.ReviveTimes)) : (i.DieTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 死亡次数增加 当前值" + i.DieTimes))
            }),
            r = (0, puerts_1.toManualReleaseDelegate)(e);
        this.uip.push(e), t.AssignPlayerStateChange(r)
    }
    fip() {
        if (this.QGg) {
            this.sip || (this.sip = UE.NewArray(UE.KSC_Shape2D_DamageTotalInfo));
            var t = (0, puerts_1.$ref)(this.sip),
                e = (this.QGg.GetDamageTotalInfo(t), (0, puerts_1.$unref)(t));
            for (let t = 0; t < e.Num(); t++) {
                var i = e.Get(t);
                this.Mip(i)
            }
        }
    }
    Mip(t) {
        var e = t.SourceEntityId,
            i = t.TargetEntityId,
            r = t.DamageId,
            t = t.DamageValue,
            s = this.QGg.DA_Shape2D_World.CollisionDamageId0;
        let o = this.GetModel().RoleTotalMap.get(this.GetModel().GetRoleIdByEntityId(e) ?? 0);
        e === i && void 0 !== o ? (o.DropCostHp += t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 掉落陷阱伤害增加 当前值" + o.DropCostHp + "变化值" + t)) : (void 0 !== o && (BigInt(r) === s ? (this.GetModel().AttackTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 普通攻击次数增加 当前值" + this.GetModel().AttackTimes)) : (this.GetModel().FullEnergyTimes++, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 满能量攻击次数增加 当前值" + this.GetModel().FullEnergyTimes))), void 0 !== (o = this.GetModel().RoleTotalMap.get(this.GetModel().GetRoleIdByEntityId(i) ?? 0)) && (o.HitCostHp += t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("PinballBattle", 90, "[弹球战斗统计] 怪物攻击伤害增加 当前值" + o.HitCostHp + "变化值" + t))
    }
    StartAutoLaunchTimer() {
        this.dip || (this.dip = TimerSystem_1.FlowTimeTimerSystem.Delay(() => {
            this.LaunchBall()
        }, this.GetModel().WorldConfigCache.ForceLaunchTime))
    }
    StopAutoLaunchTimer() {
        this.dip && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.dip), this.dip = void 0)
    }
    pip(t) {
        t = this.GetModel().GetEntity(t);
        if (850005 === t?.EntityType) {
            t = t.ConfigId, t = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetCommonItemConfigByConfigId(t);
            if (t) {
                t = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetDeathrattleConfig(t.Deathrattle);
                if (t && t.Type === DEATHRATTLE_ADD_BUFF_TYPE)
                    for (const i of t.BuffIdList) {
                        var e = ConfigManager_1.ConfigManager.PinballBattleConfig?.GetEffectConfig(i);
                        if (e) switch (e.Type) {
                            case EFFECT_TYPE_ALLY:
                                this.Eip(e.Param1);
                                break;
                            case EFFECT_TYPE_ENEMY:
                                this.Iip(e)
                        }
                    }
            }
        }
    }
    Eip(t) {
        for (const e of this.Rip(t))
            for (const i of this.C5C) ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(i.EntityId_, !0, Number(e))
    }
    Iip(t) {
        var e = [],
            i = (this.GetModel().GetAllEntities(e), this.Rip(t.Param2)),
            r = this.Rip(t.Param1);
        for (const l of e)
            if (850001 === l.EntityType) {
                var s = this.GetModel().GetLogicProxy(l.Uid);
                if (s) {
                    var o = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterConfigById(l.ConfigId);
                    if (o) {
                        var a = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterTypeConfigById(o.MonsterType);
                        if (a) {
                            if (i.includes(a.RiskType))
                                for (const n of r) ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(s, !0, Number(n))
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, `获取怪物类型配置失败！ConfigId: ${l.ConfigId}, MonsterTypeId: ` + o.MonsterType)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "获取怪物配置失败！ConfigId: " + l.ConfigId)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, `获取怪物实体Id失败！ConfigId: ${l.ConfigId}, Uid: ` + l.Uid)
            }
    }
    Rip(t) {
        t = t.replace(/\[|\]/g, "").trim();
        return t ? t.split(",").map(t => Number(t.trim())) : []
    }
    OnCutSceneStart() {
        this.C5C.forEach(t => {
            t.SetEntityActive(!1)
        })
    }
    OnCutSceneSwitch() {
        this.SetAllPlayerEntityActive(!1), this.LaunchPhaseController?.StopSplineMotion()
    }
    OnCutSceneEnd() {
        ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.ShowLevelStartTips(this.GetModel().CurWave, this.GetModel().GetMaxWave(), () => {
            this.ReadyLaunch()
        })
    }
    AddRoleChargeMaxEffectBuff(t) {
        t = this.GetModel().GetKscEntityByRoleId(t)?.KscEntity;
        t && t.IsPlayerAlive && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t.EntityId_, !0, this.GetModel().WorldConfigCache.RoleChargeMaxBuffId)
    }
    RemoveRoleChargeMaxEffectBuff(t) {
        t = this.GetModel().GetKscEntityByRoleId(t)?.KscEntity;
        t && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t.EntityId_, !1, this.GetModel().WorldConfigCache.RoleChargeMaxBuffId)
    }
}(exports.PinballBattleSubController = PinballBattleSubController).L1r = Stats_1.Stat.Create("PinballBattleSubController.Update");
//# sourceMappingURL=PinballBattleSubController.js.map