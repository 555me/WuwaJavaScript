"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorRewardQuestItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class SpringManorRewardQuestItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BOe = 0, this.X0g = void 0, this.T8e = void 0, this.q8g = void 0, this
            .OnSkipClick = void 0, this.Y8d = () => {
                if (0 !== this.BOe)
                    if (ModelManager_1.ModelManager.SpringManorModel.CheckInInstance()) {
                        var i = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTaskConfigById(this
                            .BOe);
                        if (i) {
                            switch (i.SkipType) {
                                case 1:
                                    var r = i.SkipParam[0],
                                        t = i.SkipParam.length;
                                    if (1 === t) UiManager_1.UiManager.OpenView(r);
                                    else if (2 === t) {
                                        t = i.SkipParam[1];
                                        let e = void 0;
                                        e = isNaN(Number(t)) ? t : Number(t), UiManager_1.UiManager.OpenView(r,
                                            e)
                                    } else {
                                        t = i.SkipParam.slice(1);
                                        UiManager_1.UiManager.OpenView(r, t)
                                    }
                                    break;
                                case 2:
                                    ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                                        ?.TrackRewardTask(this.BOe)
                            }
                            this.OnSkipClick?.(i.SkipType)
                        }
                    } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "Spring26_BanSkipTips")
            }, this.FVc = () => {
                this.X0g?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [0, this.Y8d]
        ]
    }
    async OnBeforeStartAsync() {
        this.q8g = new ButtonItem_1.ButtonItem, this.q8g.SetFunction(this.FVc), await this.q8g
            .OnlyCreateByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), () =>
                new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid), this.GetText(5)
            ?.SetUIActive(!0), this.q8g?.SetRedDotVisible(!0)
    }
    Refresh(e, i, r) {
        var t, o, s = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetRewardTaskData(e);
        s && (o = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTaskConfigById(e)) && (this.BOe = e,
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), o.Desc), this.GetText(5)
            .SetText(s.Current + "/" + s.Target), e = ConfigManager_1.ConfigManager.RewardConfig
            .GetDropPackagePreviewItemList(o.DropId), this.T8e?.RefreshByData(e), e = 0 === s.Status, t =
            2 === s.Status, s = 1 === s.Status, o = 0 < o.SkipType, this.q8g?.SetUiActive(e), this
            .GetButton(0)
            .RootUIComp.SetUIActive(s && o), this.GetItem(2)
            .SetUIActive(s && !o), this.GetItem(3)
            .SetUIActive(t))
    }
    SetReceiveClickCallback(e) {
        this.X0g = e
    }
}
exports.SpringManorRewardQuestItem = SpringManorRewardQuestItem;
//# sourceMappingURL=SpringManorRewardQuestItem.js.map
