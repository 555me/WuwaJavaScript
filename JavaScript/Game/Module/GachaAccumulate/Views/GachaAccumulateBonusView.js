"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateBonusView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
GachaAccumulateContentFactory_1 = require("./GachaAccumulateContentFactory");
class GachaAccumulateBonusView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.zz = void 0;
        this.Dqp = 0;
        this.QJu = () =>
        {
            this.CloseMe()
        };
        this.Iqp = e =>
        {
            e === this.Dqp && this.zz.RefreshView(e)
        };
        this.xpt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.QJu]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        t = (this.Dqp = e, ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulatePrefabPath(e));
        e = GachaAccumulateContentFactory_1.GachaAccumulateContentFactory.CreateBonusContent(e);
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        t = (await e.CreateThenShowByPathAsync(t; this.GetItem(0)), (this.zz = e).SetOnClickBackButtonCallBack(this.xpt), UiManager_1.UiManager.GetViewByName("GachaMainView"));
        t && t.AddChildViewById(this.GetViewId())
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GachaAccumulateRewardClaimed; this.Iqp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GachaAccumulateRewardClaimed; this.Iqp)
    }
    async OnPlayingStartSequenceAsync()
    {
        await this.zz.PlayStartSequence()
    }
    async OnPlayingCloseSequenceAsync()
    {
        await this.zz.PlayCloseSequence()
    }
    OnBeforeShow()
    {
        var e = this.OpenParam;
        this.zz.RefreshView(e)
    }
}
exports.GachaAccumulateBonusView = GachaAccumulateBonusView;
//# sourceMappingURL=GachaAccumulateBonusView.js.map
