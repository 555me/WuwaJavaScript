"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossEntranceView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    UiNavigationNewController_1 = require("../../../UiNavigation/New/UiNavigationNewController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    LineCrossClawItem_1 = require("./LineCrossClawItem"),
    LineCrossDetailViewModel_1 = require("./LineCrossDetailViewModel");
class LineCrossEntranceView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.kid = void 0, this.lqe = void 0, this.ScrollView = void 0, this.Bqe = () => {
            return new LineCrossItem
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.kid = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LineCrossTitle") ?? ""), this.lqe
            .SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.AMo), this.ScrollView =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.Bqe),
            await Promise.resolve()
    }
    OnBeforeShow() {
        this.Og()
    }
    Og() {
        this.bqe()
    }
    async bqe() {
        var i = ModelManager_1.ModelManager.LineCrossModel.GetShowGroupList(this.kid.Id),
            e = [];
        for (const o of i) {
            var t = new ItemData;
            t.GroupId = o, t.Data = this.kid, e.push(t)
        }
        await this.ScrollView?.RefreshByDataAsync(e, !0);
        var r = i.length;
        let s = 0;
        for (let e = 0; e < r; e++)
            if (!ModelManager_1.ModelManager.LineCrossModel.GetGroupRewardState(this.kid.Id, i[e])) {
                s = e;
                break
            } this.ScrollView.BindLateUpdate(e => {
            var i = this.ScrollView.GetItemByIndex(s);
            UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0), this
                .ScrollView.UnBindLateUpdate(), this.ScrollView.LateScrollTo(i)
        })
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.kid.Id)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "FirstLevel" === e[0] && (e = this.ScrollView?.GetItemByIndex(0)) ? [e, e] :
            void 0
    }
}
exports.LineCrossEntranceView = LineCrossEntranceView;
class ItemData {
    constructor() {
        this.GroupId = 0, this.Data = void 0
    }
}
class LineCrossItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurrentData = void 0, this.Oid = void 0, this.YP = () => {
            var e = this.CurrentData.Data.Id,
                i = this.CurrentData.GroupId;
            ModelManager_1.ModelManager.LineCrossModel.GetGroupUnlockState(e, i) ? ((e =
                        new LineCrossDetailViewModel_1.LineCrossDetailViewModel)
                    .GroupId = i, e.LineCrossActivityData = this.CurrentData.Data, e.GridIndex = this
                    .GridIndex, UiManager_1.UiManager.OpenView("LineCrossDetailView", e)) :
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "LineCross_Challenge_LockTime")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    async OnBeforeStartAsync() {
        this.Oid = new LineCrossClawItem_1.LineCrossClawItem, await this.Oid.CreateThenShowByActorAsync(this
            .GetItem(2)
            .GetOwner())
    }
    Refresh(e, i, t) {
        this.CurrentData = e;
        var r = ModelManager_1.ModelManager.LineCrossModel.GetGroupState(e.Data.Id, e.GroupId),
            s = ModelManager_1.ModelManager.LineCrossModel.GetIfHiddenGroup(e.Data.Id, e.GroupId);
        switch (r) {
            case 0:
                this.Eid();
                break;
            case 1:
                this.Iid();
                break;
            case 2:
                this.Rxt();
                break;
            default:
                this.Eid()
        }
        this.Wbe(e.GroupId), this.Qbe(r, e), this.qid(t), this.v9i(2 === r), this.BNe(e.GroupId), this.Gid(s, r)
    }
    Gid(e, i) {
        this.Oid.Refresh(e, i)
    }
    BNe(e) {
        RedDotController_1.RedDotController.UnBindGivenUi("LineCrossGroupRedDot", this.GetItem(9), e),
            RedDotController_1.RedDotController.BindRedDot("LineCrossGroupRedDot", this.GetItem(9), void 0, e)
    }
    qid(e) {
        this.GetText(6)
            .SetText((e + 1)
                .toString())
    }
    v9i(e) {
        this.GetSprite(7)
            .SetUIActive(e)
    }
    Qbe(e, i) {
        let t = "";
        switch (e) {
            case 0:
                t = ModelManager_1.ModelManager.LineCrossModel.GetGroupRewardProgress(i.Data.Id, i.GroupId);
                break;
            case 1:
                t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LineCrossPass") ?? "";
                break;
            case 2:
                t = ModelManager_1.ModelManager.LineCrossModel.GetLockDescription(i.Data.Id, i.GroupId);
                break;
            default:
                t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LineCrossPass") ?? ""
        }
        this.GetText(5)
            .SetText(t)
    }
    Wbe(e) {
        e = ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
            .Name;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e)
    }
    Eid() {
        this.GetTexture(1)
            .SetColor(UE.Color.FromHex("3c187d")), this.GetSprite(3)
            .SetColor(UE.Color.FromHex("a591b7")), this.GetText(5)
            .SetColor(UE.Color.FromHex("ffffff")), this.GetSprite(8)
            .SetColor(UE.Color.FromHex("ffffff"))
    }
    Iid() {
        this.GetTexture(1)
            .SetColor(UE.Color.FromHex("1a5e45")), this.GetSprite(3)
            .SetColor(UE.Color.FromHex("84c991")), this.GetText(5)
            .SetColor(UE.Color.FromHex("93de9e")), this.GetSprite(8)
            .SetColor(UE.Color.FromHex("00ffc4"))
    }
    Rxt() {
        this.GetTexture(1)
            .SetColor(UE.Color.FromHex("881e32")), this.GetSprite(3)
            .SetColor(UE.Color.FromHex("5c4949")), this.GetText(5)
            .SetColor(UE.Color.FromHex("ff4141")), this.GetSprite(8)
            .SetColor(UE.Color.FromHex("ff4e4e"))
    }
}
//# sourceMappingURL=LineCrossEntranceView.js.map
