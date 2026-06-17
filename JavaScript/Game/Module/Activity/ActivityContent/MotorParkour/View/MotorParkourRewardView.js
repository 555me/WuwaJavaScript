"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorParkourTaskItem_1 = require("./Item/MotorParkourTaskItem"),
    MotorParkourTaskTabItem_1 = require("./Item/MotorParkourTaskTabItem");
class MotorParkourRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.mFi = [], this.lbf = void 0, this.Ny1 = void 0, this.ubf =
            void 0, this.wNe = () => {
                this.Ny1.RefreshAllGridProxies(), this.Ooh()
            }, this.HEu = e => {
                this.lbf = e;
                e = this.mFi.findIndex(e => e.Id === this.lbf.Id);
                this.Ny1.SelectGridProxy(e), this.Ooh()
            }, this.Hwn = () => {
                var e = new MotorParkourTaskTabItem_1.MotorParkourTaskTabItem;
                return e.OnToggleCallback = this.HEu, e
            }, this.kou = () => {
                return new MotorParkourTaskItem_1.MotorParkourTaskItem
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UILoopScrollViewComponent],
            [6, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.CNe = e.ActivityData;
        new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.AMo), this.Ny1 = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(1), this.GetItem(3)
                .GetOwner(), this.Hwn), this.ubf = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(4), this.GetItem(6)
                .GetOwner(), this.kou);
        var t = [];
        this.mFi = this.CNe.GetLevelDataList(), t.push(this.Ny1.RefreshByDataAsync(this.mFi)), await Promise
            .all(t), this.lbf = e.SelectLevelData, this.HEu(this.lbf)
    }
    OnTick(e) {
        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"),
            t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime, t);
        this.GetText(7)
            ?.SetText(t)
    }
    Ooh() {
        var e = this.lbf.TaskList;
        this.ubf.RefreshByData(e, !1, () => {
            this.ubf.ScrollToGridIndex(0)
        }, !0)
    }
}
exports.MotorParkourRewardView = MotorParkourRewardView;
//# sourceMappingURL=MotorParkourRewardView.js.map
