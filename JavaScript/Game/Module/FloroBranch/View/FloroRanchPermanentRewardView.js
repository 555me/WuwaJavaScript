"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchPermanentRewardView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchTaskItem_1 = require("./Item/FloroRanchTaskItem");
class FloroRanchPermanentRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.qoh = void 0, this.zja = e => {
            var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            t.Id === e && (e = t.GetPermanentTaskData(), this.qoh.RefreshByData(e, void 0, !0),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, t.Id))
        }, this.VOe = () => {
            var e = new FloroRanchTaskItem_1.FloroRanchTaskItem;
            return e.OnGetBtnClick = this.W9u, e
        }, this.W9u = () => {
            var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData()
                .GetFloroRanchReceivableTaskIds(!1);
            FloroRanchController_1.FloroRanchController.RequestTaskReward(e)
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(),
            t = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            e = (t.SetTitle(e.GetTitle()), t.SetHelpBtnActive(!1), t.SetCloseCallBack(this.AMo), this.qoh =
                new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.VOe), ModelManager_1
                .ModelManager.FloroRanchModel.GetActivityData()
                .GetPermanentTaskData());
        await this.qoh.RefreshByDataAsync(e, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.zja)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.zja)
    }
}
exports.FloroRanchPermanentRewardView = FloroRanchPermanentRewardView;
//# sourceMappingURL=FloroRanchPermanentRewardView.js.map
