"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseStrengthenTipsView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
GenericPromptFloatTipsBase_1 = require("../../GenericPrompt/View/GenericPromptFloatTipsBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class TowerDefenseStrengthenTipsView extends GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase
{
    constructor()
    {
        super(...arguments);
        this._U1 = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await this.C4e()
    }
    async OnPlayingStartSequenceAsync()
    {
        await this._U1?.PlayStartSequenceAsync()
    }
    async OnPlayingCloseSequenceAsync()
    {
        await this._U1?.PlayCloseSequenceAsync()
    }
    async C4e()
    {
        var e;
        t = this.Data?.PromptId;
        s = this.GetItem(1);
        t && s && (t = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptMainTextObj(t), await (e = new TowerDefenseStrengthenTipsItem).CreateThenShowByActorAsync(s.GetOwner()); e.SetTextByKey(t.TextKey ?? ""); this._U1 = e)
    }
    SetMainText()
    {}
    SetExtraText()
    {}
}
exports.TowerDefenseStrengthenTipsView = TowerDefenseStrengthenTipsView;
class TowerDefenseStrengthenTipsItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    SetTextByKey(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    async PlayStartSequenceAsync()
    {
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt.PlaySequenceAsync("Start", e)
    }
    async PlayCloseSequenceAsync()
    {
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt.PlaySequenceAsync("Close", e)
    }
}
//# sourceMappingURL=TowerDefenceStrengthenTipsView.js.map
