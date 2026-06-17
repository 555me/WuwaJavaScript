"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsCharacterController = void 0;
const UE = require("ue"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    Vector2D_1 = require("../../Core/Utils/Math/Vector2D"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../Ui/UiLayer"),
    TsBasePlayerController_1 = require("./TsBasePlayerController"),
    TsPureUiKeyHandle_1 = require("./TsPureUiKeyHandle"),
    LEFT_BARACKET_NAME = new UE.FName("LeftBracket"),
    RIGHT_BARACKET_NAME = new UE.FName("RightBracket");
class TsCharacterController extends TsBasePlayerController_1.TsBasePlayerController {
    constructor() {
        super(...arguments), this.CursorInputVector = void 0, this.MoveInputVector = void 0, this
            .TsUiKeyHandle = void 0
    }
    Constructor() {
        super.Constructor(), this.CursorInputVector = void 0, this.MoveInputVector = void 0, this
            .TsUiKeyHandle = void 0
    }
    OnCSharpReceiveBeginPlay() {
        super.ReceiveBeginPlay(), this.ChangeRotationOnPossess = !1, this.bShowMouseCursor = Info_1.Info
            .IsInKeyBoard(), UE.KuroInputFunctionLibrary.ApplyInputMode(this)
    }
    OnCSharpReceiveDestroyed() {
        super.ReceiveDestroyed(), this.TsUiKeyHandle && (this.TsUiKeyHandle.Reset(), this.TsUiKeyHandle =
            void 0)
    }
    OnCSharpReceivePossess(e) {
        super.ReceivePossess(e), ControllerHolder_1.ControllerHolder.CameraController.OnPossess(e)
    }
    OnCSharpReceiveUnPossess(e) {
        super.ReceiveUnPossess(e), ControllerHolder_1.ControllerHolder.CameraController.OnPossess(void 0)
    }
    OnCSharpReceivePreProcessInput(e, r) {
        ControllerHolder_1.ControllerHolder.InputController.PreProcessInput(e, r)
    }
    OnCSharpReceivePostProcessInput(e, r) {
        ControllerHolder_1.ControllerHolder.InputController.PostProcessInput(e, r)
    }
    OnCSharpSetUiRootActive() {
        ModelManager_1.ModelManager.SundryModel.CanOpenGmView && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Input", 10, "按下 】 键显示所有界面"), UiLayer_1.UiLayer.ForceShowUi())
    }
    OnCSharpSetUiRootDeactivate() {
        ModelManager_1.ModelManager.SundryModel.CanOpenGmView && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Input", 10, "按下 【 键隐藏所有界面"), UiLayer_1.UiLayer.ForceHideUi())
    }
    OnCSharpOnSetupInputComponent() {
        this.OnSetupInputComponent()
    }
    ReceiveBeginPlay() {
        super.ReceiveBeginPlay(), this.ChangeRotationOnPossess = !1, this.bShowMouseCursor = Info_1.Info
            .IsInKeyBoard(), UE.KuroInputFunctionLibrary.ApplyInputMode(this)
    }
    ReceiveDestroyed() {
        super.ReceiveDestroyed(), this.TsUiKeyHandle && (this.TsUiKeyHandle.Reset(), this.TsUiKeyHandle =
            void 0)
    }
    ReceivePossess(e) {
        super.ReceivePossess(e), ControllerHolder_1.ControllerHolder.CameraController.OnPossess(e)
    }
    ReceiveUnPossess(e) {
        super.ReceiveUnPossess(e), ControllerHolder_1.ControllerHolder.CameraController.OnPossess(void 0)
    }
    OnSetupInputComponent() {
        super.OnSetupInputComponent(), this.CursorInputVector = Vector2D_1.Vector2D.Create(0, 0), this
            .MoveInputVector = Vector2D_1.Vector2D.Create(0, 0)
    }
    BindActionHandle() {
        super.BindActionHandle();
        for (const e of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig()) this
            .AddActionHandle(e.ActionName)
    }
    BindAxisHandle() {
        super.BindAxisHandle();
        for (const e of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig()) this
            .AddAxisHandle(e.AxisName)
    }
    BindKeyHandle() {
        super.BindKeyHandle(), Info_1.Info.UseFastInputCallback ? (this.TsUiKeyHandle || (this.TsUiKeyHandle =
                new TsPureUiKeyHandle_1.TsPureUiKeyHandle, this.TsUiKeyHandle.Initialize(this)), this
            .TsUiKeyHandle.BindKey()) : (this.AddKeyBinding(new UE.InputChord(new UE.Key(
            LEFT_BARACKET_NAME), !1, !1, !1, !1), 1, this, new UE.FName(this.OnSetUiRootDeactivate
            .name)), this.AddKeyBinding(new UE.InputChord(new UE.Key(RIGHT_BARACKET_NAME), !1, !1, !1, !
            1), 1, this, new UE.FName(this.OnSetUiRootActive.name)))
    }
    OnInputAxis(e, r, t = !1) {
        super.OnInputAxis(e, r, t), e === InputMappingsDefine_1.axisMappings.LookUp && (this.CursorInputVector
                .Y = r), e === InputMappingsDefine_1.axisMappings.Turn && (this.CursorInputVector.X = r), e ===
            InputMappingsDefine_1.axisMappings.MoveForward && (this.MoveInputVector.Y = r), e ===
            InputMappingsDefine_1.axisMappings.MoveRight && (this.MoveInputVector.X = r)
    }
    ReceivePreProcessInput(e, r) {
        ControllerHolder_1.ControllerHolder.InputController.PreProcessInput(e, r)
    }
    ReceivePostProcessInput(e, r) {
        ControllerHolder_1.ControllerHolder.InputController.PostProcessInput(e, r)
    }
    OnSetUiRootActive() {
        ModelManager_1.ModelManager.SundryModel.CanOpenGmView && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Input", 10, "按下 】 键显示所有界面"), UiLayer_1.UiLayer.ForceShowUi())
    }
    OnSetUiRootDeactivate() {
        ModelManager_1.ModelManager.SundryModel.CanOpenGmView && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Input", 10, "按下 【 键隐藏所有界面"), UiLayer_1.UiLayer.ForceHideUi())
    }
    GetCursorInputVector() {
        return this.CursorInputVector
    }
    GetMoveInputVector() {
        return this.MoveInputVector
    }
}
exports.TsCharacterController = TsCharacterController, exports.default = TsCharacterController;
//# sourceMappingURL=TsCharacterController.js.map
