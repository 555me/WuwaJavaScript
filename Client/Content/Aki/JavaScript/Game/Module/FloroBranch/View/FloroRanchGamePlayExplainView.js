"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGamePlayExplainView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class FloroRanchGamePlayExplainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.XTt = () => {
            this.CloseMe()
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.XTt],
            [1, this.AMo]
        ]
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchSubDungeonData(e),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Farm_DungeonTarget", e.GetMaxStage(), e.GetStageDay()), this.GetText(4)?.SetText(e.FirstReward.toString()), this.GetText(5)?.SetText(e.AgainReward.toString()), this.GetItem(7)?.SetUIActive(0 !== e.AgainReward), ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTagConfig(e.TagId));
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Name)
    }
    OnStart() {
        this.$Fu()
    }
    OnBeforeDestroy() {
        this.WFu()
    }
    $Fu() {
        var e = {
            UiText: this.GetText(6),
            ViewType: 0,
            ReportType: 8,
            Style: 2
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    WFu() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(6))
    }
}
exports.FloroRanchGamePlayExplainView = FloroRanchGamePlayExplainView;
//# sourceMappingURL=FloroRanchGamePlayExplainView.js.map