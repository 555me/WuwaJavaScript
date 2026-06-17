"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KuroSimpleCombatController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    KSCBuffById_1 = require("../../Core/Define/ConfigQuery/KSCBuffById"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    FinalBattleSubController_1 = require("./FinalBattle/FinalBattleSubController"),
    KscActionAttrUpdate_1 = require("./KscAction/KscActionAttrUpdate"),
    KscActionBuffLayoutUpdate_1 = require("./KscAction/KscActionBuffLayoutUpdate"),
    KscActionBuffModifyLocal_1 = require("./KscAction/KscActionBuffModifyLocal"),
    KscActionBuffsAdd_1 = require("./KscAction/KscActionBuffsAdd"),
    KscActionBuffUpdate_1 = require("./KscAction/KscActionBuffUpdate"),
    KscActionEntityAdd_1 = require("./KscAction/KscActionEntityAdd"),
    KscActionEntityForget_1 = require("./KscAction/KscActionEntityForget"),
    KscActionEntityRemove_1 = require("./KscAction/KscActionEntityRemove"),
    KscData_1 = require("./KscData"),
    KscEntityHandle_1 = require("./KscEntityHandle"),
    KscEnv_1 = require("./KscEnv"),
    KscLog_1 = require("./KscLog"),
    KscUtil_1 = require("./KscUtil"),
    MotorcycleArrowSubController_1 = require("./MA/MotorcycleArrowSubController"),
    PinballBattleSubController_1 = require("./PB/PinballBattleSubController"),
    PotatoSubController_1 = require("./PTT/PotatoSubController"),
    SurvivorsRogueSubController_1 = require("./SR/SurvivorsRogueSubController"),
    TDPlayerController_1 = require("./TD/TDPlayer/TDPlayerController"),
    TowerDefenseSubController_1 = require("./TD/TowerDefenseSubController");
