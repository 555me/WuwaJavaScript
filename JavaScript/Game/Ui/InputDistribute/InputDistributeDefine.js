"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.AXIS_TOLERANCE = exports.inputDistributeEvents = exports.keyTagMap = exports.touchTagMap = exports
    .initializeInputDistributeTagDefine = exports.inputDistributeTagDefine = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine"),
    InputMappingsDefine_1 = require("./InputMappingsDefine");
exports.inputDistributeTagDefine = {
    FightInputRootTag: "FightInputRoot",
    FightInputRoot: {
        ActionInputTag: "FightInputRoot.FightInput.ActionInput",
        ActionInput: {
            CharacterSkillInputTag: "FightInputRoot.FightInput.ActionInput.CharacterSkillInput",
            VehicleMusicInputTag: "FightInputRoot.FightInput.ActionInput.VehicleMusicInputTag"
        },
        AxisInputTag: "FightInputRoot.FightInput.AxisInput",
        AxisInput: {
            CameraInputTag: "FightInputRoot.FightInput.AxisInput.CameraInput",
            CameraInput: {
                CameraRotationTag: "FightInputRoot.FightInput.AxisInput.CameraInput.CameraRotation",
                CameraZoomTag: "FightInputRoot.FightInput.AxisInput.CameraInput.CameraZoom"
            },
            MoveInputTag: "FightInputRoot.FightInput.AxisInput.MoveInput"
        }
    },
    InteractionRootTag: "InteractionRoot",
    UiInputRootTag: "UiInputRoot",
    UiInputRoot: {
        ShortcutKeyTag: "UiInputRoot.ShortcutKeyTag",
        NavigationTag: "UiInputRoot.Navigation",
        MouseInputTag: "UiInputRoot.MouseInputTag"
    },
    BlockAllInputTag: "BlockAllInputTag"
}, exports.initializeInputDistributeTagDefine = [{
    Tag: exports.inputDistributeTagDefine.FightInputRootTag,
    ParentTag: void 0
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.ActionInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRootTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.ActionInput.CharacterSkillInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.ActionInputTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.ActionInput.VehicleMusicInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.ActionInputTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.AxisInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRootTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.AxisInputTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraRotationTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraZoomTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag
}, {
    Tag: exports.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag,
    ParentTag: exports.inputDistributeTagDefine.FightInputRoot.AxisInputTag
}, {
    Tag: exports.inputDistributeTagDefine.InteractionRootTag,
    ParentTag: void 0
}, {
    Tag: exports.inputDistributeTagDefine.UiInputRootTag,
    ParentTag: void 0
}, {
    Tag: exports.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag,
    ParentTag: exports.inputDistributeTagDefine.UiInputRootTag
}, {
    Tag: exports.inputDistributeTagDefine.UiInputRoot.MouseInputTag,
    ParentTag: exports.inputDistributeTagDefine.UiInputRootTag
}, {
    Tag: exports.inputDistributeTagDefine.UiInputRoot.NavigationTag,
    ParentTag: exports.inputDistributeTagDefine.UiInputRootTag
}, {
    Tag: exports.inputDistributeTagDefine.BlockAllInputTag,
    ParentTag: void 0
}], exports.touchTagMap = new Map([
    [InputMappingsDefine_1.touchIdMappings.Touch1, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch2, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch3, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch4, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch5, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch6, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch7, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch8, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch9, void 0],
    [InputMappingsDefine_1.touchIdMappings.Touch10, void 0]
]), exports.keyTagMap = new Map([
    [InputMappingsDefine_1.keyMappings.AndroidBack, void 0],
    [InputMappingsDefine_1.keyMappings.C, void 0]
]), exports.inputDistributeEvents = [EventDefine_1.EEventName.OnAddNotAllowFightInputViewName, EventDefine_1
    .EEventName.OnRemoveNotAllowFightInputViewName, EventDefine_1.EEventName.OnClearNotAllowFightInputViewName,
    EventDefine_1.EEventName.ShowHUD, EventDefine_1.EEventName.HideHUD, EventDefine_1.EEventName.ReConnectBegin,
    EventDefine_1.EEventName.ReConnectSuccess, EventDefine_1.EEventName.LogOut, EventDefine_1.EEventName
    .OnShowMouseCursor, EventDefine_1.EEventName.OnStartLoadingState, EventDefine_1.EEventName.OnFinishLoadingState,
    EventDefine_1.EEventName.WorldDone, EventDefine_1.EEventName.ResetModuleByResetToBattleView, EventDefine_1
    .EEventName.SdkKick, EventDefine_1.EEventName.CharOnRoleDrown, EventDefine_1.EEventName.OnPlotWaitViewDone,
    EventDefine_1.EEventName.ShowTypeChange, EventDefine_1.EEventName.OnCameraSequenceSetUiVisible, EventDefine_1
    .EEventName.OnEnterTransitionMap, EventDefine_1.EEventName.OnSequenceCameraStatus, EventDefine_1.EEventName
    .OnOnlyAllowFightInputStateChanged
], exports.AXIS_TOLERANCE = .02;
//# sourceMappingURL=InputDistributeDefine.js.map
