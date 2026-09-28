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
        this.g1y = {
            MoveForward: 0,
            MoveRight: 0,
            MoveUp: 0,
            Pitch: 0,
            Yaw: 0,
            Roll: 0,
            Fov: 0
        };
        this.f1y = {
            MoveForward: 0,
            MoveRight: 0,
            MoveUp: 0,
            Pitch: 0,
            Yaw: 0,
            Roll: 0,
            Fov: 0
        };
        this.C1y = new Map;
        this.p1y = void 0;
        this.nx = void 0;
        this._uM = (t, e) =>
        {
            0 === t && this.P1y();
            0 === e && this.uuM();
            this.D1y(this.Host?.CurrentMode), ModelManager_1.ModelManager.InputDistributeModel?.RefreshInputDistributeTag()
        };
        this.v1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsCameraMoveBlockedByUi() || (this.g1y.MoveForward = e)
        };
        this.y1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked() || (this.g1y.MoveRight = e)
        };
        this.S1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked() || (this.g1y.MoveUp = e)
        };
        this.M1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.g1y.Pitch = e)
        };
        this.E1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.g1y.Yaw = e)
        };
        this.I1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsCameraMoveBlockedByUi() || (this.g1y.Roll = e)
        };
        this.T1y = (t, e) =>
        {
            0 === e || PhotoCameraUtil_1.PhotoCameraUtil.IsInCursorMode() || (this.g1y.Fov = e)
        }
    }
    OnActivate()
    {
        this.nx = {
            Character: this.Host.Character,
            Logic: this.Host.GetComponent(0)
        };
        this.R1y();
        this.w1y();
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        t && t.OnOwnerChanged.add(this._uM)
    }
    OnDeactivate()
    {
        var t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner;
        t && t.OnOwnerChanged.delete(this._uM);
        this.L1y();
        this.uuM();
        this.b1y();
        this.p1y && this.nx && this.p1y.OnExit(this.nx);
        this.p1y = void 0;
        this.nx = void 0;
        this.P1y()
    }
    OnCharacterChanged(t)
    {
        this.nx && (this.nx.Character = t)
    }
    OnTick(t)
    {
        this.p1y && this.nx && this.p1y.Process(this.g1y; this.nx; this.f1y);
        this.g1y.MoveForward = 0;
        this.g1y.MoveRight = 0;
        this.g1y.MoveUp = 0;
        this.g1y.Pitch = 0;
        this.g1y.Yaw = 0;
        this.g1y.Roll = 0;
        this.g1y.Fov = 0
    }
    GetSnapshot()
    {
        return this.f1y
    }
    OnDestroy()
    {
        this.C1y.clear();
        this.p1y = void 0;
        this.nx = void 0
    }
    OnModeChangeFinish(t, e)
    {
        this.nx && (this.p1y && this.p1y.OnExit(this.nx); this.p1y = this.A1y(e); this.p1y.OnEnter(this.nx); this.D1y(e))
    }
    D1y(t)
    {
        t = PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t) && !PhotoCameraUtil_1.PhotoCameraUtil.IsMoveBlocked();
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(t, t, t, t)
    }
    A1y(t)
    {
        let e = this.C1y.get(t);
        var i;
        return e || (i = PhotoInputProcessorDefine_1.photoInputProcessorMap.get(t) ?? PhotoInputProcessorBase_1.PhotoInputProcessorBase; e = new i; this.C1y.set(t, e)), e
    }
    R1y()
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(8, 12, !1)
    }
    b1y()
    {
        ControllerHolder_1.ControllerHolder.InputController.SetMoveControlEnabled(!0, !0, !0, !0), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(8, 12, !0)
    }
    w1y()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.v1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.y1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.S1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoPitch; this.M1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoYaw; this.E1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoRoll; this.I1y), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoFov; this.T1y)
    }
    L1y()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.v1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.y1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.S1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoPitch; this.M1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoYaw; this.E1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoRoll; this.I1y), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(InputMappingsDefine_1.axisMappings.PhotoFov; this.T1y)
    }
    uuM()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ClearAxisInputCache, InputMappingsDefine_1.axisMappings.MoveForward), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ClearAxisInputCache, InputMappingsDefine_1.axisMappings.MoveRight)
    }
    P1y()
    {
        this.g1y.MoveForward = 0;
        this.g1y.MoveRight = 0;
        this.g1y.MoveUp = 0;
        this.g1y.Pitch = 0;
        this.g1y.Yaw = 0;
        this.g1y.Roll = 0;
        this.g1y.Fov = 0;
        this.f1y.MoveForward = 0;
        this.f1y.MoveRight = 0;
        this.f1y.MoveUp = 0;
        this.f1y.Pitch = 0;
        this.f1y.Yaw = 0;
        this.f1y.Roll = 0;
        this.f1y.Fov = 0
    }
};
PhotoCameraInputComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(1)], PhotoCameraInputComponent);
exports.PhotoCameraInputComponent = PhotoCameraInputComponent;
//# sourceMappingURL=PhotoCameraInputComponent.js.map
