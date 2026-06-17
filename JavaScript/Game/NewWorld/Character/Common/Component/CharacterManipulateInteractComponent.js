"use strict";
var CharacterManipulateInteractComponent_1, __decorate = this && this.__decorate || function (t, e, i, r) {
    var a, n = arguments.length,
        s = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (s = (n < 3 ? a(s) : 3 < n ? a(e, i, s) : a(e, i)) ||
            s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterManipulateInteractComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController"),
    CustomInteractHandler_1 = require("./InteractHandler/CustomInteractHandler"),
    MechascoutDragInteractHandler_1 = require("./InteractHandler/MechascoutDragInteractHandler"),
    PullGiantInteractHandler_1 = require("./InteractHandler/PullGiantInteractHandler"),
    QuantumDiffusionInteractHandler_1 = require("./InteractHandler/QuantumDiffusionInteractHandler"),
    StatueInteractHandler_1 = require("./InteractHandler/StatueInteractHandler"),
    PROFILE_KEY = "CharacterManipulateInteractComponent_RefreshTarget",
    MANIPULATE_VISION_ID = 1003,
    SPHERE_TRACE_RADIUS = 1,
    ragDollUsableTags = [-1347421268, 1978109078, -798481435, -154105489];
let CharacterManipulateInteractComponent = CharacterManipulateInteractComponent_1 =
    class CharacterManipulateInteractComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.vsg = void 0, this.As0 = void 0, this.Us0 = void 0, this.Ds0 = void 0, this
                .xs0 = new Map, this.$7r = new Set, this.gri = void 0, this.bsr = void 0, this.BestTargetInternal =
                void 0, this.SelectedTargetInternal = void 0, this.z7r = !0, this.CurrentPointLegal = !0, this
                .EffectPath = void 0, this.CurBuffId = void 0, this.Bbn = void 0, this.rrn = !1, this.erl = void 0,
                this.trl = void 0, this.a7r = () => {
                    var t;
                    ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId === MANIPULATE_VISION_ID ? this
                        .rrn && this.lHr(!0, "控物技能切换结束，加上对应的Tag") : (t = ModelManager_1.ModelManager.RouletteModel
                            .OnSettingExploreSkillIdList)[t.length - 1] === MANIPULATE_VISION_ID ? Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Character", 48, "请求切换控物中忽略目标清除") : (this.hHr = void 0,
                            this.lHr(!1, "切换到其他技能，清除目标，并删除对应的Tag"))
                }, this.Interacting = !1, this.rHr = void 0, this.QEl = [], this.ChooseTargetOnStartSkill = void 0,
                this.aHr = (t, e) => {
                    e ? (this.ChooseTargetOnStartSkill = this.BestTargetInternal, this.ChooseTargetOnStartSkill
                            ?.Type === IComponent_1.EExploreSkillInteractType.StatueInteractPoint && this
                            .ChooseTargetOnStartSkill.StartInteractPullStatue()) : this.ChooseTargetOnStartSkill =
                        void 0
                }, this.KEl = () => {
                    var t = -1326291748;
                    1 === ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType && this.TagComp.HasAnyTag(
                        ragDollUsableTags) ? this.TagComp.AddTag(t) : this.TagComp.RemoveTag(t)
                }
        }
        get ActorComp() {
            return this.vsg
        }
        get TagComp() {
            return this.As0
        }
        get BuffComp() {
            return this.Us0
        }
        get CreatureDataComp() {
            return this.Ds0
        }
        set hHr(t) {
            var e = void 0 !== t && this.z7r;
            e || ModelManager_1.ModelManager.ExploreModel.AutoResetSkillFinished ? e || this.lHr(e, "目标为空，或目标不合法") :
                this.rrn = !1, this.BestTargetInternal === t && this.CurrentPointLegal === this.z7r || (
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnManipulateSwitchToNewTarget,
                        void 0 !== t && this.z7r, t?.Entity, !1), this.BestTargetInternal
                    ?.TryChangeManipulateInteractPointState(0), this.BestTargetInternal = t, this
                    .CurrentPointLegal = this.z7r, this.BestTargetInternal?.TryChangeManipulateInteractPointState(
                        this.z7r ? 1 : 2), void 0 !== t && this.z7r && this.lHr(!1, "搜索到新的目标，清除掉当前Tag", !1), this
                    .z7r && (this.erl = this.trl, this.trl = this.BestTargetInternal?.MarkTagId), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Temp", 31, "[CharacterManipulateInteractComponent]刷新目标更新Tag", [
                        "MarkTagId", this.trl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.trl) :
                        "undefined"
                    ], ["PervTagId", this.erl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.erl) :
                        "undefined"
                    ]))
        }
        get hHr() {
            return this.BestTargetInternal
        }
        OnStart() {
            this.vsg = this.Entity.GetComponent(3), this.As0 = this.Entity.GetComponent(221), this.Us0 = this.Entity
                .GetComponent(188), this.Ds0 = this.Entity.GetComponent(0), this.gri = CameraController_1
                .CameraController.MainModel.FightCamera.GetComponent(5), this.EffectPath = CommonParamById_1
                .configCommonParamById.GetStringConfig("ManipulateInteractEffectPath"), this.Bbn = ModelManager_1
                .ModelManager.ManipulateInteractModel, this.InitTraceInfo(), this.dde();
            var t = this.Bs0();
            return this.xs0.set(IComponent_1.EExploreSkillInteractType.PullGiant, new PullGiantInteractHandler_1
                    .PullGiantInteractHandler(t)), this.xs0.set(IComponent_1.EExploreSkillInteractType
                    .StatueInteractPoint, new StatueInteractHandler_1.StatueInteractHandler(t)), this.xs0.set(
                    IComponent_1.EExploreSkillInteractType.Custom, new CustomInteractHandler_1
                    .CustomInteractHandler(t)), this.xs0.set(IComponent_1.EExploreSkillInteractType
                    .QuantumDiffusion, new QuantumDiffusionInteractHandler_1.QuantumDiffusionInteractHandler(t)),
                this.xs0.set(IComponent_1.EExploreSkillInteractType.MechascoutDrag,
                    new MechascoutDragInteractHandler_1.MechascoutDragInteractHandler(t)), !0
        }
        OnEnable() {
            this.hHr?.Type !== IComponent_1.EExploreSkillInteractType.RagDollCrushingRock && (this.cHr(), void 0 ===
                this.hHr) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnManipulateSwitchToNewTarget, !1, void 0, !1)
        }
        OnTick(t) {
            Global_1.Global.BaseCharacter === this.ActorComp.Actor && (this._Hr(-1726247959, 0 < this.Bbn
                .InRangePoints.size), this.uHr() ? this.cHr() : this.mHr())
        }
        cHr() {
            if (this.Bbn.InRangePoints.size <= 0 || this.Interacting) this.rrn = !1, this.hHr = void 0;
            else {
                this.$7r.clear(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, this.ActorComp
                    .ActorLocation), this.z7r = !0;
                var i = new Set;
                for (const s of this.Bbn.InRangePoints) s.Valid ? s.IsLocked || s.IsForbidden || (s
                .CheckCondition() ? this.x1h(s.MatchRoleOption) && s.TypeSpecialCheck() && this.$7r.add(s) :
                    this.hHr === s && this.mHr()) : i.add(s);
                for (const o of i) this.Bbn.InRangePoints.delete(o);
                var r, a = this.ActorComp.ActorLocationProxy;
                let t = -MathUtils_1.MathUtils.MaxFloat,
                    e = void 0;
                for (const h of this.$7r) {
                    var n = h.GetLockWeight(a);
                    n > t && (t = n, e = h)
                }
                if (e = t === -MathUtils_1.MathUtils.MaxFloat ? void 0 : e)
                    if (this.ProjectWorldLocationToScreenPosition(e.Location)) return TraceElementCommon_1
                        .TraceElementCommon.SetEndLocation(this.bsr, e.Location.ToUeVectorOld()), r =
                        TraceElementCommon_1.TraceElementCommon.SphereTrace(this.bsr, PROFILE_KEY), e
                        .CheckTraceResult(r, this.bsr) && (this.z7r = !1), this.hHr = e, void(this.z7r ?
                            ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId !==
                            MANIPULATE_VISION_ID ? this.rrn = !0 : this.lHr(!0, "搜索到目标且不需要切换技能，添加Tag") : (this
                                .rrn = !1, ModelManager_1.ModelManager.ExploreModel.AutoResetSkillFinished &&
                                this.lHr(!1, "搜索到目标，但不合法，删除Tag")));
                this.hHr = void 0, this.rrn = !1, ModelManager_1.ModelManager.ExploreModel.AutoResetSkillFinished &&
                    this.lHr(!1, "没有搜索到目标且不需要切换技能，删除Tag")
            }
        }
        ProjectWorldLocationToScreenPosition(t) {
            return this.gri.CheckPositionInScreen(t, this.gri.CameraAdjustController.CheckInScreenMinX, this.gri
                .CameraAdjustController.CheckInScreenMaxX, this.gri.CameraAdjustController.CheckInScreenMinY,
                this.gri.CameraAdjustController.CheckInScreenMaxY)
        }
        uHr() {
            return Global_1.Global.BaseCharacter === this.ActorComp.Actor && (CharacterManipulateInteractComponent_1
                .dHr ? !this.TagComp.HasTag(283451623) && !!this.TagComp.HasTag(-1898186757) : (ModelManager_1
                    .ModelManager.RouletteModel.UnlockExploreSkillDataMap.has(MANIPULATE_VISION_ID) && (
                        CharacterManipulateInteractComponent_1.dHr = !0), !1))
        }
        x1h(t) {
            return !t || t.length <= 0 ? !ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam :
                SceneTeamController_1.SceneTeamController.IsMatchRoleOption(t)
        }
        mHr() {
            this.hHr = void 0, this.rrn = !1
        }
        InitTraceInfo() {
            this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.bsr.WorldContextObject = this
                .ActorComp.Owner, this.bsr.bIsSingle = !1, this.bsr.bIgnoreSelf = !0, this.bsr.SetTraceTypeQuery(
                    QueryTypeDefine_1.KuroTraceTypeQuery.Visible), this.bsr.Radius = SPHERE_TRACE_RADIUS
        }
        dde() {
            if (this.TagComp?.Valid) {
                this.rHr = this.TagComp?.ListenForTagAddOrRemove(-182189170, this.aHr);
                for (const e of ragDollUsableTags) {
                    var t = this.TagComp.ListenForTagAddOrRemove(e, this.KEl);
                    t && this.QEl.push(t)
                }
            }
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.KEl), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.a7r)
        }
        Cde() {
            this.rHr && this.rHr.EndTask();
            for (const t of this.QEl) t.EndTask();
            this.QEl.length = 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnUpdateSceneTeam, this
                .KEl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.KEl),
                EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.a7r) &&
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.a7r)
        }
        lHr(t, e, i = !0) {
            var r;
            (this.trl || this.erl) && (r = this.trl ?? this.erl, t ? this.TagComp.HasTag(r) || (this.TagComp.AddTag(
                r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "AddOrRemoveMarkingTag", [
                "MarkTagId", this.trl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.trl) :
                "undefined"
            ], ["PervTagId", this.erl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.erl) :
                "undefined"
            ], ["Reason", e], ["isAdd", t])) : (this.TagComp.HasTag(r) && (this.TagComp.RemoveTag(r), Log_1.Log
                .CheckInfo()) && Log_1.Log.Info("Temp", 31, "AddOrRemoveMarkingTag", ["MarkTagId", this
                .trl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.trl) : "undefined"
            ], ["PervTagId", this.erl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.erl) :
                "undefined"
            ], ["Reason", e], ["isAdd", t]), i && void 0 !== this.trl && (this.trl = void 0, Log_1.Log
                .CheckInfo()) && Log_1.Log.Info("Temp", 31,
                "[CharacterManipulateInteractComponent] AddOrRemoveMarkingTag ClearTagId", ["MarkTagId",
                    this.trl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.trl) : "undefined"
                ], ["PervTagId", this.erl ? GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.erl) :
                    "undefined"
                ])))
        }
        OnClear() {
            return this.vsg = void 0, this.As0 = void 0, this.Cde(), !0
        }
        StartPullGiantInteract() {
            return this.xs0.get(IComponent_1.EExploreSkillInteractType.PullGiant)
                .Start()
        }
        EndPullGiantInteract() {
            this.xs0.get(IComponent_1.EExploreSkillInteractType.PullGiant)
                .End()
        }
        StartStatueInteract() {
            return this.xs0.get(IComponent_1.EExploreSkillInteractType.StatueInteractPoint)
                .Start()
        }
        EndStatueInteract() {
            this.xs0.get(IComponent_1.EExploreSkillInteractType.StatueInteractPoint)
                .End()
        }
        StartCustomInteract() {
            return this.xs0.get(IComponent_1.EExploreSkillInteractType.Custom)
                .Start()
        }
        EndCustomInteract() {
            this.xs0.get(IComponent_1.EExploreSkillInteractType.Custom)
                .End()
        }
        QuantumDiffusionInteract() {
            this.xs0.get(IComponent_1.EExploreSkillInteractType.QuantumDiffusion)
                .Start()
        }
        StartMechascoutDragInteract() {
            return this.xs0.get(IComponent_1.EExploreSkillInteractType.MechascoutDrag)
                .Start()
        }
        EndMechascoutDragInteract() {
            this.xs0.get(IComponent_1.EExploreSkillInteractType.MechascoutDrag)
                .End()
        }
        Bs0() {
            return this
        }
        CheckBeforeInteract(t) {
            return this.BestTargetInternal?.Type !== t && this.SelectedTargetInternal?.Type !== t ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 48, "[CheckInteractTarget] 当前选中目标类型不匹配"), !1) : !(
                !this.CurrentPointLegal || (this.ChooseTargetOnStartSkill?.Valid || this.BestTargetInternal
                    ?.Valid ? this.Interacting && (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 48,
                        "[CheckInteractTarget] 当前角色已经在交互中"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Character", 48, "[CheckInteractTarget] 当前没有选中任何目标"), 1)))
        }
        SpawnEffect() {
            var t, e = (this.SelectedTargetInternal?.Entity.GetComponent(1))
                ?.ActorTransform;
            e && (t = this.ActorComp?.ActorLocation) && (e.SetRotation(new UE.Quat(UE.KismetMathLibrary
                .D_FindLookAtRotation(t, e.GetLocation()))), EffectSystem_1.EffectSystem.SpawnEffect(
                GlobalData_1.GlobalData.World, e, this.EffectPath,
                "[CharacterManipulateInteractComponent.SpawnEffect]", new EffectContext_1.EffectContext(this
                    .Entity.Id)))
        }
        RequestInteractAction() {
            var t, e = this.SelectedTargetInternal?.CreatureDataId;
            void 0 !== e && (!(t = this.SelectedTargetInternal?.InteractActions) || t.length <= 0 ? Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("SceneItem", 31,
                    "[CharacterManipulateInteractComponent]请求执行的行为组为空", ["PbDataId", this.SelectedTargetInternal
                        ?.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ]) : ((t = Protocol_1.Aki.Protocol.Jhf.create())
                    .F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(16024, t, t => {
                        this.SelectedTargetInternal = void 0, t.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs &&
                            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t
                                .Cvs, 19147)
                    })))
        }
        GetTargetLocation() {
            return this.SelectedTargetInternal?.Location ?? this.hHr.Location
        }
        _Hr(t, e) {
            !this.TagComp.HasTag(t) && e ? this.TagComp.AddTag(t) : this.TagComp.HasTag(t) && !e && this.TagComp
                .RemoveTag(t)
        }
        ClearTarget() {
            this.lHr(!1, "切换角色时清除Tag"), this.BestTargetInternal = void 0
        }
        SetDataFromOldRole(t) {
            t = t.Entity.GetComponent(73);
            this.hHr = t.hHr, this.lHr(!0, "切换角色时继承目标并加上Tag")
        }
        CheckCurrentTargetCanInteract() {
            var t = this.ChooseTargetOnStartSkill ?? this.BestTargetInternal;
            return !!t?.Valid && t.OnlineTypeCanInteract
        }
        get GetCurrentTarget() {
            return this.ChooseTargetOnStartSkill ?? this.BestTargetInternal
        }
    };
CharacterManipulateInteractComponent.dHr = !1, CharacterManipulateInteractComponent =
    CharacterManipulateInteractComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(73)],
        CharacterManipulateInteractComponent), exports.CharacterManipulateInteractComponent =
    CharacterManipulateInteractComponent;
//# sourceMappingURL=CharacterManipulateInteractComponent.js.map
