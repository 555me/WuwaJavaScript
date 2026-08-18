"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGeneralActionView = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
RoverlikeBattleTopPanel_1 = require("../InGame/RoverlikeBattleTopPanel");
RoverlikeActionViewBase_1 = require("./RoverlikeActionViewBase");
class RoverlikeGeneralActionView extends RoverlikeActionViewBase_1.RoverlikeActionViewBase
{
    constructor()
    {
        super(...arguments);
        this.TopPanel = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.TopPanel = new RoverlikeBattleTopPanel_1.RoverlikeBattleTopPanel, await this.TopPanel.CreateByActorAsync(this.GetItem(0).GetOwner());
        this.AddChild(this.TopPanel)
    }
    OnStart()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager;
        e && (e.OnAllSubViewsFinished = () =>
        {
            this.CloseMe()
        }, e.RegisterHost(this.GetItem(1)), e.RegisterTopPanel(this.TopPanel))
    }
    OnBeforeShow()
    {
        this.TopPanel?.StartShow()
    }
    OnBeforeHide()
    {
        this.TopPanel?.EndShow()
    }
    OnBeforeDestroy()
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager;
        e && e.UnregisterHost()
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return (ModelManager_1.ModelManager.RoverlikeModel?.ActionSubViewManager)?.GetCurrentSubView()?.GetGuideUiItemAndUiItemForShowEx(e)
    }
}
exports.RoverlikeGeneralActionView = RoverlikeGeneralActionView;
//# sourceMappingURL=RoverlikeGeneralActionView.js.map
