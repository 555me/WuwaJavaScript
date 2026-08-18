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
        this.tf0 = void 0;
        this.if0 = void 0;
        this.rf0 = void 0;
        this.of0 = void 0;
        this.nf0 = void 0;
        this.sf0 = void 0;
        this.af0 = void 0;
        this.hf0 = void 0;
        this.HLn = void 0;
        this.lf0 = () =>
        {
            var e = this.HLn.SelectedSlotData;
            this.HLn.IsArchiveMode && e && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeAchieveSaveRecordRequest(e.SlotIndex).then(e =>
            {
                e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Rogue_HintText_SaveRecord")
            })
        };
        this._f0 = () =>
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
        this.uf0 = () =>
        {
            ModelManager_1.ModelManager.RoguelikeModel?.CheckInRoguelike() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().finally(() =>
            {
                UiManager_1.UiManager.IsViewShow(this.Info.Name) && this.CloseMe()
            }) : (UiManager_1.UiManager.GetViewByName("RoguelikeSettleView") && UiManager_1.UiManager.CloseView("RoguelikeSettleView"); this.CloseMe())
        };
        this.cf0 = e =>
        {
            this.HLn.TempArchiveSaved(e);
            this.df0();
            this.mf0()
        };
        this.mf0 = () =>
        {
            var e = this.HLn.SelectedArchiveInfoData;
            i = this.HLn.IsTempRecordSelected;
            this.rf0?.Refresh(e);
            this.of0?.Refresh(e);
            this.nf0?.Refresh(e);
            this.hf0?.Refresh(e, i);
            this.gf0()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.ff0();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.if0 = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.if0.SetFunction(this.lf0);
        this.sf0 = new ButtonItem_1.ButtonItem(this.GetItem(7));
        this.sf0.SetFunction(this.uf0);
        this.af0 = new ButtonItem_1.ButtonItem(this.GetItem(8));
        this.af0.SetFunction(this._f0);
        this.tf0 = new RoguelikeAchieveLeftItem_1.RoguelikeAchieveLeftItem;
        this.tf0.SetViewModel(this.HLn);
        this.tf0.BindOnSelectedRoguelikeInfoChanged(this.mf0);
        this.rf0 = new RoguelikeAchieveTotalPanel_1.RoguelikeAchieveTotalPanel;
        this.rf0.SetViewModel(this.HLn);
        this.of0 = new RoguelikeAchieveTokenPanel_1.RoguelikeAchieveTokenPanel;
        this.of0.SetViewModel(this.HLn);
        this.nf0 = new RoguelikeAchieveSpecialPanel_1.RoguelikeAchieveSpecialPanel;
        this.nf0.SetViewModel(this.HLn);
        this.hf0 = new RoguelikeAchieveEntryPanel_1.RoguelikeAchieveEntryPanel;
        this.hf0.SetViewModel(this.HLn), await Promise.all([this.tf0.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.rf0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.of0.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.nf0.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.hf0.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())]);
        this.lqe.SetCloseCallBack(() =>
        {
            this.CloseMe()
        })
    }
    OnStart()
    {
        this.df0()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.cf0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved; this.cf0)
    }
    OnBeforeShow()
    {
        this.df0()
    }
    ff0()
    {
        var e = this.OpenParam;
        e && (this.HLn = e)
    }
    df0()
    {
        this.tf0?.RefreshByViewModel();
        this.gf0()
    }
    gf0()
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
        this.sf0?.SetUiActive(e && t);
        this.if0?.SetUiActive(e);
        this.if0?.SetEnableClick(h);
        this.if0?.SetLocalTextNew(o);
        this.af0?.SetUiActive(e);
        this.af0?.SetEnableClick(h);
        this.af0?.SetLocalTextNew(o)
    }
}
exports.RoguelikeAchieveView = RoguelikeAchieveView;
//# sourceMappingURL=RoguelikeAchieveView.js.map
