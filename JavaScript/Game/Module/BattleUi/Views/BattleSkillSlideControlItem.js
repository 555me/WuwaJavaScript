"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillSlideControlItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    BattleUiTweenAnimPlayer_1 = require("./BattleUiTweenAnimPlayer"),
    CHECK_IN_TOUCH_INTERVAL = 500;
class BattleSkillSlideControlItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this
            .TargetActive = !1, this.UOt = !0, this.eOg = void 0, this.aut = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Eah.InitTweenAnim(1, this.GetItem(1)), this.Eah.InitTweenAnim(2, this.GetItem(2)), this
            .SetComponentActive(this.TargetActive)
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var e = ModelManager_1.ModelManager.BattleUiModel.SlideControlData;
        this.RootItem.SetAnchorOffset(e.Position.ToUeVector2D()), ModelManager_1.ModelManager.BattleUiModel
            .ChildViewData.SetChildrenVisible(19, [7, 9], !1), this.Eah.StopTweenAnim(2), this.Eah
            .PlayTweenAnim(1)
    }
    OnBeforeHide() {
        super.OnBeforeHide(), this.Srt(void 0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .SetChildrenVisible(19, [7, 9], !0), this.Eah.StopTweenAnim(1), this.Eah.PlayTweenAnim(2)
    }
    SetComponentActive(e) {
        this.TargetActive === e && !this.UOt || (this.TargetActive = e, this.InAsyncLoading()) || (this.UOt = !
            1, this.SetActive(e))
    }
    Tick(e) {
        var t;
        this.IsShowOrShowing && (this.gut() ? (t = ModelManager_1.ModelManager.BattleUiModel.SlideControlData
                .TouchMoveDir, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[SlideControl]", [
                    "y", t.Y
                ]), t.Y <= -10 ? this.Srt(InputMappingsDefine_1.actionMappings.跳跃) : 10 < t.Y ? this.Srt(
                    InputMappingsDefine_1.actionMappings.下降) : this.Srt(void 0)) : ModelManager_1
            .ModelManager.BattleUiModel.SlideControlData.ForceStop())
    }
    Srt(e) {
        this.eOg !== e && (this.eOg ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "[SlideControl]抬起", ["", this.eOg]), InputDistributeController_1
            .InputDistributeController.InputAction(this.eOg, !1), this.eOg = void 0) : (e && (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Battle", 17, "[SlideControl]按下", ["", e]),
            InputDistributeController_1.InputDistributeController.InputAction(e, !0)), this.eOg = e))
    }
    gut() {
        if (Time_1.Time.Now < this.aut) return !0;
        this.aut = Time_1.Time.Now + CHECK_IN_TOUCH_INTERVAL;
        var e = ModelManager_1.ModelManager.BattleUiModel.SlideControlData.TouchId;
        return Global_1.Global.CharacterController?.IsInTouch(e) ?? !1
    }
}
exports.BattleSkillSlideControlItem = BattleSkillSlideControlItem;
//# sourceMappingURL=BattleSkillSlideControlItem.js.map
