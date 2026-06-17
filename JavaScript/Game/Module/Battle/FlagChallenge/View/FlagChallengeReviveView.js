"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeReviveView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    TrainingView_1 = require("../../../TrainingDegree/TrainingView"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TIME_SECOND = 1e3,
    AUTO_REVIVE_TIME = 60;
class FlagChallengeReviveView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.HFt = 0, this.QFt = !1, this.KFt = 0, this.$Ft = void 0, this.e3t = void 0,
            this.i3t = () => {
                ControllerHolder_1.ControllerHolder.DeadReviveController.ReviveRequest(!1, void 0, 0), this
                    .CloseMe()
            }, this.o3t = () => {
                var i = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                    e = ModelManager_1.ModelManager.FlagChallengeBattleModel.LevelId,
                    i = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelRecommendStrongholdId(i, e);
                ControllerHolder_1.ControllerHolder.DeadReviveController.ReviveRequest(!1, void 0, i), this
                    .CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIText],
            [12, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.i3t],
            [3, this.o3t]
        ]
    }
    OnStart() {
        this.QFt = !1, this.$Ft = this.GetText(9), this.KFt = AUTO_REVIVE_TIME, this.$Ft.SetUIActive(!0),
            LguiUtil_1.LguiUtil.SetLocalText(this.$Ft, "ReviveItemTips", this.KFt);
        this.GetText(5)
            .ShowTextNew(ModelManager_1.ModelManager.DeadReviveModel.ReviveConfig?.ReviveTitle ?? "");
        var i = this.GetText(6),
            e = ModelManager_1.ModelManager.DeadReviveModel.ReviveConfig?.ReviveContent ?? "Morale_title_29";
        i.ShowTextNew(e), this.e3t = new TrainingView_1.TrainingView, this.e3t.Show(this.GetHorizontalLayout(7),
                ModelManager_1.ModelManager.FlagChallengeBattleModel.GetTrainingDataList()), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(12), "Morale_32_Fail_LowLevelButt"), this.GetButton(3)
            .RootUIComp.SetUIActive(!0)
    }
    OnTick(i) {
        this.QFt || (this.HFt += i, this.HFt >= TIME_SECOND && (this.HFt = 0, this.s3t()))
    }
    OnBeforeDestroy() {
        this.e3t && this.e3t.Clear(), this.e3t = void 0, this.$Ft = void 0, this.HFt = 0, this.KFt = 0, this
            .QFt = !1, ModelManager_1.ModelManager.DeadReviveModel.ClearExternalHandles()
    }
    s3t() {
        this.QFt || (this.KFt <= 0 ? (this.QFt = !0, this.i3t()) : (--this.KFt, LguiUtil_1.LguiUtil
            .SetLocalText(this.$Ft, "ReviveItemTips", this.KFt)))
    }
}
exports.FlagChallengeReviveView = FlagChallengeReviveView;
//# sourceMappingURL=FlagChallengeReviveView.js.map
