"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsTabViewBase = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
class SurvivorsTabViewBase extends UiTabViewBase_1.UiTabViewBase
{

    constructor()
    {

        super(...arguments);
        this.ItemScroll = void 0;
        this.CurrentItemId = -1;
        this.$An = e =>
        {

            "Start" === e && this.OnTriggerSequenceStartEvent()
        };
        this.OnCanClickItem = (e, t, i) =>
        {

            return e.Id !== this.CurrentItemId
        };
        this.OnItemClick = (e, t) =>
        {

            e.Id !== this.CurrentItemId && (e = t.GridIndex; this.sWt(e, !0))
        }
    }
    async InitSubComponents()
    {}
    OnTriggerSequenceStartEvent()
    {}
    AddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent; this.$An)
    }
    RemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent; this.$An)
    }
    async OnBeforeStartAsync()
    {

        var e = [];
        e.push(this.InitSubComponents()), e.push(this.Zqd()), await Promise.all(e)
    }
    OnShowUiTabViewFromToggle()
    {

        this.ItemScroll?.ResetGridController();
        this.UiViewSequence?.PlaySequence("Start")
    }
    OnShowUiTabViewFromView()
    {

        this.ItemScroll?.ResetGridController();
        this.UiViewSequence?.PlaySequence("Start")
    }
    async Zqd()
    {

        this.ItemScroll = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(this.GetLoopScrollComponentIndex()); this.GetItem(this.GetLoopItemIndex()).GetOwner(); this.CreateLoopItem.bind(this), !0);
        var e = this.GenerateItemUiDataList();
        this.mGe(e), await this.ItemScroll.RefreshByDataAsync(e, !1, !0);
        const t = this.ExtraParams;
        let i = 0;
        void 0 !== t && -1 !== (e = e.findIndex(e => e.Id === t)) && (i = e);
        this.ItemScroll.SelectGridProxy(i, !1);
        this.sWt(i, !1)
    }
    sWt(e; t = !0)
    {

        this.ItemScroll.SelectGridProxy(e);
        var i = this.ItemScroll.TryGetCachedData(e);
        this.CurrentItemId = i.Id, i.IsNew && (ModelManager_1.ModelManager.SurvivorsRogueModel.SetItemClicked(this.ItemType, i.Id); i.IsNew = !1; this.ItemScroll?.RefreshGridProxy(e));
        this.OnSelectItem(i, t)
    }
    mGe(e)
    {

        let t = 0;
        for (const i of e) i.LockState || t++;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WeaponEvolveTitle_UnlockedNum", t, e.length)
    }
}
exports.SurvivorsTabViewBase = SurvivorsTabViewBase;
//# sourceMappingURL=SurvivorsTabViewBase.js.map
