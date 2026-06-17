"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeExitTips = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RoguelikeExitTips extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OYd = void 0, this.qYd = void 0, this.Vho = () => {
            UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeResultRequest(0)
            })
        }, this.Hho = () => {
            UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeQuitRequest()
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        return this.OYd = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.qYd = new ButtonItem_1.ButtonItem(
                this.GetItem(2)), this.OYd.SetFunction(this.Vho), this.qYd.SetFunction(this.Hho), Promise
            .resolve()
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeExitTipsCurRoom", ModelManager_1
                .ModelManager.RoguelikeModel.CurRoomCount, ModelManager_1.ModelManager.RoguelikeModel
                .TotalRoomCount), this.OYd.GetBtn()
            .RootUIComp.SetUIActive(!ModelManager_1.ModelManager.RoguelikeModel?.CheckIsGuideDungeon())
    }
}
exports.RoguelikeExitTips = RoguelikeExitTips;
//# sourceMappingURL=RoguelikeExitTips.js.map
