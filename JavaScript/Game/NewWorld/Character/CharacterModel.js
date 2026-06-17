"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterModel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Lru_1 = require("../../../Core/Container/Lru"),
    PriorityQueue_1 = require("../../../Core/Container/PriorityQueue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ObjectSystem_1 = require("../../../Core/Object/ObjectSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../Module/Abilities/FormationAttributeController"),
    FormationDataController_1 = require("../../Module/Abilities/FormationDataController"),
    RenderUtil_1 = require("../../Render/Utils/RenderUtil"),
    EntityHandle_1 = require("./EntityHandle"),
    WorldEntity_1 = require("./WorldEntity"),
    ENTITY_LRU_CAPACITY = 300,
    aEntityLocation = Vector_1.Vector.Create(),
    bEntityLocation = Vector_1.Vector.Create(),
    SELF_CENTERED_SKILL_ID = 210027;
class CharacterModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.nK = new Array, this.Tuu = new Array, this.buu = new Array, this.hRu =
            new Array, this.Ruu = new Array, this.iNf = void 0, this.AwakeQueue = new PriorityQueue_1
            .PriorityQueue((e, t) => {
                var i = t[0].Priority,
                    r = e[0].Priority;
                return i !== r ? i - r : (i = e[0].Valid ? e[0].Entity.GetComponent(0) : void 0, r = t[0]
                    .Valid ? t[0].Entity.GetComponent(0) : void 0, i && r ? (e = i.GetLocation(),
                        aEntityLocation.X = e.X, aEntityLocation.Y = e.Y, aEntityLocation.Z = e.Z, t = r
                        .GetLocation(), bEntityLocation.X = t.X, bEntityLocation.Y = t.Y,
                        bEntityLocation.Z = t.Z, i = ModelManager_1.ModelManager.GameModeModel
                        .RoleLocation, Vector_1.Vector.DistSquared(i, aEntityLocation) - Vector_1.Vector
                        .DistSquared(i, bEntityLocation)) : 0)
            }), this.fKo = new Map, this.TestSoarOn = !1, this.EntityPool = new Lru_1.Lru(ENTITY_LRU_CAPACITY,
                e => new WorldEntity_1.WorldEntity(0, 0), void 0), this.SEu = 0, this.ZLc = 1, this.V8c = 1,
            this.j8c = e => {
                1 !== this.ZLc && this.w2u()
            }, this.dLe = () => {
                1 !== this.ZLc && this.w2u()
            }, this.ddu = e => {
                "LevelD" !== e.PlotLevel && "Prompt" !== e.PlotLevel && this.ExitAllSelfCenteredMode()
            }, this.ZMu = () => {
                this.ExitAllSelfCenteredMode()
            }, this.eEu = () => {
                this.ExitAllSelfCenteredMode()
            }, this.imc = e => {
                e && this.EnabledSelfCentered && this.ExitAllSelfCenteredMode()
            }, this.FQe = e => {
                "PhantomExploreView" !== e && "ChatView" !== e && "ShopView" !== e || this
                    .ExitAllSelfCenteredMode()
            }, this.grn = (e, t) => {
                5 === this.SEu && this.ExitSkillSelfCenteredMode()
            }
    }
    get ExtraEntitiesToEnterSelfCenteredState() {
        return this.iNf
    }
    AddExtraEntityToEnterSelfCenteredState(e) {
        e && (this.iNf || (this.iNf = new Set), this.iNf.add(e))
    }
    ClearExtraEntitiesToEnterSelfCenteredState() {
        this.iNf?.clear()
    }
    get EnabledSelfCentered() {
        return 0 !== this.SEu || 1 !== this.ZLc
    }
    get SelfCenteredMode() {
        return this.SEu
    }
    get SelfCenteredTimeDilation() {
        return this.ZLc
    }
    get InverseSelfCenteredTimeDilation() {
        return this.V8c
    }
    OnInit() {
        return this.nK.length = 0, this.Ruu.push(5), this.Ruu.push(3), this.Ruu.push(2), this.Ruu.push(1), this
            .Ruu.push(4), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInitRole, this.j8c),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.ddu), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.DoLeaveLevel, this.ZMu), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BackLoginView, this.eEu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnSetGamePaused, this.imc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView,
                this.FQe), !0
    }
    OnClear() {
        return this.ClearData(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInitRole, this
            .j8c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.ddu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, this.ZMu), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.BackLoginView, this.eEu), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnSetGamePaused, this.imc), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OpenView, this.FQe), !0
    }
    OnLeaveLevel() {
        return this.ClearData(), !0
    }
    OnChangeMode() {
        return this.ExitAllSelfCenteredMode(), !0
    }
    CreateHandle(e) {
        for (var t = e.Index; this.nK.length <= t;) this.nK.push(void 0);
        e = new EntityHandle_1.EntityHandle(e);
        return this.nK[t] = e
    }
    ClearHandle(e) {
        this.nK[e.Index] = void 0
    }
    PushAwakeHandler(e, t, i) {
        t = [e, t, i];
        this.AwakeQueue.Push(t), this.fKo.set(e, t)
    }
    PopAwakeHandler() {
        var e;
        if (!this.AwakeQueue.Empty) return e = this.AwakeQueue.Pop(), this.fKo.delete(e[0]), e
    }
    ClearData() {
        this.AwakeQueue.Clear(), this.fKo.clear()
    }
    GetHandle(e) {
        var t;
        if (e) return t = e >>> ObjectSystem_1.ObjectSystem.VersionDigit, (t = this.nK[t])
            ?.Id === e ? t : void 0
    }
    GetHandleByEntity(e) {
        var t;
        return e && (t = this.nK[e.Index])
            ?.Id === e.Id ? t : void 0
    }
    IsValid(e) {
        var t = e >>> ObjectSystem_1.ObjectSystem.VersionDigit;
        return this.nK[t]?.Id === e
    }
    SortItem(e) {
        e = this.fKo.get(e);
        e && this.AwakeQueue.Update(e)
    }
    EnterSelfCenteredMode(e, t, i = -1) {
        this.EnableSelfCenteredMode(e, t, i), this.SwitchSelfCenteredMode(this.GetNextSelfCenteredMode())
    }
    ExitSkillSelfCenteredMode() {
        var e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()
            ?.GetComponent(44);
        e?.Valid && e.BeginSkillAsync(SELF_CENTERED_SKILL_ID), ControllerHolder_1.ControllerHolder
            .CharacterController.ExitSelfCenteredMode(5)
    }
    ExitSelfCenteredMode(e) {
        this.DisableSelfCenteredMode(e), this.SwitchSelfCenteredMode(this.GetNextSelfCenteredMode())
    }
    ExitAllSelfCenteredMode() {
        var e;
        this.IsSelfCenteredModeEnabled(5) && (e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()
                ?.GetComponent(44))
            ?.Valid && e.BeginSkillAsync(SELF_CENTERED_SKILL_ID);
        for (const t of this.Ruu) this.Tuu[t] = !1, this.buu[t] = 1, this.hRu[t] = 0;
        this.SwitchSelfCenteredMode(this.GetNextSelfCenteredMode())
    }
    IsSelfCenteredModeEnabled(e) {
        return this.Tuu[e]
    }
    EnableSelfCenteredMode(e, t, i = -1) {
        t <= MathUtils_1.MathUtils.SmallNumber ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 57,
            "Error SelfCentered TimeDilation.", ["mode", e], ["TimeDilation", t]) : (this.Tuu[e] = !0, this
            .buu[e] = t, this.hRu[e] = i)
    }
    DisableSelfCenteredMode(e) {
        this.Tuu[e] = !1, this.buu[e] = 1, this.hRu[e] = 0
    }
    GetNextSelfCenteredMode() {
        for (const e of this.Ruu)
            if (this.Tuu[e]) return e;
        return 0
    }
    wuu(e) {
        return this.Tuu[e] ? this.buu[e] : 1
    }
    lRu(e) {
        return this.Tuu[e] ? this.hRu[e] : 0
    }
    SwitchSelfCenteredMode(e) {
        var t, i = this.wuu(e);
        return !(this.SEu === e && MathUtils_1.MathUtils.IsNearlyEqual(this.ZLc, i) || (t = this.SEu, this.SEu =
            e, this.ZLc = i, this.V8c = 1 / i, UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1
                .GlobalData.GameInstance, i), Time_1.Time.SetInverseSelfCenteredTimeDilation(this.V8c),
            Time_1.Time.SetFlowTimeDilation(this.V8c), ControllerHolder_1.ControllerHolder
            .FormationDataController.SetTimeDilation(this.InverseSelfCenteredTimeDilation), UE
            .LGUIManagerActor.GetSequencerManager(GlobalData_1.GlobalData.World)
            ?.SetGlobalPlayRate(this.InverseSelfCenteredTimeDilation), UE.LTweenActor.GetLTweenInstance(
                GlobalData_1.GlobalData.World)
            ?.SetGlobalPlayRate(this.InverseSelfCenteredTimeDilation), MathUtils_1.MathUtils
            .IsNearlyEqual(this.ZLc, 1) ? (AudioSystem_1.AudioSystem.SetState("level_2_5_time_slow",
                    "none"), AudioSystem_1.AudioSystem.PostEvent(
                "disable_monster_effect_2_5_time_slow"), this.HTu(!1), TimerSystem_1.TimerSystem.Next(
                () => {
                        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity
                            ?.GetComponent(221),
                            e = e?.Valid && e.HasTag(1528726395);
                        MathUtils_1.MathUtils.IsNearlyEqual(this.ZLc, 1) && !e ? UE.KismetSystemLibrary
                            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                                "r.MotionBlur.TargetFPS -1") : UE.KismetSystemLibrary
                            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                                "r.MotionBlur.TargetFPS 1200")
                    }), EffectSystem_1.EffectSystem.EnableNiagaraDownSampling(), RenderUtil_1.RenderUtil
                .UnsetNeedRenderKuroToonDepth()) : (AudioSystem_1.AudioSystem.SetState(
                    "level_2_5_time_slow", "enable"), AudioSystem_1.AudioSystem.PostEvent(
                    "enable_monster_effect_2_5_time_slow"), this.HTu(!0), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.TargetFPS 1200"),
                EffectSystem_1.EffectSystem.DisableNiagaraDownSampling(), RenderUtil_1.RenderUtil
                .SetNeedRenderKuroToonDepth()), this.w2u(), this.rNf(), Log_1.Log.CheckInfo() && Log_1
            .Log.Info("Character", 57, "SelfCentered Change.", ["timeDilation", i], ["SelfCenteredMode",
                this.SEu
            ]), 5 !== t && 5 === this.SEu ? this.yTu() : 5 === t && this.STu(), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.SEu, i), (t =
                Protocol_1.Aki.Protocol.kpu.create())
            .A6n = i, t.o5n = 1 !== i, t.n5n = this.lRu(e) * TimeUtil_1.TimeUtil.InverseMillisecond,
            Net_1.Net.Send(24043, t), 0))
    }
    yTu() {
        FormationAttributeController_1.FormationAttributeController.AddThresholdListener(12, this.grn, 0, 0,
                "Strength.RoleStrengthComponent"), FormationDataController_1.FormationDataController
            .AddPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), 1250079979)
    }
    STu() {
        FormationAttributeController_1.FormationAttributeController.RemoveThresholdListener(12, this.grn),
            FormationDataController_1.FormationDataController.RemovePlayerTag(ModelManager_1.ModelManager
                .CreatureModel.GetPlayerId(), 1250079979)
    }
    HTu(t) {
        for (let e = 0; e < 18; e++) EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(e, t)
    }
    static oNf(e, t) {
        t?.Valid && (t = t.Entity.GetComponent(322))
            ?.Valid && t.SetSelfCenterTimeDilation(e)
    }
    w2u() {
        ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)
            .forEach(CharacterModel.oNf.bind(CharacterModel, this.InverseSelfCenteredTimeDilation))
    }
    rNf() {
        this.iNf?.forEach(CharacterModel.oNf.bind(CharacterModel, this.InverseSelfCenteredTimeDilation))
    }
}
exports.CharacterModel = CharacterModel;
//# sourceMappingURL=CharacterModel.js.map
