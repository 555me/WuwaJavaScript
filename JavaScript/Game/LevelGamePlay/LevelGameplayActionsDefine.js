"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActionSpawnDestructibleActorWithTrackCapability = exports.ActionInteractGravityFlip = exports.ActionInteractFan = exports.ActionSpawnBlueprintActor = exports.ActionTimeTrackControl = exports.ActionBtGm = exports.ActionOpenAdvice = exports.ActionPlotChangeRole = exports.ActionPickupDropItem = exports.ActionBubbleData = exports.ActionPlayBubble = exports.ActionEnterSequenceCamera = exports.ActionPlotInterludeAction = exports.ActionSetSeqCameraTransform = exports.ActionSetNpcPosition = exports.EntityPositionData = exports.ActionMoveToLocation = exports.ActionDeliverQuestBehavior = exports.ActionSubmitQuestBehavior = exports.ActionSendGameplayEvent = exports.UltraSkillInteract = exports.ActionCaptureRequest = exports.BreakWeakness = exports.ActionExecution = exports.CommonInteractOption = exports.optionTypeLogString = exports.CommonInteractActions = exports.CommonActionInfo = void 0;
const Protocol_1 = require("../../Core/Define/Net/Protocol");
Vector_1 = require("../../Core/Utils/Math/Vector");
IAction_1 = require("../../UniverseEditor/Interface/IAction");
ModelManager_1 = require("../Manager/ModelManager");
LevelGeneralContextDefine_1 = require("./LevelGeneralContextDefine");
class CommonActionInfo
{
    constructor()
    {
        this.Name = void 0;
        this.Params = void 0;
        this.ActionGuid = void 0
    }
}
exports.CommonActionInfo = CommonActionInfo;
class CommonInteractActions
{
    constructor()
    {
        this.Actions = void 0;
        this.Type = "Actions"
    }
}
exports.CommonInteractActions = CommonInteractActions;
exports.optionTypeLogString = {
    [0]: "基础交互",
    1: "动态交互",
    2: "随机交互"
};
class CommonInteractOption
{
    constructor()
    {
        this.Type = void 0;
        this.Icon = void 0;
        this.DoIntactType = void 0;
        this.Range = 0;
        this.Context = void 0;
        this.InstanceId = 0;
        this.OptionType = 0;
        this.ContentType = 0;
        this.CustomOptionType = 0;
        this.k_h = !1;
        this.IsUniqueness = !1;
        this.UniequenessType = IAction_1.EInteractUniqueness.Closest;
        this.OptionContentId = 0;
        this.SortWeight = 0;
        this.DelayRemove = !1;
        this.ConditionCheck = !1;
        this.LockTips = void 0;
        this.Offset = void 0;
        this.ConfirmBox = void 0;
        this.OptionLockTypeList = void 0;
        this.LongPressInteractConfig = void 0;
        this.KeepInRecall = !1
    }
    get Disabled()
    {
        let t = 0;
        return 6 === this.Context?.Type && this.Context.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest ? t = this.Context.TreeConfigId : 2 === this.Context?.Type && (t = this.Context.QuestId), t ? ModelManager_1.ModelManager.QuestNewModel.CheckNeedBanQuestPushByFocusMode(t) : this.k_h
    }
    Init(t, o, s, i, e, r; c = 0; n = 0; a = !1, h)
    {
        this.InstanceId = t;
        this.Guid = o.Guid;
        this.Type = o.Type;
        this.Icon = o.Icon;
        this.TidContent = o.TidContent;
        this.Condition = o.Condition;
        this.Context = LevelGeneralContextDefine_1.GeneralContext.Copy(s);
        this.Range = i;
        this.DoIntactType = e;
        this.OptionType = r;
        this.CustomOptionType = c;
        this.ContentType = n;
        this.DelayRemove = a;
        this.LockTips = h;
        this.ConfirmBox = o.ConfirmBox;
        this.Offset = Vector_1.Vector.Create(o.InteractPointOffset?.X ?? 0, o.InteractPointOffset?.Y ?? 0, o.InteractPointOffset?.Z ?? 0);
        this.ConditionCheck = !1;
        this.OptionLockTypeList = o.OptionLockTypeList;
        this.LongPressInteractConfig = o.LongPressInteractConfig;
        this.KeepInRecall = o.KeepInRecall ?? !1, o.UniquenessTest ? (this.IsUniqueness = !0; this.UniequenessType = o.UniquenessTest) : this.IsUniqueness = !1
    }
    Dispose()
    {
        this.Context && (this.Context.Release(); this.Context = void 0);
        this.Condition = void 0;
        this.TidContent = void 0
    }
    SetDisable(t)
    {
        this.k_h = t
    }
}
exports.CommonInteractOption = CommonInteractOption;
class ActionExecution
{
    constructor()
    {
        this.SuccessEvent = void 0
    }
}
exports.ActionExecution = ActionExecution;
class BreakWeakness
{
    constructor()
    {
        this.SuccessEvent = void 0
    }
}
exports.BreakWeakness = BreakWeakness;
class ActionCaptureRequest
{
    constructor()
    {
        this.SuccessEvent = void 0
    }
}
exports.ActionCaptureRequest = ActionCaptureRequest;
class UltraSkillInteract
{}
exports.UltraSkillInteract = UltraSkillInteract;
class ActionSendGameplayEvent
{
    constructor()
    {
        this.Tag = void 0;
        this.Both = !1
    }
}
exports.ActionSendGameplayEvent = ActionSendGameplayEvent;
class ActionSubmitQuestBehavior
{
    constructor()
    {
        this.Callback = void 0
    }
}
exports.ActionSubmitQuestBehavior = ActionSubmitQuestBehavior;
class ActionDeliverQuestBehavior
{
    constructor()
    {
        this.Items = void 0;
        this.DescText = "";
        this.EntityId = 0
    }
}
exports.ActionDeliverQuestBehavior = ActionDeliverQuestBehavior;
class ActionMoveToLocation
{
    constructor()
    {
        this.ToLocation = void 0;
        this.MoveState = 0;
        this.IsNavigation = !1;
        this.IsFly = !1;
        this.DebugMode = !1;
        this.MoveSpeed = 0
    }
}
exports.ActionMoveToLocation = ActionMoveToLocation;
class EntityPositionData
{
    constructor(t, o)
    {
        this.EntityId = t;
        this.Pos = o
    }
}
exports.EntityPositionData = EntityPositionData;
class ActionSetNpcPosition
{
    constructor()
    {
        this.EntityData = void 0;
        this.IsCenterPosition = !0
    }
}
exports.ActionSetNpcPosition = ActionSetNpcPosition;
class ActionSetSeqCameraTransform
{
    constructor()
    {
        this.Transform = void 0
    }
}
exports.ActionSetSeqCameraTransform = ActionSetSeqCameraTransform;
class ActionPlotInterludeAction
{
    constructor()
    {
        this.FadeInTime = 0;
        this.FadeOutTime = 0;
        this.ActionList = void 0
    }
}
exports.ActionPlotInterludeAction = ActionPlotInterludeAction;
class ActionEnterSequenceCamera
{
    constructor()
    {
        this.ShouldEnter = !1
    }
}
exports.ActionEnterSequenceCamera = ActionEnterSequenceCamera;
class ActionPlayBubble
{
    constructor()
    {
        this.Condition = void 0;
        this.Flow = void 0
    }
}
exports.ActionPlayBubble = ActionPlayBubble;
class ActionBubbleData
{
    constructor()
    {
        this.FlowIndex = {
            FlowListName: "",
            FlowId: 0
        };
        this.WaitTime = 0
    }
}
exports.ActionBubbleData = ActionBubbleData;
class ActionPickupDropItem
{
    constructor()
    {
        this.EntityId = 0
    }
}
exports.ActionPickupDropItem = ActionPickupDropItem;
class ActionPlotChangeRole
{
    constructor()
    {
        this.Enable = !1
    }
}
exports.ActionPlotChangeRole = ActionPlotChangeRole;
class ActionOpenAdvice
{
    constructor()
    {
        this.EntityId = 0
    }
}
exports.ActionOpenAdvice = ActionOpenAdvice;
class ActionBtGm
{
    constructor()
    {
        this.ActualEventType = ""
    }
}
exports.ActionBtGm = ActionBtGm;
class ActionTimeTrackControl
{
    constructor()
    {
        this.EntityId = 0;
        this.ConfigIndex = 0
    }
}
exports.ActionTimeTrackControl = ActionTimeTrackControl;
class ActionSpawnBlueprintActor
{
    constructor(t)
    {
        this.SpawnBlueprintParam = t
    }
}
exports.ActionSpawnBlueprintActor = ActionSpawnBlueprintActor;
class ActionInteractFan
{
    constructor()
    {
        this.EntityId = 0
    }
}
exports.ActionInteractFan = ActionInteractFan;
class ActionInteractGravityFlip
{
    constructor()
    {
        this.EntityId = 0
    }
}
exports.ActionInteractGravityFlip = ActionInteractGravityFlip;
class ActionSpawnDestructibleActorWithTrackCapability
{
    constructor(t)
    {
        this.SpawnDestructibleParam = t
    }
}
exports.ActionSpawnDestructibleActorWithTrackCapability = ActionSpawnDestructibleActorWithTrackCapability;
//# sourceMappingURL=LevelGameplayActionsDefine.js.map