class KuroSimpleCombatController extends ControllerBase_1.ControllerBase {
    static get MapInit() {
        return this.ECd
    }
    static get WorldInit() {
        return this.ICd
    }
    static RegisterPendingAdd(t, e) {
        this.Qh0.set(t, e)
    }
    static UnregisterPendingAdd(t, e) {
        this.Qh0.get(t) === e && this.Qh0.delete(t)
    }
    static Xh0(t) {
        var e = this.Qh0.get(t);
        return !!e && (this.Qh0.delete(t), e.Task.Cancel(), !0)
    }
    static Yh0(t) {
        this.CurSubModel?.EntityProcessMgr.CancelPendingByName(`KscAction_[${t}]`)
    }
    static get CurSubModel() {
        return this.CurSubController?.Model
    }
    static GetSubController(t) {
        return this.DSd.get(t)
    }
    static GetSubModel(t) {
        return this.GetSubController(t)
            ?.Model
    }
    static OnInit() {
        this.PauseTick();
        for (var [t, e] of this.DSd) e.Init(t);
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetGameModeDataDone,
                KuroSimpleCombatController.dYc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .AfterLoadMap, KuroSimpleCombatController.k2a), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldDoneAndCloseLoading, KuroSimpleCombatController.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ClearWorld, KuroSimpleCombatController.mYc), Net_1.Net.Register(25191,
                KuroSimpleCombatController.GKu), Net_1.Net.Register(26617, KuroSimpleCombatController.qSd),
            Net_1.Net.Register(28487, KuroSimpleCombatController.wId), Net_1.Net.Register(28757,
                KuroSimpleCombatController.Atp), Net_1.Net.Register(23491, KuroSimpleCombatController
                .SimpleCombatBeginNotify), Net_1.Net.Register(27533, KuroSimpleCombatController
                .SimpleCombatEndNotify), !0
    }
    static OnClear() {
        for (const t of this.DSd.values()) t.Clear();
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetGameModeDataDone,
                KuroSimpleCombatController.dYc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .AfterLoadMap, KuroSimpleCombatController.k2a), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.WorldDoneAndCloseLoading, KuroSimpleCombatController.nye), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ClearWorld, KuroSimpleCombatController.mYc), Net_1.Net.UnRegister(
                25191), Net_1.Net.UnRegister(26617), Net_1.Net.UnRegister(28757), Net_1.Net.UnRegister(23491),
            Net_1.Net.UnRegister(27533), this.StopKscHeadStateManager(), this.GZ0(), !0
    }
    static OnLeaveLevel() {
        return this.StopKscHeadStateManager(), !0
    }
    static OnPreload() {
        return this.qZ0(3, "OnPreload"), this.CurSubController?.OnPreload() ?? void 0
    }
    static qZ0(t, e) {
        this.OZ0.push(t)
    }
    static GZ0() {
        this.OZ0 = []
    }
    static FZ0(t) {
        return this.OZ0.includes(t)
    }
    static NZ0(t) {
        for (const e of this.DSd.values())
            if (e.IsTargetMap(t)) return e
    }
    static VZ0(t) {
        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.InstSubType,
            e = ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && e ? this.NZ0(e) :
            void 0;
        return e ? this.CurSubController = e : this.CurSubController
    }
    static HZ0(t) {
        t = this.VZ0(t);
        return !!t && (t.InitMap(), this.ECd = !0)
    }
    static jZ0(t) {
        return !!this.CurSubController && (this.CurSubController.MapLoaded(), this.ICd = !0)
    }
    static $Z0(t) {
        return !!this.CurSubController && (this.CurSubController.WorldDone(), this.ResumeTick(), !0)
    }
    static async WZ0(t, e) {
        if (!e || this.CurSubController === e) {
            if (this.FZ0(1) && this.HZ0(t + ":CatchUpInitMap"), this.FZ0(2) && this.jZ0(t +
                ":CatchUpMapLoaded"), this.FZ0(3)) {
                var o = this.CurSubController?.OnPreload();
                if (o) {
                    var r = o[0];
                    if (await o[1].Promise || KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld,
                            "KSC打开玩法后补跑Preload失败", ["source", t], ["name", r]), e && this.CurSubController !==
                        e) return
                }
            }
            this.FZ0(4) && this.$Z0(t + ":CatchUpWorldDone")
        }
    }
    static KZ0(t) {
        0 !== this.OZ0.length && this.WZ0(t, this.CurSubController)
    }
    static b20(t) {
        var e;
        this.CurSubController || (e = this.DSd.get(t)) && (KscLog_1.KscLog.Info("Common", 85, void 0,
            "打开KSCWorld", ["gamePlayType", t]), this.CurSubController = e, this.KZ0(
            "OpenWorldByGameplayType"))
    }
    static P20(t) {
        this.CurSubController ? t && this.CurSubController !== t ? KscLog_1.KscLog.Error("Common", 85, void 0,
                "当前不是目标KSC玩法") : (KscLog_1.KscLog.Info("Common", 85, void 0, "关闭KSCWorld"), this.mYc()) :
            KscLog_1.KscLog.Error("Common", 85, void 0, "当前不在KSC玩法中")
    }
    static OnTick(t) {
        var e = KscEnv_1.KscEnv.KscWorld;
        e && (this.CurSubController?.Tick(t), e.GetEntityPositionsEx(this.vbd), TDPlayerController_1
            .TowerDefensePlayerController.SyncMainLocations(t))
    }
    static GetSkillPathDt(t) {
        return this.CurSubModel.SkillDataDt.get(t)
            ?.[1]
    }
    static GetSkillRowDt(t) {
        return this.CurSubModel.SkillDataDt.get(t)
            ?.[0]
    }
    static GetSkillDataDt(t) {
        return this.CurSubModel.SkillDataDt.get(t)
    }
    static GetAllSkillDataDt() {
        return this.CurSubModel.SkillDataDt
    }
    static async LoadBuffAssets(t) {
        const s = new Map;
        t = t.map(async i => new Promise((e, o) => {
            const r = Number.parseInt(i);
            var t = KSCBuffById_1.configKSCBuffById.GetConfig(r)
                ?.AssetPath;
            t ? KscUtil_1.KscUtil.AsyncLoadKscAsset({
                Context: KscEnv_1.KscEnv.KscWorld,
                Id: r,
                Path: t,
                NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedBuffDa,
                Callback: t => {
                    s.set(r, t), e()
                },
                FailCallback: t => {
                    o(new Error(t))
                },
                KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
            }) : (KscLog_1.KscLog.Error("Load", 17, KscEnv_1.KscEnv.KscWorld, "Buff加载路径非法",
                ["buffId", r], ["path", t]), o(new Error(`Buff${r}安全加载路径非法`)))
        }));
        return await Promise.all(t), s
    }
    static AddEntityImpl(t, e) {
        var o, r = KscEnv_1.KscEnv.KscWorld?.D_AddDaEntity(t, e.Transform, e.IsPreview, e.CreatureId ?? -1);
        if (r) return void 0 !== e.Faction && r.SetFaction(e.Faction), t.IsA(UE.KSC_DA_Entity_Enemy
            .StaticClass()) && e.Spline && r.GetMoveComponent()
            ?.SetSpline(e.Spline), t.IsA(UE.KSC_DA_Entity_Tower.StaticClass()) && e.RenderActor && r
            .SetRenderActor(e.RenderActor), o = new KscEntityHandle_1.KscEntityHandle(r, e.CreatureId), this
            .CurSubModel.KscEntities.set(r.EntityId_, o), this.CurSubController.SetAttrs(r, e.PropertyId, e
                .AttributeMap), this.CurSubModel.SetLogicProxy(e.CreatureId, r.EntityId_), r;
        KscLog_1.KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "加入战斗实体失败", ["asset", t.GetName()])
    }
    static AsyncAddEntity(t) {
        t = new KscActionEntityAdd_1.KscActionEntityAdd(t);
        this.CurSubModel?.EntityProcessMgr.RunTask(t.Task)
    }
    static RemoveEntityImpl(t, e) {
        var o, r = this.CurSubModel.KscEntities.get(t);
        r && r.Valid ? (this.CurSubModel.KscPlayerEntity === r.KscEntity && this.CurSubModel.SetKscPlayerEntity(
                void 0, 0), o = r.CreatureDataId, KscEnv_1.KscEnv.KscWorld?.RemoveEntityReason(r.KscEntity,
                e), this.CurSubModel.KscEntities.delete(t), this.CurSubModel.RemoveLogicProxy(o)) : KscLog_1
            .KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "移除战斗实体失败", ["id", t])
    }
    static RemoveEntity(t, e) {
        this.Xh0(t) ? this.Yh0(t) : (this.Yh0(t), t = new KscActionEntityRemove_1.KscActionEntityRemove(t, e),
            this.CurSubModel?.EntityProcessMgr.RunTask(t.Task))
    }
    static RemoveEntityImplByReasonType(t, e) {
        var o, r, i = this.CurSubModel.KscEntities.get(t);
        i && i.Valid ? (o = KscData_1.kscEntityRemoveReasonList[e], this.CurSubModel.KscPlayerEntity === i
                .KscEntity && this.CurSubModel.SetKscPlayerEntity(void 0, 0), r = i.CreatureDataId, 0 === e ? i
                .KscEntity && i.KscEntity.Dead(0) : KscEnv_1.KscEnv.KscWorld?.RemoveEntityReason(i.KscEntity,
                o), this.CurSubModel.KscEntities.delete(t), this.CurSubModel.RemoveLogicProxy(r)) : KscLog_1
            .KscLog.Warn("Common", 84, KscEnv_1.KscEnv.KscWorld, "移除战斗实体失败", ["id", t])
    }
    static RemoveEntityByReasonType(t, e) {
        this.Xh0(t) ? this.Yh0(t) : (this.Yh0(t), t = new KscActionEntityRemove_1.KscActionEntityRemove(t,
            void 0, e), this.CurSubModel?.EntityProcessMgr.RunTask(t.Task))
    }
    static AddEntityDt(e, t, o, r, i) {
        KscLog_1.KscLog.Info("Common", 84, KscEnv_1.KscEnv.KscWorld, "加入Dt战斗实体加载中", ["creatureId", e], [
            "dt key", t
        ]);
        const s = this.CurSubModel.EntityDataDt.get(t)
            ?.[1];
        s && KscUtil_1.KscUtil.AsyncLoadKscAsset({
            Context: KscEnv_1.KscEnv.KscWorld,
            Id: t,
            Path: s,
            NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedEntityDa,
            Callback: t => {
                this.ICd ? t && t?.IsValid() ? (KscLog_1.KscLog.Info("Load", 84, KscEnv_1.KscEnv
                    .KscWorld, "从Dt加入战斗实体时加载成功", ["Path", s]), (t = this.AddEntityImpl(t, {
                    CreatureId: e,
                    PropertyId: o ?? 0,
                    Transform: r
                })) && i && i(t)) : KscLog_1.KscLog.Warn("Load", 84, KscEnv_1.KscEnv.KscWorld,
                    "从Dt加入战斗实体时加载失败", ["Path", s]) : KscLog_1.KscLog.Warn("Load", 84, KscEnv_1
                    .KscEnv.KscWorld, "战斗实体加载失败，KSC世界已清理")
            },
            KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
        })
    }
    static GetLogicProxy(t) {
        return this.CurSubModel.GetLogicProxy(t) ?? 0
    }
    static _Wu(e) {
        var t = Protocol_1.Aki.Protocol.Cwu.create();
        t.pWc = e, Net_1.Net.Call(24110, t, t => {
            t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || KscLog_1.KscLog.Warn("Common", 84,
                KscEnv_1.KscEnv.KscWorld, "请求实体死亡异常", ["requestInfos", e], ["error", t?.Q4n])
        })
    }
    static BatchRemove(e) {
        var o = e.Num();
        if (0 !== o) {
            var r = {};
            for (let t = 0; t < o; ++t) this.Qod.InitFromRemoveContext(e.Get(t), this.CurSubModel.KscEntities),
                this.uWu(this.Qod, r, !0);
            0 < Object.keys(r)
                .length && this._Wu(r)
        }
    }
    static LandFireSpawn(e) {
        var o = e.Num();
        if (0 !== o) {
            var r = {};
            for (let t = 0; t < o; ++t) this.Qod.InitFromLandFireContext(e.Get(t), this.CurSubModel
                .KscEntities), this.uWu(this.Qod, r);
            0 < Object.keys(r)
                .length && this._Wu(r)
        }
    }
    static uWu(t, e, o = !1) {
        this.IsDebugOn() && UE.KismetSystemLibrary.D_DrawDebugSphere(KscEnv_1.KscEnv.KscWorld, t.Location
            .ToUeVector(), 16, 16, new UE.LinearColor(1, 0, 0, 1), 16), 0 !== t.CreatureDataId && (this
            .CurSubController ? this.CurSubController.OnEntityRemoved(t, e) : KscLog_1.KscLog.Warn("Common",
                60, KscEnv_1.KscEnv.KscWorld, "没有注册OnEntityRemoved回调, 无法批量移除实体"), o ? this.Xh0(t
                .CreatureDataId) ? this.Yh0(t.CreatureDataId) : (this.Yh0(t.CreatureDataId), e =
                new KscActionEntityForget_1.KscActionEntityForget(t.CreatureDataId), this.CurSubModel
                ?.EntityProcessMgr.RunTask(e.Task)) : this.RemoveEntity(t.CreatureDataId, t.ReasonName))
    }
    static ModifyBuffAsync(t, e, o) {
        var r = this.CurSubModel.KscEntities.get(t);
        r && r.Valid ? (r = new KscActionBuffModifyLocal_1.KscActionBuffModifyLocal(r.CreatureDataId, t, e, o),
            this.CurSubModel?.EntityProcessMgr.RunTask(r.Task)) : KscLog_1.KscLog.Warn("Skill", 17, KscEnv_1
            .KscEnv.KscWorld, "刷新buff时失败", ["id", t])
    }
    static GetEntityPositions() {
        if (KscEnv_1.KscEnv.KscWorld) {
            var e = [],
                o = (0, puerts_1.$unref)(this.vbd);
            for (let t = 0; t < o.Num(); t++) {
                var r = o.Get(t);
                e.push(r)
            }
            return e
        }
    }
    static PushSimpleCombatEntityHp(t, e, o) {
        var r = Protocol_1.Aki.Protocol.pGd.create(),
            i = {},
            s = Protocol_1.Aki.Protocol.MGd.create(),
            n = {};
        n[3] = e, n[2] = o, s.vGd = n, i[t] = s, r.yGd = i, Net_1.Net.Send(28355, r)
    }
    static SetDebugOn(t) {
        this.IsDebug = t
    }
    static IsDebugOn() {
        return this.IsDebug
    }
    static ToggleDebug() {
        this.IsDebug = !this.IsDebug
    }
    static get KscHeadStateManager() {
        return this.zjd
    }
    static StartKscHeadStateManager() {
        this.zjd || (this.zjd = UE.KSC_HeadStateManager.CreateInstance(GlobalData_1.GlobalData.World))
    }
    static StopKscHeadStateManager() {
        this.zjd && (UE.KSC_HeadStateManager.DestroyInstance(), this.zjd = void 0)
    }
    static GetKscEntityHandle(t) {
        var e = this.CurSubModel?.GetKscEntityHandle(t);
        return e?.Valid && e.KscEntity ? e.KscEntity : (e = ModelManager_1.ModelManager.SceneTeamModel
                .GetCurrentEntity) && e.Entity && e.CreatureDataId === t ? this.CurSubModel?.KscPlayerEntity :
            void 0
    }
    static GmCreateEntity(t, e) {
        var o, r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetEntityPathById(
            t);
        r ? (o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity) ? (o = o.GetComponent(
            1)) ? (o = o.ActorLocationProxy.Addition(o.ActorForwardProxy.Multiply(e, MathUtils_1.MathUtils
                    .CommonTempVector), MathUtils_1.MathUtils.CommonTempVector), e = new UE.TransformDouble(
                    Rotator_1.Rotator.ZeroRotator, o.ToUeVector(), Vector_1.Vector.OneVectorDouble),
                ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                    CreatureId: -1,
                    SimpleCombatId: t,
                    AssetPath: r,
                    PropertyId: 0,
                    Transform: e
                })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
                "[摩托战斗]baseActorComponent为空") : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
                "[摩托战斗]playerEntity为空") : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld,
                "[摩托战斗]实体资产路径不存在", ["simpleCombatId", t])
    }
    static GmAddBuff(t, e) {
        0 === t && this.CurSubController instanceof MotorcycleArrowSubController_1
            .MotorcycleArrowSubController ? this.CurSubController.EffectManager.AddBuffEffect(e, void 0, !0) :
            0 !== (t = 0 === t ? this.GmGetPlayerEntityId() : t) && this.ModifyBuffAsync(t, !0, e)
    }
    static GmRemoveBuff(t, e) {
        0 === t && this.CurSubController instanceof MotorcycleArrowSubController_1
            .MotorcycleArrowSubController ? this.CurSubController.EffectManager.RemovePlayerBuff(e) : 0 !== (t =
                0 === t ? this.GmGetPlayerEntityId() : t) && this.ModifyBuffAsync(t, !1, e)
    }
    static GmGetPlayerEntityId() {
        return this.CurSubModel?.KscPlayerEntity?.EntityId_ ?? 0
    }
    static GmAddPlayerEntity(t) {
        this.CurSubController ? (KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc转发添加玩家角色请求", [
            "SimpleCombatId", t.SimpleCombatId
        ], ["SubTypeId", t.SubTypeId]), this.CurSubController.GmAddPlayerEntity(t)) : KscLog_1.KscLog.Warn(
            "Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,当前子控制器非法", ["SimpleCombatId", t
                .SimpleCombatId
            ], ["SubTypeId", t.SubTypeId])
    }
    static GmPrintInfo() {
        this.CurSubController && this.CurSubController.GmPrintInfo()
    }
    static GmCreateKSCWorld(t) {
        this.b20(t)
    }
}
exports.KuroSimpleCombatController = KuroSimpleCombatController, (_a = KuroSimpleCombatController)
    .DSd = new Map([
        [0, new TowerDefenseSubController_1.TowerDefenseSubController],
        [1, new SurvivorsRogueSubController_1.SurvivorsRogueSubController],
        [5, new FinalBattleSubController_1.FinalBattleSubController],
        [2, new MotorcycleArrowSubController_1.MotorcycleArrowSubController],
        [3, new PinballBattleSubController_1.PinballBattleSubController],
        [4, new PotatoSubController_1.PotatoSubController]
    ]), KuroSimpleCombatController.CurSubController = void 0, KuroSimpleCombatController.vbd = (0, puerts_1.$ref)(UE
        .NewArray(UE.KSC_MiniMapContext)), KuroSimpleCombatController.ECd = !1, KuroSimpleCombatController.ICd = !1,
    KuroSimpleCombatController.OZ0 = [], KuroSimpleCombatController.Qh0 = new Map, KuroSimpleCombatController.dYc =
