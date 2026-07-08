"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoNormalRewardView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoRewardItem_1 = require("./KurotatoRewardItem");
class KurotatoNormalRewardView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.npg = void 0;
        this._qp = [1, 0, 2];
        this.Ffm = () =>
        {
            var e = new KurotatoRewardItem_1.KurotatoRewardItem;
            return e.SetReceiveClickCallback(this.hpg), e
        };
        this.hpg = () =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetNormalRewardCanClaimableIdList();
            e.length <= 0 || ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.RequestNormalReward(e)
        };
        this.Og = () =>
        {
            this.apg()
        };
        this.lPe = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshKurotatoNormalRewardData; this.Og)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshKurotatoNormalRewardData; this.Og)
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        var e = [];
        e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), await Promise.all(e);
        this.lqe.SetCloseCallBack(this.lPe);
        this.lpg()
    }
    OnBeforeShow()
    {
        this.Og()
    }
    lpg()
    {
        this.npg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.Ffm, void 0)
    }
    apg()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetNormalRewardDataList();
        e.sort((e, t) =>
        {
            e = e.Status;
            t = t.Status;
            return this._qp.indexOf(e) - this._qp.indexOf(t)
        });
        this.npg?.RefreshByData(e, void 0, !0)
    }
}
exports.KurotatoNormalRewardView = KurotatoNormalRewardView;
//# sourceMappingURL=KurotatoNormalRewardView.js.map
