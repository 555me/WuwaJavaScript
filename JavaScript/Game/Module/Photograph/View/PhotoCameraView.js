"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
PhotographController_1 = require("../../Photograph/PhotographController");
DRAG_ROTATE_RATE = .1;
FOV_AXIS_VALUE = 1;
MOVE_AXIS_VALUE = 1;
class PhotoCameraView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.u_y = 0;
        this.c_y = 0;
        this.d_y = 0;
        this.bzt = !1;
        this.m_y = 0;
        this.g_y = 0;
        this.Igt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, MOVE_AXIS_VALUE)
        };
        this.Sgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, -MOVE_AXIS_VALUE)
        };
        this.C_y = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0)
        };
        this.Rgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, MOVE_AXIS_VALUE)
        };
        this.Lgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, -MOVE_AXIS_VALUE)
        };
        this.p_y = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0)
        };
        this.UBp = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, MOVE_AXIS_VALUE)
        };
        this.xBp = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, -MOVE_AXIS_VALUE)
        };
        this.v_y = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0)
        };
        this.qQi = () =>
        {
            this.u_y = FOV_AXIS_VALUE
        };
        this.kQi = () =>
        {
            this.u_y = -FOV_AXIS_VALUE
        };
        this.y_y = () =>
        {
            this.u_y = 0, InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
        };
        this.S_y = t =>
        {
            var i = this.M_y();
            i && (i.VirtualCamera.Fov = t)
        };
        this.O8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i)
        };
        this.k8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i)
        };
        this.vWi = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, i)
        };
        this.MWi = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, i)
        };
        this.lYp = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, i)
        };
        this.q8i = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch, -i)
        };
        this.G8i = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw, i)
        };
        this.tIv = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoRoll, i)
        };
        this.Pgt = t =>
        {
            t && (this.bzt = !0; this.m_y = t.pointerPosition.X; this.g_y = t.pointerPosition.Y)
        };
        this.bQi = t =>
        {
            t && this.bzt && (t = t.pointerPosition; this.c_y += -(t.Y - this.g_y) * DRAG_ROTATE_RATE; this.d_y += -(this.m_y - t.X) * DRAG_ROTATE_RATE; this.m_y = t.X; this.g_y = t.Y)
        };
        this.xgt = () =>
        {
            this.bzt = !1
        };
        this.E_y = () =>
        {
            this.I_y();
            this.T_y(this.M_y()?.CurrentMode)
        };
        this.QQi = () =>
        {
            this.CloseMe()
        };
        this.R_y = t =>
        {
            1 !== t ? this.T_y(this.M_y()?.CurrentMode) : (this.T_y(0); this.M_y()?.SwitchMode(0))
        };
        this.w_y = t =>
        {
            1 !== t ? this.T_y(this.M_y()?.CurrentMode) : (this.T_y(1); this.M_y()?.SwitchMode(1))
        };
        this.L_y = t =>
        {
            1 !== t ? this.T_y(this.M_y()?.CurrentMode) : (this.T_y(2); this.M_y()?.SwitchMode(2))
        };
        this.b_y = t =>
        {
            t = 1 === t ? 3 : 0;
            this.T_y(t);
            this.M_y()?.SwitchMode(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UISprite], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UISliderComponent], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIDraggableComponent], [14, UE.UIButtonComponent], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIButtonComponent], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIButtonComponent], [22, UE.UIButtonComponent], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIDraggableComponent], [27, UE.UIExtendToggle], [28, UE.UIButtonComponent], [29, UE.UIExtendToggle], [30, UE.UIExtendToggle], [31, UE.UIExtendToggle]];
        this.BtnBindInfo = [[9;
this.QQi], [29;
this.R_y], [30;
this.w_y], [31;
this.L_y], [27;
this.b_y]]
    }
    OnStart()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterPhotoCamera(0), PhotographController_1.PhotographController.CloseBlackScreen();
        this.M_y()?.SetModeChangedCallback(this.E_y);
        this.T_y(0)
    }
    OnBeforeDestroy()
    {
        this.M_y()?.SetModeChangedCallback(void 0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitPhotoCamera()
    }
    OnAddEventListener()
    {
        var t = this.GetButton(0);
        i = this.GetButton(1);
        s = this.GetButton(2);
        e = this.GetButton(3);
        n = this.GetButton(21);
        r = this.GetButton(22);
        p = this.GetButton(4);
        h = this.GetButton(5);
        o = this.GetSlider(10);
        u = this.GetDraggable(13);
        t.OnPointDownCallBack.Bind(this.Igt), t.OnPointUpCallBack.Bind(this.C_y), t.OnPointCancelCallBack.Bind(this.C_y), i.OnPointDownCallBack.Bind(this.Sgt), i.OnPointUpCallBack.Bind(this.C_y), i.OnPointCancelCallBack.Bind(this.C_y), s.OnPointDownCallBack.Bind(this.Lgt), s.OnPointUpCallBack.Bind(this.p_y), s.OnPointCancelCallBack.Bind(this.p_y), e.OnPointDownCallBack.Bind(this.Rgt), e.OnPointUpCallBack.Bind(this.p_y), e.OnPointCancelCallBack.Bind(this.p_y), n.OnPointDownCallBack.Bind(this.UBp), n.OnPointUpCallBack.Bind(this.v_y), n.OnPointCancelCallBack.Bind(this.v_y), r.OnPointDownCallBack.Bind(this.xBp), r.OnPointUpCallBack.Bind(this.v_y), r.OnPointCancelCallBack.Bind(this.v_y), p.OnPointDownCallBack.Bind(this.qQi), p.OnPointUpCallBack.Bind(this.y_y), p.OnPointCancelCallBack.Bind(this.y_y), h.OnPointDownCallBack.Bind(this.kQi), h.OnPointUpCallBack.Bind(this.y_y), h.OnPointCancelCallBack.Bind(this.y_y), o.OnValueChangeCb.Bind(this.S_y), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate; this.tIv), u.OnPointerBeginDragCallBack.Bind(this.Pgt), u.OnPointerDownCallBack.Bind(this.Pgt), u.OnPointerDragCallBack.Bind(this.bQi), u.OnPointerEndDragCallBack.Bind(this.xgt), u.OnPointerUpCallBack.Bind(this.xgt)
    }
    OnRemoveEventListener()
    {
        this.GetButton(0).OnPointDownCallBack.Unbind();
        this.GetButton(0).OnPointUpCallBack.Unbind();
        this.GetButton(1).OnPointDownCallBack.Unbind();
        this.GetButton(1).OnPointUpCallBack.Unbind();
        this.GetButton(2).OnPointDownCallBack.Unbind();
        this.GetButton(2).OnPointUpCallBack.Unbind();
        this.GetButton(3).OnPointDownCallBack.Unbind();
        this.GetButton(3).OnPointUpCallBack.Unbind();
        this.GetButton(21).OnPointDownCallBack.Unbind();
        this.GetButton(21).OnPointUpCallBack.Unbind();
        this.GetButton(22).OnPointDownCallBack.Unbind();
        this.GetButton(22).OnPointUpCallBack.Unbind();
        this.GetButton(4).OnPointDownCallBack.Unbind();
        this.GetButton(4).OnPointUpCallBack.Unbind();
        this.GetButton(5).OnPointDownCallBack.Unbind();
        this.GetButton(5).OnPointUpCallBack.Unbind();
        this.GetSlider(10).OnValueChangeCb.Unbind(), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate; this.tIv);
        var t = this.GetDraggable(13);
        t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind();
        this.P_y()
    }
    OnTick(t)
    {
        0 !== this.u_y && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov; this.u_y);
        0 === this.c_y && 0 === this.d_y || (InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch; this.c_y), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw; this.d_y); this.c_y = 0; this.d_y = 0)
    }
    P_y()
    {
        this.u_y = 0;
        this.c_y = 0;
        this.d_y = 0, InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
    }
    M_y()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraSpecialGameplayController.GetCurrentGameplay()
    }
    I_y()
    {
        var t;
        i = this.M_y();
        s = i?.CurrentConfig;
        s && ((t = this.GetSlider(10)).SetMinValue(s.CommonConfig.FovRange.X, !1, !1); t.SetMaxValue(s.CommonConfig.FovRange.Y, !1, !1); t.SetValue(i.VirtualCamera.Fov, !1))
    }
    T_y(t)
    {
        var i, s;
        void 0 !== t && (i = 0 === t || 3 === t; this.GetExtendToggle(29)?.SetToggleState(this.A_y(i), !1); this.GetExtendToggle(30)?.SetToggleState(this.A_y(1 === t), !1); this.GetExtendToggle(31)?.SetToggleState(this.A_y(2 === t), !1), (s = this.GetExtendToggle(27))?.SetToggleState(this.A_y(3 === t), !1), s?.RootUIComp.SetUIActive(i))
    }
    A_y(t)
    {
        return t ? 1 : 0
    }
}
exports.PhotoCameraView = PhotoCameraView;
//# sourceMappingURL=PhotoCameraView.js.map
