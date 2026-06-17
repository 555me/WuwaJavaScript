"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryLimitTaskView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryLimitTaskItem_1 = require("./HonamiStoryLimitTaskItem"),
    HonamiStoryLimitTaskProItem_1 = require("./HonamiStoryLimitTaskProItem"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine");
class HonamiStoryLimitTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.lqe = void 0, this.hfl = void 0, this.T8e = void 0, this
            .VOe = () => {
                var i = new HonamiStoryLimitTaskItem_1.HonamiStoryLimitTaskItem;
                return i.OnClickToGet = this.qim, i
            }, this.qim = i => {
                var e = this.CNe.GetFinishedLimitTaskIds();
                HonamiStoryController_1.HonamiStoryController.SendHonamiStoryLimitTaskRewardRequest(e, () => {
                    this.Oim(), this.dx_()
                })
            }, this.mx_ = () => {
                var i = this.CNe.GetFinishedScoreRewardIds();
                HonamiStoryController_1.HonamiStoryController.SendHonamiStoryScoreRewardRequest(i, () => {
                    this.dx_()
                })
            }, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_MAIN)
            }, this.Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem, this.hfl = new HonamiStoryLimitTaskProItem_1
            .HonamiStoryLimitTaskProItem, this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.VOe, this.GetItem(2)
                .GetOwner());
        var i = [this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.hfl.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())],
            i = (await Promise.all(i), this.hfl.OnClickToGet = this.mx_, [this.Gim(), this.Fim()]);
        await Promise.all(i), this.lqe.SetHelpCallBack(this.pcr), this.lqe.SetCloseCallBack(this.Jvt), this
            .GetScrollViewWithScrollbar(1)
            .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
            ?.Play()
    }
    Oim() {
        new UiAsyncTask_1.UiAsyncTask("RefreshProgress", async () => {
                await this.Gim()
            })
            .Run()
    }
    async Gim() {
        var i = this.CNe.GetLimitTaskDataList();
        await this.T8e.RefreshByDataAsync(i, !0)
    }
    dx_() {
        new UiAsyncTask_1.UiAsyncTask("RefreshProgress", async () => {
                await this.Fim()
            })
            .Run()
    }
    async Fim() {
        var i = this.CNe.GetScoreRewardDataList(),
            e = this.CNe.GetCurrentScore();
        await this.hfl.RefreshAsync(e, i)
    }
}
exports.HonamiStoryLimitTaskView = HonamiStoryLimitTaskView;
//# sourceMappingURL=HonamiStoryLimitTaskView.js.map
