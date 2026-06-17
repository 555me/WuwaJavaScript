"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../Ui/UiManager");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
RoguelikeAchieveEntryPanel_1 = require("./RoguelikeAchieveEntryPanel");
RoguelikeAchieveLeftItem_1 = require("./RoguelikeAchieveLeftItem");
RoguelikeAchieveSpecialPanel_1 = require("./RoguelikeAchieveSpecialPanel");
RoguelikeAchieveTokenPanel_1 = require("./RoguelikeAchieveTokenPanel");
RoguelikeAchieveTotalPanel_1 = require("./RoguelikeAchieveTotalPanel");
class RoguelikeAchieveView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.QZp = void 0;
        this.XZp = void 0;
        this.YZp = void 0;
        this.zZp = void 0;
        this.JZp = void 0;
        this.ZZp = void 0;
        this.ee0 = void 0;
        this.te0 = void 0;
        this.HLn = void 0;
        this.ie0 = () =>
        {

            var e = this.HLn.SelectedSlotData;
            this.HLn.IsArchiveMode && e && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeAchieveSaveRecordRequest(e.SlotIndex).then(e =>
            {

                e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Rogue_HintText_SaveRecord")
            })
        };
        this.re0 = () =>
        {

            const e = this.HLn.SelectedSlotData;
            var i;
            this.HLn.IsArchiveMode && e && ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(515)).FunctionMap.set(2, () =>
            {

                ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeAchieveSaveRecordRequest(e.SlotIndex).then(e =>
                {

                    e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Rogue_HintText_CoverRecord")
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
        };
        this.oe0 = () =>
        {

            ModelManager_1.ModelManager.RoguelikeModel?.CheckInRoguelike() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
            {

                UiManager_1.UiManager.IsViewShow(this.Info.Name) && this.CloseMe()
            }) : (UiManager_1.UiManager.GetViewByName("RoguelikeSettleView") && UiManager_1.UiManager.CloseView("RoguelikeSettleView"); this.CloseMe())
        };
        this.ne0 = e =>
        {

            this.HLn.TempArchiveSaved(e);
            this.se0();
            this.ae0()
        };
        this.ae0 = () =>
        {

            var e = this.HLn.SelectedArchiveInfoData;
            i = this.HLn.IsTempRecordSelected;
            this.YZp?.Refresh(e);
            this.zZp?.Refresh(e);
            this.JZp?.Refresh(e);
            this.te0?.Refresh(e, i);
            this.he0()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.le0();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.XZp = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.XZp.SetFunction(this.ie0);
        this.ZZp = new ButtonItem_1.ButtonItem(this.GetItem(7));
        this.ZZp.SetFunction(this.oe0);
        this.ee0 = new ButtonItem_1.ButtonItem(this.GetItem(8));
        this.ee0.SetFunction(this.re0);
        this.QZp = new RoguelikeAchieveLeftItem_1.RoguelikeAchieveLeftItem;
        this.QZp.SetViewModel(this.HLn);
        this.QZp.BindOnSelectedRoguelikeInfoChanged(this.ae0);
        this.YZp = new RoguelikeAchieveTotalPanel_1.RoguelikeAchieveTotalPanel;
        this.YZp.SetViewModel(this.HLn);
        this.zZp = new RoguelikeAchieveTokenPanel_1.RoguelikeAchieveTokenPanel;
        this.zZp.SetViewModel(this.HLn);
        this.JZp = new RoguelikeAchieveSpecialPanel_1.RoguelikeAchieveSpecialPanel;
        this.JZp.SetViewModel(this.HLn);
        this.te0 = new RoguelikeAchieveEntryPanel_1.RoguelikeAchieveEntryPanel;
        this.te0.SetViewModel(this.HLn), await Promise.all([this.QZp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.YZp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.zZp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.JZp.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.te0.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())]);
        this.lqe.SetCloseCallBack(() =>
        {

            this.CloseMe()
        })
    }
    OnStart()
    {

        this.se0()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.ne0)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.ne0)
    }
    OnBeforeShow()
    {

        this.se0()
    }
    le0()
    {

        var e = this.OpenParam;
        e && (this.HLn = e)
    }
    se0()
    {

        this.QZp?.RefreshByViewModel();
        this.he0()
    }
    he0()
    {

        var e = this.HLn.IsArchiveMode;
        i = this.HLn.IsTempRecordSelected;
        t = this.HLn.SelectedSlotData;
        s = e && !i && !t?.ArchiveInfoData?.HasData;
        i = e && !i && !0 === t?.ArchiveInfoData?.HasData;
        t = this.HLn.IsTempRecordSaved;
        h = e && !t;
        o = h ? "Rogue_Record_CanSave" : "Rogue_Record_Saved";
        this.GetItem(2)?.SetUIActive(s);
        this.GetItem(9)?.SetUIActive(i);
        this.ZZp?.SetUiActive(e && t);
        this.XZp?.SetUiActive(e);
        this.XZp?.SetEnableClick(h);
        this.XZp?.SetLocalTextNew(o);
        this.ee0?.SetUiActive(e);
        this.ee0?.SetEnableClick(h);
        this.ee0?.SetLocalTextNew(o)
    }
}
exports.RoguelikeAchieveView = RoguelikeAchieveView;
//# sourceMappingURL=RoguelikeAchieveView.js.map
