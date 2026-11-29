"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMoveCtrlPanel = void 0;
const UE = require("ue");
PhotoCameraUtil_1 = require("../../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraUtil");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
PhotoJoystickPanel_1 = require("./PhotoJoystickPanel");
MOVE_AXIS_VALUE = 1;
class PhotoMoveCtrlPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.pDM = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(7).GetOwner();
        this.pDM = new PhotoJoystickPanel_1.PhotoJoystickPanel, await this.pDM.NewByRootActorAsync(t; this.RootItem);
        this.pDM.SetEnable(!0)
    }
    OnStart()
    {
        this.vDM(4, InputMappingsDefine_1.axisMappings.PhotoMoveForward, MOVE_AXIS_VALUE);
        this.vDM(5, InputMappingsDefine_1.axisMappings.PhotoMoveForward, -MOVE_AXIS_VALUE);
        this.vDM(2, InputMappingsDefine_1.axisMappings.PhotoMoveRight, -MOVE_AXIS_VALUE);
        this.vDM(3, InputMappingsDefine_1.axisMappings.PhotoMoveRight, MOVE_AXIS_VALUE);
        this.vDM(0, InputMappingsDefine_1.axisMappings.PhotoMoveUp, MOVE_AXIS_VALUE);
        this.vDM(1, InputMappingsDefine_1.axisMappings.PhotoMoveUp, -MOVE_AXIS_VALUE)
    }
    TickJoystick(t)
    {
        this.pDM?.Tick(t)
    }
    RefreshByMode(t)
    {
        t = PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t);
        t ? (this.GetItem(6)?.SetUIActive(!0); this.pDM?.ShowBattleVisibleChildView()) : (this.pDM?.HideBattleVisibleChildView(); this.GetItem(6)?.SetUIActive(!1));
        this.GetItem(8)?.SetUIActive(!t)
    }
    OnBeforeDestroy()
    {
        this.pDM = void 0;
        this.yDM(4);
        this.yDM(5);
        this.yDM(2);
        this.yDM(3);
        this.yDM(0);
        this.yDM(1);
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0
    }
    vDM(t, i, e)
    {
        t = this.GetButton(t);
        t && (t.OnPointDownCallBack.Bind(() =>
        {
            this.SDM(i, e)
        }), t.OnPointUpCallBack.Bind(() =>
        {
            this.MDM(i)
        }), t.OnPointCancelCallBack.Bind(() =>
        {
            this.MDM(i)
        }))
    }
    SDM(t, i)
    {
        t === InputMappingsDefine_1.axisMappings.PhotoMoveForward ? this.yil.MoveForwardInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveRight ? this.yil.MoveRightInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveUp && (this.yil.MoveUpInputValue = i)
    }
    MDM(t)
    {
        this.SDM(t, 0), InputDistributeController_1.InputDistributeController.InputAxis(t, 0)
    }
    yDM(t)
    {
        t = this.GetButton(t);
        t && (t.OnPointDownCallBack.Unbind(), t.OnPointUpCallBack.Unbind(), t.OnPointCancelCallBack.Unbind())
    }
    SetViewModel(t)
    {
        this.yil = t
    }
}
exports.PhotoMoveCtrlPanel = PhotoMoveCtrlPanel;
//# sourceMappingURL=PhotoMoveCtrlPanel.js.map
