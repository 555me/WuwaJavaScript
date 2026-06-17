"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    HelpController_1 = require("../../../../Help/HelpController"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    SpringManorController_1 = require("../SpringManorController"),
    SpringManorBrochureItem_1 = require("./Item/SpringManorBrochureItem");
class SpringManorBrochureView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Byg = void 0, this.LOe = 0, this.m5g = 0, this.zJg = !1,
            this.AIf = (e, r) => {
                var i;
                "Sequence_Content_In" === r ? (i = this.Byg?.GetItemByIndex(this.m5g)) && this
                    .GetScrollViewWithScrollbar(1)
                    ?.ScrollTo(i, !0) : "Sequence_Brochure_Start_Unlock" === r && this.J8g()
            }, this.qoc = () => {
                var e = new SpringManorBrochureItem_1.SpringManorBrochureItem;
                return e.SetToggleCallBack(this.ClickItem), e.SetClickGetButtonCallBack(this.lNg), e
            }, this.D3e = () => {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)
                    .GetHelpId();
                HelpController_1.HelpController.OpenHelpById(e)
            }, this.lNg = e => {
                var r, e = e?.ConfigId ?? 0;
                0 < e && (r = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetBookItemDataById(
                    e)) && r.aug === Protocol_1.Aki.Protocol.aug.Proto_BookItemUnlock && SpringManorController_1
                    .SpringManorController.RequestBrochureReward(this.LOe, 2, e, !0)
            }, this.ClickItem = e => {
                e = {
                    ActivityId: this.LOe,
                    StartIndex: e?.Index,
                    IsHideReward: this.zJg
                };
                UiManager_1.UiManager.OpenView("Spring26BrochureDetailView", e)
            }, this.Fyg = () => {
                this.Xyg()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(
            this.GetItem(4)), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(() => {
            UiManager_1.UiManager.ResetToBattleView()
        }), this.Byg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1),
            this.qoc)
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        this.zJg = e?.IsHideReward ?? !1, this.LOe = e?.ActivityId ?? ModelManager_1.ModelManager
            .SpringManorModel.ActivityData.Id, this.lqe?.SetTitleByTextIdAndArgNew("Brochure_ActivityName"),
            this.lqe?.SetHelpCallBack(this.D3e), this.Xyg()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate, this.Fyg)
    }
    Xyg() {
        var n = ConfigManager_1.ConfigManager.SpringManorConfig.GetSpringManorBrochureByActivityAndType(this
            .LOe, 2);
        if (n) {
            var o = [];
            let r = 0,
                i = -1,
                t = -1;
            for (let e = 0; e < n.BookItemIds.length; e++) {
                var s, a, h = n.BookItemIds[e];
                ConfigManager_1.ConfigManager.SpringManorConfig.GetSpringManorBookItemById(h) && (s =
                    new SpringManorBrochureItem_1.BrochureItemData, this.zJg ? s.State = 2 : (a =
                        ModelManager_1.ModelManager.SpringManorModel.ActivityData, s.State = a
                        .GetBookItemStateById(h)), 2 === s.State ? r++ : i < 0 && 0 === s.State ? i = e :
                    t < 0 && 1 === s.State && (t = e), s.ConfigId = h, s.Index = e, o.push(s))
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Brochure_ProgressStatus", r, n.BookItemIds
                .length), this.m5g = 0 <= t ? t : 0 <= i ? i : 0, this.Byg?.RefreshByData(o)
        }
    }
    J8g() {
        this.Byg?.GetScrollItemList()
            .forEach(e => {
                e.CheckPlayUnlockSequence()
            })
    }
}
exports.SpringManorBrochureView = SpringManorBrochureView;
//# sourceMappingURL=SpringManorBrochureView.js.map
