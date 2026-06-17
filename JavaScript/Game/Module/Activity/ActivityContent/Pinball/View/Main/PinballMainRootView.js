"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballMainRootView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
PinballMainRootViewBase_1 = require("./PinballMainRootViewBase");
PinballMainViewModel_1 = require("./PinballMainViewModel");
class PinballMainRootView extends PinballMainRootViewBase_1.PinballMainRootViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.ChangePlanetTexture = t =>
        {

            this.SetTextureByPath(t; this.GetTexture(2))
        };
        this.ChangePlanetMaskTexture = t =>
        {

            this.SetTextureByPath(t; this.GetTexture(3))
        };
        this.ChangePlanetSwitchTexture = t =>
        {

            this.SetTextureByPath(t; this.GetTexture(4))
        };
        this.SetViewTitle = t =>
        {

            this.lqe.SetTitleLocalText(t)
        };
        this.SetViewIcon = t =>
        {

            this.lqe.SetTitleIconByResourceId(t)
        };
        this.SetViewHelpId = t =>
        {

            this.lqe.SetHelpCallBack(() =>
            {

                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            })
        };
        this.SetViewHelpBtnActive = t =>
        {

            this.lqe.SetHelpBtnActive(t)
        };
        this.B6e = () =>
        {

            this.ViewModel.GetOverrideCloseFunc()?.()
        }
    }
    OnRegisterDefaultChildView()
    {

        var t = this.OpenParam;
        this.DefaultChildViewName = t.ChildView;
        this.A6C(t)
    }
    OnRegisterContentItem()
    {

        this.ContentItem = this.GetItem(1)
    }
    OnRegisterViewData()
    {

        this.ViewModel = new PinballMainViewModel_1.PinballMainViewModel;
        this.ViewModel.ChangePlanetTexture = this.ChangePlanetTexture;
        this.ViewModel.ChangePlanetMaskTexture = this.ChangePlanetMaskTexture;
        this.ViewModel.ChangePlanetSwitchTexture = this.ChangePlanetSwitchTexture;
        this.ViewModel.SetViewTitle = this.SetViewTitle;
        this.ViewModel.SetViewIcon = this.SetViewIcon;
        this.ViewModel.SetViewHelpId = this.SetViewHelpId;
        this.ViewModel.SetViewHelpBtnActive = this.SetViewHelpBtnActive
    }
    A6C(t)
    {

        var e, i, s;
        t.LevelId && (t = t.LevelId; e = (s = ModelManager_1.ModelManager.PinballModel.ActivityData).GetChapterIdByLevel(t); e = s.GetChapterData(e); i = s.GetLevelData(t); s = s.GetLevelDataListInChapter(t), i && this.ViewModel.SetSelectLevelData(i), e && this.ViewModel.SetChapterData(e), 0 < s.length) && this.ViewModel.SetLevelDataList(s)
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {

        await super.OnBeforeStartAsync();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.lqe.SetCloseCallBack(this.B6e), await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {

        this._rm()
    }
    OnBeforeHide()
    {

        var t = ModelManager_1.ModelManager.PinballModel?.ActivityData;
        t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)
    }
    _rm()
    {

        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {

            ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.CheckInPinballBattleDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        })
    }
}
exports.PinballMainRootView = PinballMainRootView;
//# sourceMappingURL=PinballMainRootView.js.map
