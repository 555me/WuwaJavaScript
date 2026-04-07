"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainRootView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballMainRootViewBase_1 = require("./PinballMainRootViewBase"),
    PinballMainViewModel_1 = require("./PinballMainViewModel");
class PinballMainRootView extends PinballMainRootViewBase_1.PinballMainRootViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.ChangePlanetTexture = i => {
            this.SetTextureByPath(i, this.GetTexture(2))
        }, this.ChangePlanetMaskTexture = i => {
            this.SetTextureByPath(i, this.GetTexture(3))
        }, this.ChangePlanetSwitchTexture = i => {
            this.SetTextureByPath(i, this.GetTexture(4))
        }, this.SetViewTitle = i => {
            this.lqe.SetTitleLocalText(i)
        }, this.SetViewIcon = i => {
            this.lqe.SetTitleIconByResourceId(i)
        }, this.SetViewHelpId = i => {
            this.lqe.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
            })
        }, this.SetViewHelpBtnActive = i => {
            this.lqe.SetHelpBtnActive(i)
        }, this.B6e = () => {
            this.ViewModel.GetOverrideCloseFunc()?.()
        }
    }
    OnRegisterDefaultChildView() {
        var i = this.OpenParam;
        this.DefaultChildViewName = i.ChildView, this.JNC(i)
    }
    OnRegisterContentItem() {
        this.ContentItem = this.GetItem(1)
    }
    OnRegisterViewData() {
        this.ViewModel = new PinballMainViewModel_1.PinballMainViewModel, this.ViewModel.ChangePlanetTexture = this.ChangePlanetTexture, this.ViewModel.ChangePlanetMaskTexture = this.ChangePlanetMaskTexture, this.ViewModel.ChangePlanetSwitchTexture = this.ChangePlanetSwitchTexture, this.ViewModel.SetViewTitle = this.SetViewTitle, this.ViewModel.SetViewIcon = this.SetViewIcon, this.ViewModel.SetViewHelpId = this.SetViewHelpId, this.ViewModel.SetViewHelpBtnActive = this.SetViewHelpBtnActive
    }
    JNC(i) {
        var t, e, s;
        i.LevelId && (i = i.LevelId, t = (s = ModelManager_1.ModelManager.PinballModel.ActivityData).GetChapterIdByLevel(i), t = s.GetChapterData(t), e = s.GetLevelData(i), s = s.GetLevelDataListInChapter(i), e && this.ViewModel.SetSelectLevelData(e), t && this.ViewModel.SetChapterData(t), 0 < s.length) && this.ViewModel.SetLevelDataList(s)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(this.B6e), await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart() {
        this._rm()
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.CheckInPinballBattleDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        })
    }
}
exports.PinballMainRootView = PinballMainRootView;
//# sourceMappingURL=PinballMainRootView.js.map