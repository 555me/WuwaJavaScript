"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ControlItem = void 0;
const InputEnums_1 = require("../../../../Input/InputEnums");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ControlButton_1 = require("./ControlButton");
class ControlItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ClimbBtnItem = void 0;
        this.RotateBtnItem = void 0;
        this.FallDownBtnItem = void 0;
        this.RWr = void 0
    }
    async OnBeforeStartAsync()
    {

        await super.OnBeforeStartAsync();
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        this.RWr = t?.Entity?.GetComponent(38)
    }
    OnAfterShow()
    {

        this.ClimbBtnItem?.Show();
        this.RotateBtnItem?.Show();
        this.FallDownBtnItem?.Show()
    }
    OnTick(t)
    {

        var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.CurTetromino;
        e && (this.RotateBtnItem?.Button?.SetSelfInteractive(1 === e.GetState()); this.FallDownBtnItem?.Button?.SetSelfInteractive(1 === e.GetState()));
        this.RWr && (e = this.RWr.GetTsClimbState()?.攀爬状态 ?? 0; this.ClimbBtnItem?.Button?.RootUIComp.SetUIActive(0 !== e))
    }
    OnClimbBtnClick()
    {

        this.ClimbBtnItem?.Button?.RootUIComp.IsUIActiveInHierarchy() && (ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.攀爬, 1); this.ClimbBtnItem?.PlayClickEffect())
    }
    OnRotateBtnClick()
    {

        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        e = t.CurTetromino;
        e && 1 === e.GetState() && (e.Rotate() && ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(t.AudioData.RotateAudio); this.RotateBtnItem?.PlayClickEffect())
    }
    OnFallDownBtnClick()
    {

        var t = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.CurTetromino;
        t && 1 === t.GetState() && (t.SkipAimingStage(); this.FallDownBtnItem?.PlayClickEffect())
    }
    async NewButton(t)
    {

        var e = new ControlButton_1.ControlButton;
        return await e.CreateByActorAsync(t), e
    }
}
exports.ControlItem = ControlItem;
//# sourceMappingURL=ControlItem.js.map
