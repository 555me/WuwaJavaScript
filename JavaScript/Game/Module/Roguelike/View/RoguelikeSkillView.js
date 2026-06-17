"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeSkillView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    RoguelikeSkillDetail_1 = require("./RoguelikeSkillDetail"),
    RoguelikeTalentTreeNodeRowItem_1 = require("./TalentTree/RoguelikeTalentTreeNodeRowItem");
class RoguelikeSkillView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.HLn = void 0, this.lqe = void 0, this.P2C = void 0, this.xqe = void 0, this
            .CreateRowItem = () => {
                return new RoguelikeTalentTreeNodeRowItem_1.RoguelikeTalentTreeNodeRowItem
            }, this.OnBtnSkillOverViewClick = () => {
                UiManager_1.UiManager.OpenView("RoguelikeSkillOverView")
            }, this.Djd = (e, i) => {
                e && (void 0 !== this.HLn.CurSelectNode && this.HLn.CurSelectNode.SetNodeToggleState?.(!1, !1),
                    this.HLn.SelectNode(i), i.SetNodeToggleState?.(!0, !1), this.P2C.Refresh(i.Config))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.OnBtnSkillOverViewClick]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.RoguelikeModel.ClearTalentTreeViewModel(), this.HLn = ModelManager_1
            .ModelManager.RoguelikeModel.GetTalentTreeViewModel();
        var e = this.OpenParam,
            e = (this.HLn.Init(e), this.HLn.OnClickNode = this.Djd, []);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), e.push(this.lqe.SetCurrencyItemList([ModelManager_1.ModelManager.RoguelikeModel
                .GetParamConfigBySeasonId()
                .SkillPoint
            ])), this.P2C = new RoguelikeSkillDetail_1.RoguelikeSkillDetail, e.push(this.P2C
                .CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(3), this.CreateRowItem), e.push(this.xqe.RefreshByDataAsync(this.HLn
                .RowDataList)), await Promise.all(e), this.GetButton(5)
            .RootUIComp.SetUIActive(!1)
    }
    OnStart() {
        var e = this.HLn.GetDefaultSelectNode();
        this.Djd(!0, e), this.u$c(e, !0)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.RoguelikeModel.ClearTalentTreeViewModel()
    }
    async u$c(e, i = !1) {
        await TimerSystem_1.TimerSystem.Wait(TimerSystem_1.MIN_TIME);
        var t = (0, puerts_1.$ref)(new UE.Vector2D(this.xqe.ContentItem.RelativeLocation)),
            e = this.xqe.GetItemByKey(Math.max(e.Row - 1, 1));
        this.GetScrollViewWithScrollbar(3)
            .ScrollToTop(t, e, i)
    }
}
exports.RoguelikeSkillView = RoguelikeSkillView;
//# sourceMappingURL=RoguelikeSkillView.js.map
