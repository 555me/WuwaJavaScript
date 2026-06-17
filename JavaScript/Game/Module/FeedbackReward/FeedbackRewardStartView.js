"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeedbackRewardStartView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil");
class FeedbackRewardStartView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.H3e = void 0, this.sGe = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.YP = () => {
            this.CloseMe(), UiManager_1.UiManager.OpenView("FeedbackRewardMainView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.FeedbackRewardModel.GetCanFinishRewardId();
        if (!(e.length <= 0)) {
            var r = e[e.length - 1];
            const n = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(r);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "FeedBackReward_StartView_Text", ModelManager_1
                    .ModelManager.FeedbackRewardModel.CurrentPointCount, n?.Target), this.H3e =
                new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.sGe);
            var i, a, t = [];
            for (const s of e) {
                const n = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(s);
                if (n)
                    for ([i, a] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(n.DropId)
                        .DropPreview) {
                        var o = [{
                            ItemId: i,
                            IncId: 0
                        }, a];
                        t.push(o);
                        break
                    }
            }
            this.H3e.RefreshByData(t, () => {
                for (const e of this.H3e?.GetLayoutItemList() ?? []) e.BindOnCanExecuteChange(() => !1),
                    e.SetAllowClickBack(!1)
            })
        }
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(7)
    }
}
exports.FeedbackRewardStartView = FeedbackRewardStartView;
//# sourceMappingURL=FeedbackRewardStartView.js.map
