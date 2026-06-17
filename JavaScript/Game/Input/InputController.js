"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputController = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    Time_1 = require("../../Core/Common/Time"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    Global_1 = require("../Global"),
    GlobalData_1 = require("../GlobalData"),
    InputSettingsManager_1 = require("../InputSettings/InputSettingsManager"),
    SRInputLayer_1 = require("../KuroSimpleCombat/SR/SRInput/SRInputLayer"),
    TDInputLayer_1 = require("../KuroSimpleCombat/TD/TDInput/TDInputLayer"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    AceAntiCheatInputLayer_1 = require(
    "../NewWorld/Character/Common/Component/Input/InputLayer/AceAntiCheatInputLayer"),
    CharacterInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/CharacterInputLayer"),
    ExtraInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/ExtraInputLayer"),
    FollowShooterInputLayer_1 = require(
        "../NewWorld/Character/Common/Component/Input/InputLayer/FollowShooterInputLayer"),
    HoldingHandsInputLayer_1 = require(
    "../NewWorld/Character/Common/Component/Input/InputLayer/HoldingHandsInputLayer"),
    ManipulateInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/ManipulateInputLayer"),
    OverShoulderInputLayer_1 = require(
    "../NewWorld/Character/Common/Component/Input/InputLayer/OverShoulderInputLayer"),
    PanoramicInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/PanoramicInputLayer"),
    VehicleInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/VehicleInputLayer"),
    VisionInputLayer_1 = require("../NewWorld/Character/Common/Component/Input/InputLayer/VisionInputLayer"),
    InputManager_1 = require("../Ui/Input/InputManager"),
    InputActionLogicFactory_1 = require("./InputActionLogic/InputActionLogicFactory"),
    InputDataTypeCreatorFactory_1 = require("./InputDataTypeCreator/InputDataTypeCreatorFactory"),
    InputEnums_1 = require("./InputEnums"),
    PTTInputLayer_1 = require("../KuroSimpleCombat/PTT/PTTInput/PTTInputLayer"),
    KEY_RELEASED_TIME = -1;
class InputController extends ControllerBase_1.ControllerBase {
    static IsAllMoveEnable() {
        return this.GMe && this.NMe && this.OMe && this.kMe
    }
    static InitializeEnvironment() {
        InputDataTypeCreatorFactory_1.InputDataTypeCreatorFactory.Initialize(), InputActionLogicFactory_1
            .InputActionLogicFactory.Initialize(), Info_1.Info.UseFastInputCallback && cpp_1.FKuroInputInterface
            .InitializeEnvironment(), Info_1.Info.AxisInputOptimize ? UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Kuro.Input.AxisOptimize 1") : UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "Kuro.Input.AxisOptimize 0")
    }
    static get Model() {
        return ModelManager_1.ModelManager.InputModel
    }
    static OnInit() {
        return this.Ore(), !0
    }
    static OnClear() {
        return this.kre(), !0
    }
    static Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseLoadingView, this.jJa), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.AMe), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ForceReleaseInput, this.PMe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnInstanceChange, this.jUc), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.RefreshInputData, this.VZm)
    }
    static kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseLoadingView, this.jJa), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.AMe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ForceReleaseInput, this.PMe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnInstanceChange, this.jUc), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.RefreshInputData, this.VZm)
    }
    static BindInputActions(t) {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindActions(t, this.bMe)
    }
    static UnBindInputActions(t) {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActions(t, this.bMe)
    }
    static BindInputMoveAxes(t) {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxes(t, this.BMe)
    }
    static UnBindInputMoveAxes(t) {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxes(t, this.BMe)
    }
    static oXg(t) {
        t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 17, "强制清理所有轴输入", ["Reason", t]);
        var e, n, r = this.Model.GetAxisValues(),
            o = this.Model.GetHandlers();
        for ([e, n] of r)
            if (0 !== n) {
                r.set(e, 0);
                for (const a of o) a.ClearSingleAxisInput(e, !1)
            }
    }
    static HZm() {
        InputController.jfg.Start();
        var t, e, n, r = InputController.Model.GetCurrentInputData();
        r && (t = r.GetActionNameList(), e = r.GetMoveAxisList(), n = r.GetCameraAxisList(), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindActions(t, this.bMe), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindAxes(e, this.BMe), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindAxes(n, this.wMe), InputManager_1.InputManager
            .RemoveViewHotKeyActionByType(r.Type), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Input", 10,
            "InstanceChange解除绑定", ["输入数据类型", r.Type], ["actionNameList", t], ["moveAxisNameList", e], [
                "cameraAxisNameList", n
            ]), InputController.jfg.Stop()
    }
    static y_f(t) {
        InputController.$fg.Start(), InputController.Model.SetCurrentInputDataType(t);
        var e, n, r, t = InputController.Model.GetCurrentInputData();
        t && (e = t.GetActionNameList(), n = t.GetMoveAxisList(), r = t.GetCameraAxisList(), ControllerHolder_1
                .ControllerHolder.InputDistributeController.BindActions(e, this.bMe), ControllerHolder_1
                .ControllerHolder.InputDistributeController.BindAxes(n, this.BMe), ControllerHolder_1
                .ControllerHolder.InputDistributeController.BindAxes(r, this.wMe), InputController.Wfg.Start(),
                InputManager_1.InputManager.AddViewHotKeyActionByType(t.Type), InputController.Wfg.Stop(),
                InputController.Qfg.Start(), InputSettingsManager_1.InputSettingsManager
                .SwitchKeysByBindingType(t.KeyBindingType), InputController.Qfg.Stop(), Log_1.Log.CheckInfo()
                ) && Log_1.Log.Info("Input", 10, "InstanceChange绑定输入", ["输入数据类型", t.Type], ["actionNameList",
                e], ["moveAxisNameList", n], ["cameraAxisNameList", r]), InputController.$fg.Stop()
    }
    static jZm(t) {
        InputController.Kfg.Start();
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t);
        t && (t = InputDataTypeCreatorFactory_1.InputDataTypeCreatorFactory.GetInputDataCreator(t.InstSubType, t
                .WorldDungeonSubType)
            .GetInputDataType(), InputController.y_f(t), InputController.Kfg.Stop())
    }
    static $Zm(t) {
        InputController.HZm(), InputController.jZm(t)
    }
    static GmSwitchBattleInputData(t) {
        InputController.HZm(), InputController.y_f(t)
    }
    static AddInputHandler(t) {
        this.Model.AddInputHandler(t)
    }
    static RemoveInputHandler(t) {
        this.Model.RemoveInputHandler(t)
    }
    static InputAction(t, e) {
        if (InputEnums_1.EInputAction.锁定目标 !== t || ModelManager_1.ModelManager.FunctionModel.IsOpen(10031)) {
            var n = this.Model.GetPressTimes();
            switch (e) {
                case 1:
                    this.Model.SetHoldTime(t);
                    var r = Time_1.Time.WorldTimeSeconds;
                    n.set(t, r);
                    for (const i of this.Model.GetHandlers()) {
                        var o = i.GetInputFilter();
                        if (o.BlockAction(t)) break;
                        o.ListenToAction(t) && i.HandlePressEvent(t, r)
                    }
                    break;
                case 2:
                    if (n.get(t) === KEY_RELEASED_TIME) return;
                    var a = this.zPu(t);
                    this.Model.SetHoldTime(t, KEY_RELEASED_TIME), n.set(t, KEY_RELEASED_TIME);
                    for (const l of this.Model.GetHandlers()) {
                        var u = l.GetInputFilter();
                        if (u.BlockAction(t)) break;
                        u.ListenToAction(t) && l.HandleReleaseEvent(t, a)
                    }
            }
        }
    }
    static SetMoveControlEnabled(t, e, n, r) {
        if (this.GMe = t, this.NMe = e, this.OMe = n, this.kMe = r, Info_1.Info.AxisInputOptimize && (this.Model
                .NextFrameRefreshAxisValues(), !(t && e && n && r))) {
            var o = this.Model.GetAxisValues(),
                a = this.Model.GetHandlers();
            if (!t || !e) {
                o.set(InputEnums_1.EInputAxis.MoveForward, 0);
                for (const u of a) u.ClearSingleAxisInput(InputEnums_1.EInputAxis.MoveForward, !1)
            }
            if (!r || !n) {
                o.set(InputEnums_1.EInputAxis.MoveRight, 0);
                for (const i of a) i.ClearSingleAxisInput(InputEnums_1.EInputAxis.MoveRight, !1)
            }
        }
    }
    static InputAxis(t, e, n = !0) {
        var r = this.Model.GetAxisValues();
        if (Info_1.Info.AxisInputOptimize) {
            if (n && this.j$a.add(t), r.get(t) === e) return
        } else if (0 === e && r.has(t)) return;
        if (ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && 3 === t && Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Input", 10, "[InputLog][InputController]开始接收输入", ["axis", t], ["value", e]), t ===
            InputEnums_1.EInputAxis.MoveForward) {
            if (!this.GMe && 0 < e) return;
            if (!this.NMe && e < 0) return
        }
        if (t === InputEnums_1.EInputAxis.MoveRight) {
            if (!this.kMe && 0 < e) return;
            if (!this.OMe && e < 0) return
        }
        r.set(t, e), ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && Log_1.Log.CheckInfo() && Log_1
            .Log.Info("Input", 10, "[InputLog][InputController]完成接收输入", ["axisSet", r])
    }
    static PreProcessInput(t, e) {
        if (this.Model)
            for (const n of this.Model.GetHandlers()) n.PreProcessInput(t, e)
    }
    static PostProcessInput(t, e) {
        if (this.Model) {
            var n, r, o, a, u = this.Model.GetHandlers();
            InputController.FMe.Start();
            for ([n, r] of this.Model.GetAxisValues())
                for (const I of u) {
                    var i = I.GetInputFilter();
                    if (i.BlockAxis(n)) {
                        I.ClearSingleAxisInput(n, !1);
                        break
                    }
                    i.ListenToAxis(n) && (ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && 3 ===
                        n && Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10,
                            "[InputLog][InputController]开始处理轴输入", ["axis", n], ["value", r]), I
                        .HandleInputAxis(n, r))
                }
            InputController.FMe.Stop(), InputController.VMe.Start();
            for ([o, a] of this.Model.GetHoldTimes())
                if (void 0 !== a && a !== KEY_RELEASED_TIME) {
                    var l = this.JPu(t),
                        p = a + l;
                    this.Model.SetHoldTime(o, p);
                    for (const _ of u) {
                        var s = _.GetInputFilter();
                        if (s.BlockAction(o)) break;
                        s.ListenToAction(o) && _.HandleHoldEvent(o, p)
                    }
                } InputController.VMe.Stop(), InputController.HMe.Start();
            try {
                for (const C of u) C.PostProcessInput(t, e)
            } catch (t) {
                t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Json", 10,
                    "PostProcessInput", t, ["msg", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Json", 10, "PostProcessInput", ["error", t])
            } finally {
                InputController.HMe.Stop()
            }
            if (Info_1.Info.AxisInputOptimize) {
                for (const c of this.j$a) {
                    this.Model.GetAxisValues()
                        .has(c) && this.Model.GetAxisValues()
                        .delete(c);
                    for (const m of u) m.ClearSingleAxisInput(c, !0)
                }
                this.j$a.clear()
            } else this.Model.GetAxisValues()
                .clear();
            ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Input", 10, "[InputLog][InputController]开始输入处理完成")
        }
    }
    static QueryCommandPriority(t) {
        return this.Model.QueryCommandPriority(t)
    }
    static IsKeyDown(t) {
        t = this.Model.GetPressTimes()
            .get(t);
        return void 0 !== t && t !== KEY_RELEASED_TIME
    }
    static GetKeyDownTime(t) {
        t = this.Model.GetPressTimes()
            .get(t);
        return t && t !== KEY_RELEASED_TIME ? Math.max(0, Time_1.Time.WorldTimeSeconds - t) : 0
    }
    static zPu(t) {
        t = this.Model.GetHoldTime(t);
        return void 0 === t || t === KEY_RELEASED_TIME ? KEY_RELEASED_TIME : t
    }
    static JPu(t) {
        return t * (ModelManager_1.ModelManager.CharacterModel?.InverseSelfCenteredTimeDilation ?? 1)
    }
    static SetForceFeedbackConfig(t, e) {
        UE.BasePlayerController.SetKuroForceFeedbackConfig(t, e)
    }
    static AddInputLayer(t, e) {
        e.UnitId = t, this.Model.AddInputLayer(t, e)
    }
    static RemoveInputLayer(t) {
        this.Model.RemoveInputLayer(t)
    }
    static CreateInputLayer(t) {
        switch (t) {
            case 0:
                return;
            case 1:
                return new CharacterInputLayer_1.CharacterInputLayer;
            case 2:
                return new ExtraInputLayer_1.ExtraInputLayer;
            case 3:
                return new VisionInputLayer_1.VisionInputLayer;
            case 5:
                return new FollowShooterInputLayer_1.FollowShooterInputLayer;
            case 99:
                return new AceAntiCheatInputLayer_1.AceAntiCheatInputLayer;
            case 6:
                return new ManipulateInputLayer_1.ManipulateInputLayer;
            case 7:
                return new TDInputLayer_1.TowerDefenseInputLayer;
            case 8:
                return new SRInputLayer_1.SurvivorsRogueInputLayer;
            case 9:
                return new HoldingHandsInputLayer_1.HoldingHandsInputLayer;
            case 4:
                return new VehicleInputLayer_1.VehicleInputLayer;
            case 10:
                return new PanoramicInputLayer_1.PanoramicInputLayer;
            case 11:
                return new OverShoulderInputLayer_1.OverShoulderInputLayer;
            case 12:
                return new PTTInputLayer_1.PotatoInputLayer;
            default:
                return
        }
    }
    static GetInputLayer(t, e) {
        return this.Model.GetInputLayer(t, e)
    }
    static GetInputLayers(t) {
        return this.Model.GetInputLayers(t)
    }
}
exports.InputController = InputController, (_a = InputController)
    .HMe = Stats_1.Stat.Create("InputController.PostProcessInput"), InputController.FMe = Stats_1.Stat.Create(
        "InputController.HandleInputAxis"), InputController.VMe = Stats_1.Stat.Create("InputController.HandleHold"),
    InputController.jfg = Stats_1.Stat.Create("InputController.UnBindInputData"), InputController.$fg = Stats_1.Stat
    .Create("InputController.HandleBindInputData"), InputController.Kfg = Stats_1.Stat.Create(
        "InputController.BindInputData"), InputController.Wfg = Stats_1.Stat.Create(
        "InputController.AddViewHotKeyActionByType"), InputController.Qfg = Stats_1.Stat.Create(
        "InputController.SwitchKeysByBindingType"), InputController.GMe = !0, InputController.NMe = !0, InputController
    .OMe = !0, InputController.kMe = !0, InputController.wMe = (t, e, n) => {
        var r = InputController.Model.GetCurrentInputData(),
            n = n.GetInputAxis(r),
            r = (InputController.InputAxis(n, e, !1), Global_1.Global.CharacterController);
        r && 0 < e && n !== InputEnums_1.EInputAxis.Zoom && Info_1.Info.IsInKeyBoard() && !r.bShowMouseCursor &&
            InputManager_1.InputManager.MoveCursorToCenter()
    }, InputController.BMe = (t, e, n) => {
        var r = InputController.Model.GetCurrentInputData(),
            n = n.GetInputAxis(r);
        InputController.InputAxis(n, e, !1)
    }, InputController.bMe = (t, e, n) => {
        var e = 0 === e ? 1 : 2,
            r = InputController.Model.GetCurrentInputData(),
            n = n.GetInputAction(r);
        InputController.InputAction(n, e)
    }, InputController.AMe = t => {
        var e, n = "LevelD" === t.PlotLevel || "Prompt" === t.PlotLevel,
            r = InputController.Model.GetCurrentInputDataType();
        for ([e] of InputController.Model.GetPressTimes()) {
            if (n) {
                var o = InputActionLogicFactory_1.InputActionLogicFactory.GetInputActionLogic(e);
                if (o && !o.IsAllowReleaseInput(r)) continue
            }
            InputController.InputAction(e, 2)
        }
    }, InputController.jJa = () => {
        1 !== Info_1.Info.PlatformType && "IOS" !== Platform_1.Platform.CloudGamePlatform && "Mac" !== Platform_1
            .Platform.CloudGamePlatform || (UE.KuroStaticLibrary.SetInputKeyDeadZone(Global_1.Global
                    .CharacterController, 0, new UE.Key(new UE.FName("Gamepad_LeftY")), 0), UE.KuroStaticLibrary
                .SetInputKeyDeadZone(Global_1.Global.CharacterController, 0, new UE.Key(new UE.FName("Gamepad_RightX")),
                    0), UE.KuroStaticLibrary.SetInputKeyDeadZone(Global_1.Global.CharacterController, 0, new UE.Key(
                    new UE.FName("Gamepad_RightY")), 0), UE.KuroStaticLibrary.SetInputKeyDeadZone(Global_1.Global
                    .CharacterController, 0, new UE.Key(new UE.FName("Gamepad_LeftX")), 0))
    }, InputController.PMe = t => {
        t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 7, "强制释放所有按键", ["Reason", t]);
        var e, n = InputController.Model.GetCurrentInputDataType();
        for ([e] of InputController.Model.GetPressTimes()) {
            var r = InputActionLogicFactory_1.InputActionLogicFactory.GetInputActionLogic(e);
            r && !r.IsAllowReleaseInput(n) || InputController.InputAction(e, 2)
        }
    }, InputController.jUc = (t, e) => {
        InputController.$Zm(e)
    }, InputController.VZm = (t, e) => {
        1 === e ? InputController.PMe("OnRefreshInputData") : (2 !== e && InputController.PMe("OnRefreshInputData"),
            InputController.oXg("OnRefreshInputData"));
        e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "刷新当前绑定输入", ["原因", t], ["当前副本id", e]), InputController.$Zm(
            e)
    }, InputController.xMe = t => {
        var e, n = ModelManager_1.ModelManager.InputDistributeModel;
        for ([e] of InputController.Model.GetPressTimes()) {
            var r = n.GetActionInputDistributeTagName(InputEnums_1.EInputAction[e]);
            !r || n.IsTagMatchAnyCurrentInputTag(r) || n.IsPreventIgnoredAction(InputEnums_1.EInputAction[e]) ||
                InputController.InputAction(e, 2)
        }
        _a.Model.NextFrameRefreshAxisValues()
    }, InputController.j$a = new Set;
//# sourceMappingURL=InputController.js.map
