"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharRenderShell = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    GameBudgetInterfaceController_1 = require("../../../../Core/GameBudgetAllocator/GameBudgetInterfaceController"),
    PerformanceController_1 = require("../../../../Core/Performance/PerformanceController"),
    TickProcessSystem_1 = require("../../../../Core/Tick/TickProcessSystem"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneTeamDefine_1 = require("../../../Module/SceneTeam/SceneTeamDefine"),
    GameBudgetAllocatorConfigCreator_1 = require("../../../World/Define/GameBudgetAllocatorConfigCreator"),
    RenderModuleConfig_1 = require("../../Manager/RenderModuleConfig");
class CharRenderShell {
    constructor() {
        this.RenderingComponent = void 0, this.veh = !1, this.hen = 0, this.sva = void 0, this.nhg = !1, this.M6l =
            e => {
                CharRenderShell.CharRenderShellGameBudgetOptimize && "Motorcycle" === e.VehicleType && e
                    .IsRolePassenger(!0) && this.shg(GameBudgetAllocatorConfigCreator_1
                        .GameBudgetAllocatorConfigCreator.TsMoveSceneItemEntityConfig)
            }, this.E6l = e => {
                CharRenderShell.CharRenderShellGameBudgetOptimize && this.RenderingComponent && "Motorcycle" === e
                    .VehicleType && e.IsRolePassenger(!0) && this.shg(GameBudgetAllocatorConfigCreator_1
                        .GameBudgetAllocatorConfigCreator.TsCharacterRenderConfig)
            }, this.tXd = e => {
                var t, i;
                0 === this.hen && ((t = (i = this.RenderingComponent?.GetCachedOwnerEntity())
                        ?.GetComponent(63)
                        ?.GetAttributeHolder()) !== i && (i = t?.CheckGetComponent(48)) && (this.hen = i
                        .GetVisionId()), 0 === this.hen) && EventSystem_1.EventSystem.Remove(EventDefine_1
                        .EEventName.EndVisionSkill, this.tXd), this.hen === e && this.RenderingComponent
                    ?.CleanOriginEffect()
            }, this.yW = void 0, this.s6a = void 0, this.P1h = !1, this.Mq_ = !1, this.RoleEntity = void 0, this
            .xie = (e, t) => {
                this.RoleEntity && e.Id === this.RoleEntity.Id && this.A4i()
            }, this.OnExecuteQte = (e, t) => {
                this.yW && !this.Mq_ || this.RoleEntity && e === this.RoleEntity.Id && this.A4i()
            }, this.lSl = () => {
                this.RenderingComponent?.ShouldTickAfterGoDown() ? this.Mq_ = !0 : this.o3a()
            }, this.OtherRoleEntityId = 0, this.rZe = (e, t) => {
                this.j4_ && e.Id === this.OtherRoleEntityId && this.A4i()
            }, this.z6u = () => {
                this.RenderingComponent?.ShouldTickAfterGoDown() ? this.Mq_ = !0 : this.o3a()
            }, this.vk1 = 0, this.par = (e, t, i) => {
                Time_1.Time.IsAfterPrePhysicTick ? 0 === this.vk1 && (this.vk1 = TickProcessSystem_1
                        .TickProcessSystem.RegisterOnceTickProcess(5, !0, this.A$a)) : TimerSystem_1.TimerSystem
                    .Next(this.gc_)
            }, this.A$a = e => {
                this.vk1 = 0, this.RenderingComponent?.UpdateMaterialEffectsOnly()
            }, this.gc_ = e => {
                this.yW && this.pc_ < Time_1.Time.Frame && this.Tick(0, !0)
            }, this.a6a = e => {
                this.yW && cpp_1.FKuroGameBudgetAllocatorInterface.MarkActorInFighting(
                    GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterRenderConfig
                    .GroupName, this.yW, e)
            }, this.pc_ = 0, this.ScheduledAfterTick = void 0, this.OnEnabledChange = void 0, this.i3a = !1, this
            .VKp = !1, this.r3a = 0, this.LocationProxyFunction = void 0
    }
    get IsAlwaysTick() {
        return this.veh
    }
    Init(e) {
        if (this.RenderingComponent = e, this.veh = 5 === e.RenderType || 6 === e.RenderType || e.IsUiUpdate, !this
            .veh) {
            var t = this.RenderingComponent.GetOwner();
            if (t instanceof TsBaseCharacter_1.default) {
                var i = t.EntityId,
                    s = ModelManager_1.ModelManager.CreatureModel?.GetCreatureDataId(i),
                    r = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems();
                for (let e = 0; e < SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++) {
                    var h = r[e];
                    if (h?.GetCreatureDataId() === s) {
                        if (h.IsMyRole()) return void((h = t.CharacterActorComponent?.Entity) && (this.RoleEntity =
                            h, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this
                                .xie), EventSystem_1.EventSystem.AddWithTarget(h, EventDefine_1
                                .EEventName.OnRoleGoDownFinish, this.lSl), EventSystem_1.EventSystem
                            .Add(EventDefine_1.EEventName.CharExecuteQte, this.OnExecuteQte)));
                        h = t.CharacterActorComponent?.Entity;
                        if (h)
                            if (h.GetComponent(0)
                                ?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player) return this
                                .OtherRoleEntityId = i, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                                    .OnOtherChangeRole, this.rZe), EventSystem_1.EventSystem.AddWithTarget(h,
                                    EventDefine_1.EEventName.OnOtherRoleGoDownFinish, this.z6u), void this.A4i()
                    }
                }
            }
            var e = this.RenderingComponent.GetCachedOwnerEntity(),
                o = e?.GetComponent(0);
            o?.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Vision ? EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.EndVisionSkill, this.tXd) : o?.GetEntityType() === Protocol_1.Aki
                .Protocol.kks.Proto_Monster && Info_1.Info.IsPcOrGamepadPlatform() && 1 === o
            .GetMonsterMatchType() && (this.nhg = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnLeaveVehicle, this.E6l)), this.sva = e?.GetComponent(202), this.A4i()
        }
    }
    shg(e) {
        this.RenderingComponent && (this.yW && (GameBudgetInterfaceController_1.GameBudgetInterfaceController
                .UnregisterTick(this), this.yW = void 0), this.Mq_ = !1, this.yW =
            GameBudgetInterfaceController_1.GameBudgetInterfaceController.RegisterTick(e.GroupName, e
                .SignificanceGroup, this, this.RenderingComponent.GetCachedOwner()))
    }
    Clear() {
        var e;
        this.veh || this.o3a(), this.Xjt && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole,
            this.xie), EventSystem_1.EventSystem.RemoveWithTarget(this.RoleEntity, EventDefine_1.EEventName
            .OnRoleGoDownFinish, this.lSl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
            .CharExecuteQte, this.OnExecuteQte) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .CharExecuteQte, this.OnExecuteQte), this.RoleEntity = void 0), this.j4_ && (EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnOtherChangeRole, this.rZe), (e = ModelManager_1
                .ModelManager.CreatureModel.GetEntityById(this.OtherRoleEntityId)
                ?.Entity) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                .OnOtherRoleGoDownFinish, this.z6u), this.OtherRoleEntityId = 0), this.nhg && (EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)), EventSystem_1.EventSystem.Has(
            EventDefine_1.EEventName.EndVisionSkill, this.tXd) && EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.EndVisionSkill, this.tXd)
    }
    A4i() {
        if (CharRenderShell.CharRenderShellGameBudgetOptimize && this.RenderingComponent && (!this.Mq_ || (this
                .Mq_ = !1, !this.yW))) {
            this.yW && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 36,
                "CharRenderShell RegisterTick: 重复注册Tick", ["Actor", UE.KismetSystemLibrary.GetPathName(this
                    .RenderingComponent.GetCachedOwner())]), this.o3a());
            let e = !1;
            var i, s = this.RenderingComponent.GetCachedOwnerEntity()
                ?.GetComponent(0);
            s?.GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Npc || 0 !== (i = s.GetSubEntityType()) &&
                1 !== i && 2 !== i || (e = !0), this.r3a = Time_1.Time.WorldTimeSeconds;
            let t = GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterRenderConfig;
            this.nhg ? "Motorcycle" === Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(
                    246)
                ?.VehicleType && (t = GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                    .TsMoveSceneItemEntityConfig) : (i = 1 === s?.GetBaseInfo()
                    ?.MaterialUpdateStrategy, this.VKp = i, t = i ? GameBudgetAllocatorConfigCreator_1
                    .GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig : e ?
                    GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNpcRenderConfig : this
                    .Xjt ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                    .TsPlayerAlwaysTickConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                    .TsCharacterRenderConfig), this.yW = GameBudgetInterfaceController_1
                .GameBudgetInterfaceController.RegisterTick(t.GroupName, t.SignificanceGroup, this, this
                    .RenderingComponent.GetCachedOwner());
            s = this.RenderingComponent.GetOwner();
            s && (this.s6a = s, EventSystem_1.EventSystem.AddWithTarget(this.s6a, EventDefine_1.EEventName
                .OnMarkActorInFighting, this.a6a)), this.P1h || (this.P1h = !0, EventSystem_1.EventSystem
                .AddWithTarget(this.RenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, this
                    .par)), s instanceof UE.BP_MaterialControllerRenderActor_C && s.RefActor && (cpp_1
                .FKuroGameBudgetAllocatorInterface.UpdatePerformanceActor(t.GroupName, this.yW, s.RefActor),
                this.i3a = s.RefActor.WasRecentlyRendered())
        }
    }
    get Xjt() {
        return void 0 !== this.RoleEntity
    }
    get j4_() {
        return 0 !== this.OtherRoleEntityId
    }
    o3a() {
        this.P1h && (this.P1h = !1, this.RenderingComponent) && EventSystem_1.EventSystem.RemoveWithTarget(this
                .RenderingComponent, EventDefine_1.EEventName.OnAddMaterialController, this.par), CharRenderShell
            .CharRenderShellGameBudgetOptimize && (this.s6a && (EventSystem_1.EventSystem.RemoveWithTarget(this.s6a,
                EventDefine_1.EEventName.OnMarkActorInFighting, this.a6a), this.s6a = void 0), this.yW && (
                GameBudgetInterfaceController_1.GameBudgetInterfaceController.UnregisterTick(this), this.yW =
                void 0), this.Mq_ = !1)
    }
    ScheduledTick(e, t, i) {
        RenderModuleConfig_1.RenderStats.StatRenderModuleModelTickRenderShell?.Start();
        try {
            this.pc_ = Time_1.Time.Frame, this.Tick(e)
        } catch (e) {
            e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Render", 25,
                "RenderShell Tick执行异常", e, ["error", e.message])
        }
        RenderModuleConfig_1.RenderStats.StatRenderModuleModelTickRenderShell?.Stop()
    }
    OnWasRecentlyRenderedOnScreenChange(e) {
        this.i3a = e, this.i3a || (this.r3a = Time_1.Time.WorldTimeSeconds)
    }
    Tick(i, s = !1) {
        if ((!CharRenderShell.CharRenderShellGameBudgetOptimize || Info_1.Info.IsInEditorTick() || s || this.Mq_ ||
                this.sva?.IsInPlot || this.veh || this.i3a || this.VKp) && this.RenderingComponent)
            if (this.Mq_ && !this.RenderingComponent.ShouldTickAfterGoDown()) this.o3a();
            else if (!TickSystem_1.TickSystem.IsPaused || this.veh || ModelManager_1.ModelManager.RenderModuleModel
            ?.ForceTickCharRenderShell) {
            RenderModuleConfig_1.RenderStats.StatCharRenderShellTick.Start();
            let e = i,
                t = (0 < this.r3a && (e += Time_1.Time.WorldTimeSeconds - this.r3a, this.r3a = 0), 0);
            PerformanceController_1.PerformanceController.IsEntityTickPerformanceTest && (t = cpp_1.KuroTime
                    .GetMilliseconds64()), this.RenderingComponent.Tick(e), PerformanceController_1
                .PerformanceController.IsEntityTickPerformanceTest && (s = this.RenderingComponent
            .GetOwner()) instanceof TsBaseCharacter_1.default && PerformanceController_1.PerformanceController
                .CollectComponentTickPerformanceInfo(s.EntityId, "CharRenderingComponent", !0, cpp_1.KuroTime
                    .GetMilliseconds64() - t), RenderModuleConfig_1.RenderStats.StatCharRenderShellTick.Stop()
        }
    }
}(exports.CharRenderShell = CharRenderShell)
.CharRenderShellGameBudgetOptimize = !0;
//# sourceMappingURL=CharRenderShell.js.map
