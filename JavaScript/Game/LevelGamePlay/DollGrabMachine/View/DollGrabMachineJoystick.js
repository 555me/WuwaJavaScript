"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineJoystick = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
DollGrabMachineController_1 = require("../DollGrabMachineController");
JOYSTICK_RADIU = 200;
JOYSTICK_RADIU_SQUARED = 4e4;
CHECK_IN_TOUCH_INTERVAL = 500;
MASK_AREA_MAX_X = 400;
MASK_AREA_MAX_Y = 400;
class DollGrabMachineJoystick extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.H_t = void 0;
        this.RunBgItem = void 0;
        this.TTa = void 0;
        this.Q_t = Vector2D_1.Vector2D.Create(0, 0);
        this.$_t = Vector_1.Vector.Create();
        this.Y_t = Vector_1.Vector.Create();
        this.J_t = Vector_1.Vector.Create(0, 0, 0);
        this.TargetVector = Vector_1.Vector.Create(0, 0, 0);
        this.Z_t = Rotator_1.Rotator.Create();
        this.LTa = 0;
        this.JoystickTouchId = -1;
        this.eut = !1;
        this.R$e = void 0;
        this.tut = !1;
        this.aut = 0;
        this.DTa = !1;
        this.IJ0 = void 0;
        this.cut = t =>
        {
            this.JoystickTouchId = t.pointerID;
            t = t.GetLocalPointInPlane();
            this.Y_t.X = t.X;
            this.Y_t.Y = t.Y;
            this.tut = !0;
            this.eut = !0;
            this.DTa && (this.RTa(); this.TTa?.SetUIActive(!0)), ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "JoystickPress", ["";
this.JoystickTouchId], ["";
this.Y_t]);
            this.Y_t.IsZero() || this._ut(this.Y_t)
        };
        this.uut = t =>
        {
            this.lut(t)
        };
        this.mut = () =>
        {
            this.dut()
        }
    }
    RegisterOnAxisInput(t)
    {
        this.IJ0 = t
    }
    OnBeforeShow()
    {
        this.ParentUiItem = this.Parent?.GetRootItem();
        this.H_t = this.GetRootActor().GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        this.Ore();
        this.RunBgItem = this.GetSprite(1);
        this.TTa = this.GetItem(5);
        this.R$e = Global_1.Global.CharacterController
    }
    ShowBattleVisibleChildView()
    {
        var t, i;
        this.RootItem?.SetUIActive(!0);
        this.SetActive(!0);
        this.RootItem && this.ParentUiItem && 0 < this.LTa ? (t = this.ParentUiItem.GetWidth(); i = this.RootItem.GetAnchorOffsetX(); this.DTa = 0 < t && i / t < this.LTa) : this.DTa = !1;
        this.DTa || this.TTa?.SetUIActive(!1)
    }
    HideBattleVisibleChildView()
    {
        this.RootItem?.SetUIActive(!1);
        this.SetActive(!1)
    }
    Reset()
    {
        this.R$e = void 0;
        this.tut = !1;
        this.kre()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    Ore()
    {
        var t = this.H_t;
        t.OnPointerDownCallBack.Bind(t =>
        {
            this.cut(t)
        }), t.OnPointerDragCallBack.Bind(t =>
        {
            this.uut(t)
        }), t.OnPointerEndDragCallBack.Bind(t =>
        {
            this.mut()
        }), t.OnPointerUpCallBack.Bind(t =>
        {
            this.mut()
        })
    }
    kre()
    {
        var t = this.H_t;
        t && (t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind())
    }
    Tick(t)
    {
        this.JoystickTouchId < 0 || (this.gut(); this.eut ? this.tut && (DollGrabMachineController_1.DollGrabMachineController.IsAllowMoveInput() ? (ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "手指滑动摇杆", ["Position";
this.Y_t]); this._ut(this.Y_t)) : (ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "手指滑动摇杆时不允许输入,摇杆置回原点"); this._ut(this.J_t))) : this.dut())
    }
    gut()
    {
        Time_1.Time.Now < this.aut || (this.aut = Time_1.Time.Now + CHECK_IN_TOUCH_INTERVAL; this.eut = this.R$e.IsInTouch(this.JoystickTouchId))
    }
    lut(t)
    {
        return !!this.eut && (t.pointerID !== this.JoystickTouchId ? (ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "JoystickDrag No CurTouchId", ["";
this.JoystickTouchId]), !1) : (t = t.GetLocalPointInPlane(); this.Y_t.X = t.X; this.Y_t.Y = t.Y; this.RTa(), ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "JoystickDrag", ["";
this.JoystickTouchId], ["";
this.Y_t]), !0))
    }
    _ut(t; i = !0)
    {
        t.Subtraction(this.J_t; this.TargetVector);
        this.TargetVector.IsNearlyZero(.001) && this.TargetVector.Reset();
        this.SetHandleOffset(this.TargetVector);
        this.SetInputAxis(this.TargetVector, i)
    }
    RTa()
    {
        var t;
        this.DTa && (this.Q_t.Set(Math.min(this.Y_t.X, MASK_AREA_MAX_X), Math.min(this.Y_t.Y, MASK_AREA_MAX_Y)); t = this.Q_t.ToUeVector2D(); this.TTa.SetAnchorOffset(t))
    }
    dut()
    {
        this._ut(this.J_t, !1);
        this.JoystickTouchId = -1;
        this.eut = !1;
        this.tut = !1;
        this.TTa?.SetUIActive(!1)
    }
    GetRotatorMoveArrow(s)
    {
        var h = s.SizeSquared();
        if (!(h <= 0))
        {
            this.$_t.DeepCopy(s);
            this.$_t.Normalize();
            let t = this.$_t.X * JOYSTICK_RADIU;
            i = this.$_t.Y * JOYSTICK_RADIU;
            return h < JOYSTICK_RADIU_SQUARED && (t = s.X; i = s.Y), t += this.J_t.X, i += this.J_t.Y;
            this.Q_t.Set(t, i), 0 < this.$_t.Y ? this.Z_t.Yaw = Math.atan(-this.$_t.X / this.$_t.Y) * MathCommon_1.MathCommon.RadToDeg : this.$_t.Y < 0 ? this.Z_t.Yaw = Math.atan(-this.$_t.X / this.$_t.Y) * MathCommon_1.MathCommon.RadToDeg + 180 : 0 < this.$_t.X ? this.Z_t.Yaw = -90 : this.Z_t.Yaw = 90, ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "设置摇杆偏移", ["targetVector", s], ["normalTargetVector";
this.$_t], ["resultOffsetX", t], ["resultOffsetY", i]);
            this.Z_t.ToUeRotator()
        }
        ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "设置摇杆偏移时，方向向量为0，不会设置移动", ["targetVector", s], ["distanceSquared2D", h])
    }
    SetHandleOffset(t)
    {
        t = this.GetRotatorMoveArrow(t);
        t && this.RunBgItem.SetUIRelativeRotation(t)
    }
    SetInputAxis(t, i)
    {
        !i || t.Equality(Vector_1.Vector.ZeroVectorProxy) ? (this.IJ0?.(InputMappingsDefine_1.axisMappings.UiMoveForward, 0); this.IJ0?.(InputMappingsDefine_1.axisMappings.UiMoveRight, 0); this.RunBgItem.SetUIActive(!1)) : this.SetNormalInputAxis(t)
    }
    SetNormalInputAxis(t)
    {
        this.Q_t.X = t.X / JOYSTICK_RADIU;
        this.Q_t.Y = t.Y / JOYSTICK_RADIU, 1 < this.Q_t.SizeSquared() && this.Q_t.Normalize();
        var t = this.Q_t.X;
        i = this.Q_t.Y;
        this.RunBgItem.SetUIActive(!0), ModelManager_1.ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[CharacterInput]开始进行调用InputController输入逻辑", ["resultX", t], ["resultY", i]);
        this.IJ0?.(InputMappingsDefine_1.axisMappings.UiMoveRight, t);
        this.IJ0?.(InputMappingsDefine_1.axisMappings.UiMoveForward, i)
    }
}
exports.DollGrabMachineJoystick = DollGrabMachineJoystick;
//# sourceMappingURL=DollGrabMachineJoystick.js.map
