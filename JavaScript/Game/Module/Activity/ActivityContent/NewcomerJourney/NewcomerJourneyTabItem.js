"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewcomerJourneyTabItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
NEWCOMER_TAB_LOCKED_RESOURCE_ID = "SP_TabLock";
NEWCOMER_TAB_FINISH_RESOURCE_ID = "SP_TabFinish";
class NewcomerJourneyTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Config = void 0;
        this.ActivityData = void 0;
        this.q8u = void 0;
        this.nqe = () =>
        {
            this.q8u?.(this.Config; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.nqe]]
    }
    SetActivityData(t)
    {
        this.ActivityData = t
    }
    Refresh(t, i, e)
    {
        var s;
        this.Config = t;
        this.GridIndex = e, t && this.ActivityData && (e = this.ActivityData.GetChapterHasReward(t.Id); this.GetItem(3).SetUIActive(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name); e = i ? 1 : 0; this.GetExtendToggle(0)?.SetToggleStateForce(e); i = this.ActivityData.GetChapterIsLock(t.Id); e = this.ActivityData.GetChapterTaskAllComplete(t.Id); t = this.ActivityData.GetChapterRewardHasGet(t.Id), (s = this.GetSprite(2)).SetUIActive(i || e), i || e && t) && (e = i ? NEWCOMER_TAB_LOCKED_RESOURCE_ID : NEWCOMER_TAB_FINISH_RESOURCE_ID; t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.TrySetSpriteByPath(t, s, !1)
    }
    SetBtnClickCallback(t)
    {
        this.q8u = t
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0).SetToggleState(1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0)?.SetToggleState(0)
    }
}
exports.NewcomerJourneyTabItem = NewcomerJourneyTabItem;
//# sourceMappingURL=NewcomerJourneyTabItem.js.map
