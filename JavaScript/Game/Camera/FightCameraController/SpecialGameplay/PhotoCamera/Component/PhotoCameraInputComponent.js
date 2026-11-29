"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    s = arguments.length;
    n = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, i, n) : r(e, i)) || n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraInputComponent = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../../../Ui/InputDistribute/InputMappingsDefine");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraUtil_1 = require("../PhotoCameraUtil");
PhotoInputProcessorBase_1 = require("./InputProcessor/PhotoInputProcessorBase");
PhotoInputProcessorDefine_1 = require("./InputProcessor/PhotoInputProcessorDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
let PhotoCameraInputComponent = class PhotoCameraInputComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.guy = {
            MoveForward: 0,
            MoveRight: 0,
            MoveUp: 0,
            Pitch: 0,
            Yaw: 0,
            Roll: 0,
            Fov: 0
        };
        this.fuy = {
            MoveForward: 0,
            MoveRight: 0,
            MoveUp: 0,
            Pitch: 0,
            Yaw: 0,
            Roll: 0,
            Fov: 0
        };
        this.Cuy = new Map;
        this.puy = void 0;
        this.nx = void 0;
        this.u5M = (t, e) =>
        {
            0 === t && this.Puy();
            0 === e && this.c5M();
            this.Auy(this.Host?.CurrentMode), ModelManager_1.ModelManager.InputDistributeModel?.RefreshInputDistributeTag()
        };
        this.vuy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsCameraMoveBlockedByUi() || (this.guy.MoveForward = e)
        };
        this.yuy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked() || (this.guy.MoveRight = e)
        };
        this.Suy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked() || (this.guy.MoveUp = e)
        };
        this.Muy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.guy.Pitch = e)
        };
        this.Euy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.guy.Yaw = e)
        };
        this.Iuy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsCameraMoveBlockedByUi() || (this.guy.Roll = e)
        };
        this.Tuy = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.guy.Fov = e)
        }
    }
    OnActivate()
    {
        this.nx = {
            Character: this.Host.Character,
            Logic: this.Host.GetComponent(0)
        };
        this.Ruy();
        this.wuy();
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        t && t.OnOwnerChanged.add(this.u5M)
    }
    OnDeactivate()
    {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        t && t.OnOwnerChanged.delete(this.u5M);
        this.Luy();
        this.c5M();
        this.buy();
        this.puy && this.nx && this.puy.OnExit(this.nx);
        this.puy = void 0;
        this.nx = void 0;
        this.Puy()
    }
    OnCharacterChanged(t)
    {
        this.nx && (this.nx.Character = t)
    }
    OnTick(t)
    {
        this.puy && this.nx && this.puy.Process(this.guy; this.nx; this.fuy);
        this.guy.MoveForward = 0;
        this.guy.MoveRight = 0;
        this.guy.MoveUp = 0;
        this.guy.Pitch = 0;
        this.guy.Yaw = 0;
        this.guy.Roll = 0;
        this.guy.Fov = 0
    }
    GetSnapshot()
    {
        return this.fuy
    }
    OnDestroy()
    {
        this.Cuy.clear();
        this.puy = void 0;
        this.nx = void 0
    }
    OnModeChangeFinish(t, e)
    {
        this.nx && (this.puy && this.puy.OnExit(this.nx); this.puy = this.Duy(e); this.puy.OnEnter(this.nx); this.Auy(e))
    }
    Auy(t)
    {
        t = PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t) && !PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked();
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(t, t, t, t)
    }
    Duy(t)
    {
        let e = this.Cuy.get(t);
        var i;
        return e || (i = PhotoInputProcessorDefine_1.photoInputProcessorMap.get(t) ?? PhotoInputProcessorBase_1.PhotoInputProcessorBase; e = new i; this.Cuy.set(t, e)), e
    }
    Ruy()
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(8, 12, !1)
    }
    buy()
    {
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(!0, !0, !0, !0), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(8, 12, !0)
    }
    wuy()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.vuy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.yuy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.Suy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoPitch; this.Muy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoYaw; this.Euy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoRoll; this.Iuy), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoFov; this.Tuy)
    }
    Luy()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.vuy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.yuy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.Suy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoPitch; this.Muy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoYaw; this.Euy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoRoll; this.Iuy), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoFov; this.Tuy)
    }
    c5M()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ClearAxisInputCache, InputMappingsDefine_1.axisMappings.MoveForward), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ClearAxisInputCache, InputMappingsDefine_1.axisMappings.MoveRight)
    }
    Puy()
    {
        this.guy.MoveForward = 0;
        this.guy.MoveRight = 0;
        this.guy.MoveUp = 0;
        this.guy.Pitch = 0;
        this.guy.Yaw = 0;
        this.guy.Roll = 0;
        this.guy.Fov = 0;
        this.fuy.MoveForward = 0;
        this.fuy.MoveRight = 0;
        this.fuy.MoveUp = 0;
        this.fuy.Pitch = 0;
        this.fuy.Yaw = 0;
        this.fuy.Roll = 0;
        this.fuy.Fov = 0
    }
};
PhotoCameraInputComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(1)], PhotoCameraInputComponent);
exports.PhotoCameraInputComponent = PhotoCameraInputComponent;
//# sourceMappingURL=PhotoCameraInputComponent.js.map
