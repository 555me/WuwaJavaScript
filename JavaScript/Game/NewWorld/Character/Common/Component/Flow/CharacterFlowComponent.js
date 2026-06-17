"use strict";
var __decorate = this && this.__decorate || function (t, i, o, e) {
    var r, s = arguments.length,
        n = s < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, o, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(i, o, n) : r(i, o)) ||
            n);
    return 3 < s && n && Object.defineProperty(i, o, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterFlowComponent = void 0;
const EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    Global_1 = require("../../../../../Global"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    CharacterFlowLogic_1 = require("./CharacterFlowLogic"),
    DynamicFlowController_1 = require("./DynamicFlowController");
let CharacterFlowComponent = class CharacterFlowComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.HeadInfoComp = void 0, this.FlowLogic = void 0, this
            .IsInit = !1, this.IsEnter = !1, this.FlowData = void 0, this.IsPlayDynamicFlow = !1, this
            .FlowRange = new DynamicFlowController_1.FlowTriggerRange, this.TmpVector = Vector_1.Vector.Create()
    }
    OnStart() {
        this.ActorComp = this.Entity.GetComponent(1), this.HeadInfoComp = this.Entity.GetComponent(89);
        var t = this.ActorComp?.CreatureData.GetPbEntityInitData();
        return t && (this.FlowData = (0, IComponent_1.getComponent)(t.ComponentsData, "BubbleComponent"), this
            .InitFlowLogic(this.FlowData), this.InitCachedDynamicFlow(), this.HeadInfoComp
            ?.UpdateDialogScale(this.FlowData?.Scale ?? .5)), !0
    }
    OnActivate() {
        var t;
        this.ActorComp && ((t = new DynamicFlowController_1.DynamicFlowActorInfo)
            .PbDataId = this.ActorComp.CreatureData.GetPbDataId(), t.CreatureId = this.ActorComp
            .CreatureData.GetCreatureDataId(), t = DynamicFlowController_1.DynamicFlowController
            .GetDynamicFlowByMasterActorInfo(t)) && this.PlayDynamicFlowBegin(t)
    }
    OnClear() {
        var t;
        return this.IsPlayDynamicFlow && ((t = new DynamicFlowController_1.DynamicFlowActorInfo)
            .PbDataId = this.ActorComp.CreatureData.GetPbDataId(), t.CreatureId = this.ActorComp
            .CreatureData.GetCreatureDataId(), DynamicFlowController_1.DynamicFlowController
            .RemoveDynamicFlow(t)), !0
    }
    InitFlowLogic(t) {
        t && (this.FlowLogic = new CharacterFlowLogic_1.CharacterFlowLogic(this.ActorComp, t), this.FlowRange
            .Init(this.ActorComp.ActorTransform), this.InitFlowLogicRange(this.FlowData?.EnterRange, this
                .FlowData?.LeaveRange, this.FlowData?.TriggerCylinderConfig), this.IsEnter = !1, this
            .IsInit = !0)
    }
    InitFlowLogicRange(t, i, o) {
        return !(!this.FlowData || !this.FlowLogic || (t = ControllerHolder_1.ControllerHolder
            .DynamicFlowController.GetRangeInfoFromConfig(t ?? this.FlowData.EnterRange, i ?? this
                .FlowData.LeaveRange, o), this.FlowRange.ResetRange(t), 0))
    }
    InitCachedDynamicFlow() {
        var t = this.ActorComp.CreatureData,
            i = t.ComponentDataMap.get("Oys")
            ?.Oys?.RIs;
        if (i)
            for (const r of i) {
                var o = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(r.LIs);
                if (o) {
                    var e = t.GetCreatureDataId(),
                        e = o.EntityIds.length ? DynamicFlowController_1.DynamicFlowController
                        .CreateCharacterFlowData(o) : DynamicFlowController_1.DynamicFlowController
                        .CreateCharacterFlowDataForMasterCreatureId(e, o);
                    DynamicFlowController_1.DynamicFlowController.AddDynamicFlow(e);
                    break
                }
            }
    }
    CheckCondition() {
        return !!this.FlowData && !!this.IsInit && !(!this.FlowLogic.HasValidFlow() && !this
            .IsPlayDynamicFlow || !this.ActorComp?.Owner?.IsValid() || !Global_1.Global.BaseCharacter || (
                this.ActorComp.Owner.bHidden || !this.HeadInfoComp?.CanShowHeadItem()) && (this
                .ForceStopFlow(), 1))
    }
    OnTick(t) {
        var i;
        this.CheckCondition() && (i = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy,
            this.FlowRange.IsInRangeInner(i) ? (this.IsEnter || this.FlowLogic.IsPlaying || (this.FlowLogic
                .EnableUpdate = !0), this.IsEnter = !0, this.FlowLogic.IsPause = !1) : this.FlowRange
            .IsInRangeOuter(i) ? (this.IsEnter = !1, this.FlowLogic.IsPause = !0) : this.ForceStopFlow(),
            this.FlowLogic.Tick(t * MathUtils_1.MathUtils.MillisecondToSecond))
    }
    RemoveFlowActions() {
        this.FlowLogic?.HideDialogueText()
    }
    ResetFlowPlayCoolDownTime() {
        this.FlowLogic && this.FlowLogic.ResetWaitTime()
    }
    ForceStopFlow() {
        this.IsEnter = !1, this.FlowLogic && (this.FlowLogic.IsPause = !0, this.FlowLogic.IsPlaying) && this
            .FlowLogic.StopFlow()
    }
    IsPlayingFlow() {
        return this.FlowLogic?.IsShowDialogue() ?? !1
    }
    PlayDynamicFlowBegin(t) {
        this.ForceStopFlow(), this.IsPlayDynamicFlow = !0, this.InitFlowLogicRange(t.BubbleData?.EnterRadius, t
            .BubbleData?.LeaveRadius, t.BubbleData?.TriggerCylinderConfig), this.ResetFlowPlayCoolDownTime()
    }
    PlayDynamicFlowEnd() {
        this.IsPlayDynamicFlow && (this.ForceStopFlow(), this.IsPlayDynamicFlow = !1, this.InitFlowLogicRange(
            this.FlowData?.EnterRange, this.FlowData?.LeaveRange, this.FlowData?.TriggerCylinderConfig))
    }
};
CharacterFlowComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(34)], CharacterFlowComponent), exports
    .CharacterFlowComponent = CharacterFlowComponent;
//# sourceMappingURL=CharacterFlowComponent.js.map
