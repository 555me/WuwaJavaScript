"use strict";
var __decorate = this && this.__decorate || function (t, i, o, e)
{
    var s;
    r = arguments.length;
    h = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, o, e);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (r < 3 ? s(h) : 3 < r ? s(i, o, h) : s(i, o)) || h);
    return 3 < r && h && Object.defineProperty(i, o, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterFlowComponent = void 0;
const EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
Global_1 = require("../../../../../Global");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
CharacterFlowLogic_1 = require("./CharacterFlowLogic");
DynamicFlowController_1 = require("./DynamicFlowController");
let CharacterFlowComponent = class CharacterFlowComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.HeadInfoComp = void 0;
        this.FlowLogic = void 0;
        this.IsInit = !1;
        this.IsEnter = !1;
        this.FlowData = void 0;
        this.IsPlayDynamicFlow = !1;
        this.IsRangeFollowEntity = !1;
        this.FlowRange = new DynamicFlowController_1.FlowTriggerRange;
        this.StaticFlowRangePosition = Vector_1.Vector.Create()
    }
    OnStart()
    {
        this.ActorComp = this.Entity.GetComponent(1);
        this.HeadInfoComp = this.Entity.GetComponent(90);
        var t = this.ActorComp?.CreatureData.GetPbEntityInitData();
        return t && (this.FlowData = (0, IComponent_1.getComponent)(t.ComponentsData, "BubbleComponent"); this.InitFlowLogic(this.FlowData); this.IsRangeFollowEntity = this.FlowData?.IsRangeFollowEntity ?? !1; this.InitCachedDynamicFlow(); this.HeadInfoComp?.UpdateDialogScale(this.FlowData?.Scale ?? .5)), !0
    }
    OnActivate()
    {
        var t;
        this.ActorComp && ((t = new DynamicFlowController_1.DynamicFlowActorInfo).PbDataId = this.ActorComp.CreatureData.GetPbDataId(); t.CreatureId = this.ActorComp.CreatureData.GetCreatureDataId(); t = DynamicFlowController_1.DynamicFlowController.GetDynamicFlowByMasterActorInfo(t)) && this.PlayDynamicFlowBegin(t)
    }
    OnClear()
    {
        var t;
        return this.IsPlayDynamicFlow && ((t = new DynamicFlowController_1.DynamicFlowActorInfo).PbDataId = this.ActorComp.CreatureData.GetPbDataId(); t.CreatureId = this.ActorComp.CreatureData.GetCreatureDataId(), DynamicFlowController_1.DynamicFlowController.RemoveDynamicFlow(t)), !0
    }
    InitFlowLogic(t)
    {
        t && (this.FlowLogic = new CharacterFlowLogic_1.CharacterFlowLogic(this.ActorComp, t); t = this.ActorComp.ActorTransform; this.FlowRange.Init(t); this.StaticFlowRangePosition.FromUeVector(t.GetLocation()); this.InitFlowLogicRange(this.FlowData?.EnterRange; this.FlowData?.LeaveRange; this.FlowData?.TriggerCylinderConfig); this.IsEnter = !1; this.IsInit = !0)
    }
    InitFlowLogicRange(t, i, o)
    {
        return !(!this.FlowData || !this.FlowLogic || (t = ControllerHolder_1.ControllerHolder.DynamicFlowController.GetRangeInfoFromConfig(t ?? this.FlowData.EnterRange, i ?? this.FlowData.LeaveRange, o); this.FlowRange.ResetRange(t), 0))
    }
    InitCachedDynamicFlow()
    {
        var t = this.ActorComp.CreatureData;
        i = t.ComponentDataMap.get("Oys")?.Oys?.RIs;
        if (i)
            for (const s of i)
            {
                var o = ConfigManager_1.ConfigManager.BubbleConfig.GetBubbleData(s.LIs);
                if (o)
                {
                    var e = t.GetCreatureDataId();
                    e = o.EntityIds.length ? DynamicFlowController_1.DynamicFlowController.CreateCharacterFlowData(o) : DynamicFlowController_1.DynamicFlowController.CreateCharacterFlowDataForMasterCreatureId(e, o);
                    DynamicFlowController_1.DynamicFlowController.AddDynamicFlow(e);
                    break
                }
            }
    }
    CheckCondition()
    {
        return !!this.FlowData && !!this.IsInit && !(!this.FlowLogic.HasValidFlow() && !this.IsPlayDynamicFlow || !this.ActorComp?.Owner?.IsValid() || !Global_1.Global.BaseCharacter || (this.ActorComp.Owner.bHidden || !this.HeadInfoComp?.CanShowHeadItem()) && (this.ForceStopFlow(), 1))
    }
    OnTick(t)
    {
        var i;
        this.CheckCondition() && (this.IsRangeFollowEntity && this.FlowRange.UpdateLocation(this.ActorComp.ActorLocationProxy); i = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy; this.FlowRange.UpdateLocation(this.ActorComp.ActorLocationProxy); this.FlowRange.IsInRangeInner(i) ? (this.IsEnter || this.FlowLogic.IsPlaying || (this.FlowLogic.EnableUpdate = !0); this.IsEnter = !0; this.FlowLogic.IsPause = !1) : this.FlowRange.IsInRangeOuter(i) ? (this.IsEnter = !1; this.FlowLogic.IsPause = !0) : this.ForceStopFlow(); this.FlowLogic.Tick(t * MathUtils_1.MathUtils.MillisecondToSecond))
    }
    RemoveFlowActions()
    {
        this.FlowLogic?.HideDialogueText()
    }
    ResetFlowPlayCoolDownTime()
    {
        this.FlowLogic && this.FlowLogic.ResetWaitTime()
    }
    ForceStopFlow()
    {
        this.IsEnter = !1;
        this.FlowLogic && (this.FlowLogic.IsPause = !0; this.FlowLogic.IsPlaying) && this.FlowLogic.StopFlow()
    }
    IsPlayingFlow()
    {
        return this.FlowLogic?.IsShowDialogue() ?? !1
    }
    PlayDynamicFlowBegin(t)
    {
        this.ForceStopFlow();
        this.IsPlayDynamicFlow = !0;
        this.IsRangeFollowEntity = t.BubbleData?.IsRangeFollowEntity ?? !1;
        this.FlowRange.UpdateLocation(this.ActorComp.ActorLocationProxy);
        this.InitFlowLogicRange(t.BubbleData?.EnterRadius, t.BubbleData?.LeaveRadius, t.BubbleData?.TriggerCylinderConfig);
        this.ResetFlowPlayCoolDownTime()
    }
    PlayDynamicFlowEnd()
    {
        this.IsPlayDynamicFlow && (this.ForceStopFlow(); this.IsPlayDynamicFlow = !1; this.IsRangeFollowEntity = this.FlowData?.IsRangeFollowEntity ?? !1; this.InitFlowLogicRange(this.FlowData?.EnterRange; this.FlowData?.LeaveRange; this.FlowData?.TriggerCylinderConfig); this.FlowRange.UpdateLocation(this.IsRangeFollowEntity ? this.ActorComp.ActorLocationProxy : this.StaticFlowRangePosition))
    }
};
CharacterFlowComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(34)], CharacterFlowComponent);
exports.CharacterFlowComponent = CharacterFlowComponent;
//# sourceMappingURL=CharacterFlowComponent.js.map