() => {
        _a.qZ0(1, "OnSetGameModeDataDone"), _a.HZ0("OnSetGameModeDataDone")
    }, KuroSimpleCombatController.k2a = () => {
        _a.qZ0(2, "AfterLoadMap"), _a.jZ0("AfterLoadMap")
    }, KuroSimpleCombatController.nye = () => {
        _a.qZ0(4, "WorldDoneAndCloseLoading"), _a.$Z0("WorldDoneAndCloseLoading")
    }, KuroSimpleCombatController.mYc = () => {
        _a.ICd && (_a.ICd = !1, _a.CurSubModel?.EntityProcessMgr.CancelAllTask(), _a.Qh0.clear(), _a.CurSubController
                ?.WorldReset()), _a.ECd && (_a.ECd = !1, _a.CurSubController?.ClearMap()), _a.GZ0(), (0, puerts_1
                .$unref)(_a.vbd)
            .Empty(), _a.CurSubController = void 0, _a.PauseTick()
    }, KuroSimpleCombatController.Qod = new KscData_1.KscRemoveContext, KuroSimpleCombatController.GKu = t => {
        t.b6n ? t.F4n ? (t = new KscActionBuffUpdate_1.KscActionBuffUpdate(t), _a.CurSubModel?.EntityProcessMgr.RunTask(
                t.Task)) : KscLog_1.KscLog.Warn("Skill", 38, KscEnv_1.KscEnv.KscWorld, "刷新buff时 Id 为空") : KscLog_1
            .KscLog.Warn("Skill", 38, KscEnv_1.KscEnv.KscWorld, "刷新buff时 BuffId 为空")
    }, KuroSimpleCombatController.qSd = t => {
        t.b6n ? t.F4n ? (t = new KscActionBuffLayoutUpdate_1.KscActionBuffLayoutUpdate(t), _a.CurSubModel
            ?.EntityProcessMgr.RunTask(t.Task)) : KscLog_1.KscLog.Warn("Skill", 38, KscEnv_1.KscEnv.KscWorld,
            "刷新buff Layer时时 Id 为空") : KscLog_1.KscLog.Warn("Skill", 38, KscEnv_1.KscEnv.KscWorld,
            "刷新buff Layer时 BuffId 为空")
    }, KuroSimpleCombatController.wId = t => {
        var e;
        t.F4n ? !(e = t.Uzc?.JHu) || Object.keys(e)
            .length <= 0 || (e = new KscActionBuffsAdd_1.KscActionBuffsAdd(t), _a.CurSubModel?.EntityProcessMgr.RunTask(
                e.Task)) : KscLog_1.KscLog.Warn("Skill", 60, KscEnv_1.KscEnv.KscWorld, "实体子类型变更时 Id 为空")
    }, KuroSimpleCombatController.Atp = t => {
        var e;
        t.F4n ? (e = MathUtils_1.MathUtils.LongToNumber(t.F4n), e = new KscActionAttrUpdate_1.KscActionAttrUpdate(e, t),
            _a.CurSubModel?.EntityProcessMgr.RunTask(e.Task)) : KscLog_1.KscLog.Warn("Attr", 20, KscEnv_1.KscEnv
            .KscWorld, "实体属性更新时 Id 为空")
    }, KuroSimpleCombatController.IsDebug = !1, KuroSimpleCombatController.zjd = void 0, KuroSimpleCombatController
    .SimpleCombatBeginNotify = () => {
        _a.b20(5)
    }, KuroSimpleCombatController.SimpleCombatEndNotify = () => {
        _a.P20(_a.DSd.get(5))
    };
//# sourceMappingURL=KscController.js.map
