"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixResTierItem = void 0;
const LaunchComponentsAction_1 = require("../LaunchComponentsAction");
HotFixManager_1 = require("./HotFixManager");
class HotFixResTierItem extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.hHy = 0;
        this.Zqe = void 0
    }
    OnStart()
    {
        this.GetExtendToggle(0)?.OnStateChange.Add(t =>
        {
            1 === t && this.Zqe?.(this.hHy; this.GetExtendToggle(0))
        })
    }
    OnBeforeDestroy()
    {
        this.Zqe = void 0
    }
    RefreshItem(t)
    {
        this.hHy = t;
        this.SetText(HotFixManager_1.HotFixManager.GetResourceQualityTierTextId(t))
    }
    SetText(t, ...e)
    {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t, ...e)
    }
    SetToggleState(t)
    {
        this.GetExtendToggle(0)?.SetToggleState(t ? 1 : 0, !0)
    }
    SetCurrentTag(t, e)
    {
        this.GetItem(2)?.SetUIActive(t), t && HotFixManager_1.HotFixManager.SetLocalText(this.GetText(3), e ? "ResourceQualityTier_Recommend" : "ResourceQualityTier_Current")
    }
    BindClickCallback(t)
    {
        this.Zqe = t
    }
}
exports.HotFixResTierItem = HotFixResTierItem;
//# sourceMappingURL=HotFixResTierItem.js.map
