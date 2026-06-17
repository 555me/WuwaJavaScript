"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopSpRewardItem = exports.CoopSpRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class CoopSpRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.H3e = void 0, this.AOe = () => {
            this.Z3e()
        }, this.rOe = () => {
            var e = new CoopSpRewardItem;
            return e.OnRewardBtnClick = this.g6e, e
        }, this.g6e = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.CoopActivityController.RequestCoopSpReward(
                this.CNe)
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.AMo]
        ]
    }
    OnStart() {
        this.CNe = this.OpenParam, this.H3e = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(1), this.rOe), this.Z3e(!0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCoopLevelUpdate, this.AOe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnCoopSpUpdate, this.AOe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCoopLevelUpdate, this.AOe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnCoopSpUpdate, this.AOe)
    }
    Z3e(e = !1) {
        this.H3e.RefreshByData(this.CNe.CoopSpRewardDataList, () => {
            this.GetScrollViewWithScrollbar(1)
                ?.SetScrollProgress(0)
        }, e)
    }
}
exports.CoopSpRewardView = CoopSpRewardView;
class CoopSpRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$8i = void 0, this.OnRewardBtnClick = () => {}, this.qsi = void 0, this.YDo =
            () => {
                this.$8i && this.OnRewardBtnClick()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.YDo]
        ]
    }
    OnStart() {
        this.qsi = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.qsi.Initialize(this.GetItem(2)
            .GetOwner())
    }
    Refresh(e, t, i) {
        this.$8i = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.GetConfig.ShowText);
        var r = (ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.$8i.GetConfig.ActivityId))
            .GetCurTotalCoopLevel(),
            r = Math.min(r, e.GetConfig.RoleLevelSum),
            r = (this.GetText(1)
                .SetText(`${r}/<color=#b4aaca>${e.GetConfig.RoleLevelSum}</color>`), ConfigManager_1
                .ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.GetConfig.Reward)),
            r = r[0];
        this.qsi.RefreshByConfigId(r[0].ItemId, r[1], void 0, 2 === e.State), this.Nda(e.State)
    }
    Nda(e) {
        var t = 1 === e,
            i = 2 === e;
        this.GetButton(3)
            .RootUIComp.SetUIActive(t), this.GetSprite(4)
            .SetUIActive(i), this.GetItem(5)
            .SetUIActive(0 === e)
    }
}
exports.CoopSpRewardItem = CoopSpRewardItem;
//# sourceMappingURL=CoopSpRewardView.js.map
