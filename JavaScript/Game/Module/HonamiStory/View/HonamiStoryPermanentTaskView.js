"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryPermanentTaskView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryPermanentTaskItem_1 = require("./HonamiStoryPermanentTaskItem"),
    HonamiStoryProfitPanel_1 = require("./Items/HonamiStoryProfitPanel"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine");
class HonamiStoryPermanentTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.lqe = void 0, this.T8e = void 0, this.Vwm = void 0, this.VOe = () => {
            var e = new HonamiStoryPermanentTaskItem_1.HonamiStoryPermanentTaskItem;
            return e.OnClickToGet = this.qim, e
        }, this.qim = e => {
            var i = this.CNe.GetPermanentTaskIdsByState(0);
            HonamiStoryController_1.HonamiStoryController.SendHonamiStoryPermanentTaskRewardRequest(i, () => {
                this.Oim()
            })
        }, this.pcr = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1.HONAMI_HELP_MAIN)
        }, this.Jvt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.VOe, this.GetItem(2).GetOwner()), this.Vwm = new HonamiStoryProfitPanel_1.HonamiStoryProfitPanel, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.Vwm.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.Gim()]), this.lqe.SetHelpCallBack(this.pcr), this.lqe.SetCloseCallBack(this.Jvt), this.Vwm.RefreshNormal(!1);
        var e = this.CNe.IsUnLock(),
            i = (this.GetItem(3).SetUIActive(e), this.GetText(4)),
            t = this.GetText(5);
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, "HonamiStory_ProfilePictureName"), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "HonamiStory_RewardPrompt"), t.SetUIActive(e), this.GetScrollViewWithScrollbar(1).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    Oim() {
        new UiAsyncTask_1.UiAsyncTask("RefreshProgress", async () => {
            await this.Gim()
        }).Run()
    }
    async Gim() {
        var e = this.CNe.GetPermanentTaskDataList();
        await this.T8e.RefreshByDataAsync(e, !0)
    }
}
exports.HonamiStoryPermanentTaskView = HonamiStoryPermanentTaskView;
//# sourceMappingURL=HonamiStoryPermanentTaskView.js.map