"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemCollectRewardBtn = exports.HonamiStoryItemCollectView = void 0;
const UE = require("ue"),
    DropPackageById_1 = require("../../../../Core/Define/ConfigQuery/DropPackageById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryItemCollectItem_1 = require("./Items/HonamiStoryItemCollectItem");
class HonamiStoryItemCollectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Wim = void 0, this.lqe = void 0, this.zsm = void 0, this.Jsm = void 0, this
            .s6e = void 0, this.Zsm = () => {
                var t = new HonamiStoryItemCollectItem_1.HonamiStoryItemCollectItemView;
                return t.OnClickToggleBack = this.jbe, t.CanToggleChange = this.Bpt, t
            }, this.Og = () => {
                this.Ycm();
                var t = this.Zam();
                this.zsm.GetGenericLayout()
                    .DeselectCurrentGridProxy(), this.zsm.RefreshByData(t), this.jbe(0, t[0])
            }, this.jbe = (t, e) => {
                this.Jsm = e, this.zsm.SelectGridProxy(t), this.SetTextureByPath(e.GetConfig.Icon, this
                        .GetTexture(9)), this.GetTexture(9)
                    .SetChangeColor(0 === e.State, this.GetTexture(9)
                        .changeColor), this.GetItem(8)
                    .SetUIActive(0 === e.State), 0 !== this.Jsm.State && (LguiUtil_1.LguiUtil.SetLocalTextNew(
                        this.GetText(3), this.Jsm.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                        4), this.Jsm.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), this.Jsm
                        .Desc)), this.GetItem(2)
                    .SetUIActive(0 !== this.Jsm.State), this.GetText(4)
                    .SetUIActive(0 !== this.Jsm.State), this.s6e.RefreshView(this.Jsm)
            }, this.Bpt = t => t !== this.zsm.GetSelectedIndex(), this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_COLLECT)
            }, this.Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetHelpCallBack(this.pcr), this.lqe
            .SetCloseCallBack(this.Jvt), this.Wim = ModelManager_1.ModelManager.HonamiStoryModel
            .GetActivityData(), this.Wim ? (this.s6e = new HonamiStoryItemCollectRewardBtn, this.zsm =
                new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.Zsm,
                    this.GetExtendToggle(1)
                    .GetOwner()), t = [this.lqe.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner()), this.s6e.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())], await Promise.all(t), 0 < this.Wim.GetItemCollectionDataList()
                .length && (await this.zsm.RefreshByDataAsync(this.Zam(), !0), this.Ycm(), this.jbe(0, this
                .Zam()[0]))) : this.CloseMe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryItemCollectGetReward, this.Og)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryItemCollectGetReward, this.Og)
    }
    Ycm() {
        var t = this.zcm()
            .toString(),
            e = this.Wim.GetItemCollectionDataList()
            .length.toString();
        this.GetText(7)
            .SetText(t + "/" + e)
    }
    zcm() {
        let t = 0;
        for (const e of this.Wim.GetItemCollectionDataList()) 0 !== e.State && (t += 1);
        return t
    }
    Zam() {
        if (!this.Wim) return [];
        const i = {
            [1]: 1,
            2: 2,
            0: 3
        };
        return [...this.Wim.GetItemCollectionDataList()].sort((t, e) => i[t.State] - i[e.State])
    }
}
exports.HonamiStoryItemCollectView = HonamiStoryItemCollectView;
class HonamiStoryItemCollectRewardBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Jsm = void 0, this.qsi = void 0, this.YDo = () => {
            if (void 0 !== this.Jsm) switch (this.Jsm.State) {
                case 1:
                    ActivityControllerHolder_1.ActivityControllerHolder.HonamiStoryController
                        .SendHonamiStoryItemCollectionRequest([this.Jsm.Id]);
                    break;
                case 2:
                    return;
                case 0:
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "ConditionGroup_12902001_HintText")
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YDo]
        ]
    }
    async OnBeforeStartAsync() {
        this.qsi = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, await this.qsi
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.qsi.SetAllowClickBack(!1), this.qsi.BindOnExtendToggleClicked(this.YDo)
    }
    RefreshView(t) {
        this.Jsm = t, this.GetSprite(2)
            .SetUIActive(1 === this.Jsm.State), this.GetItem(1)
            ?.SetUIActive(!0);
        var e, i, s = t.DropId;
        for ([e, i] of DropPackageById_1.configDropPackageById.GetConfig(s)
            .DropPreview) {
            var r = [{
                ItemId: e,
                IncId: 0
            }, i];
            this.qsi?.Refresh(r);
            break
        }
        this.qsi.SetLockBlackVisible(0 === t.State), this.qsi.SetRedDotVisible(1 === t.State), this.GetItem(3)
            .SetUIActive(1 === t.State), this.GetItem(4)
            .SetUIActive(1 === t.State), this.qsi.SetReceivedVisible(2 === t.State)
    }
}
exports.HonamiStoryItemCollectRewardBtn = HonamiStoryItemCollectRewardBtn;
//# sourceMappingURL=HonamiStoryItemCollectView.js.map
