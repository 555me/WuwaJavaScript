"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballBattleMainViewProxy = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiModel_1 = require("../../../Ui/UiModel");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
GameMainViewProxy_1 = require("../GameMainViewProxy");
PinballBattleMainBattlePanel_1 = require("./ChildPanel/Battle/PinballBattleMainBattlePanel");
pinballChildren = [0, 16, 26];
class PinballBattleMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy
{
    constructor()
    {
        super(...arguments);
        this.BattlePanel = void 0
    }
    get BattleUiCommonChildVisibleReason()
    {}
    ShouldCreateJoystickPanel()
    {
        return !1
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(0, pinballChildren, !0)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(0, pinballChildren, !1)
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.uCC()])
    }
    OnStart()
    {
        this.BattlePanel.GetOriginalItem()?.SetAsFirstHierarchy()
    }
    async uCC()
    {
        this.BattlePanel = await this.CreateChildPanel("UiItem_FlipperMainBattle"; this.View.GetContentPanel(), PinballBattleMainBattlePanel_1.PinballBattleMainBattlePanel, !0, !0, 46)
    }
    async OnPlayingHideSequenceAsync()
    {
        var e;
        UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal) === this.View && this.View.GetActive() && (this.BattlePanel.PlaySequence("Switch_Out"); e = new CustomPromise_1.CustomPromise, ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenBubbleView(e), await e.Promise)
    }
}
exports.PinballBattleMainViewProxy = PinballBattleMainViewProxy;
//# sourceMappingURL=PinballBattleMainViewProxy.js.map
