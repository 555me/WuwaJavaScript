"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    RoguelikeAchieveEntryPanel_1 = require("./RoguelikeAchieveEntryPanel"),
    RoguelikeAchieveLeftItem_1 = require("./RoguelikeAchieveLeftItem"),
    RoguelikeAchieveSpecialPanel_1 = require("./RoguelikeAchieveSpecialPanel"),
    RoguelikeAchieveTokenPanel_1 = require("./RoguelikeAchieveTokenPanel"),
    RoguelikeAchieveTotalPanel_1 = require("./RoguelikeAchieveTotalPanel");
class RoguelikeAchieveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Qg0 = void 0, this.Xg0 = void 0, this.Yg0 = void 0, this
            .zg0 = void 0, this.Jg0 = void 0, this.Zg0 = void 0, this.ef0 = void 0, this.tf0 = void 0, this
            .HLn = void 0, this.if0 = () => {
                var e = this.HLn.SelectedSlotData;
                this.HLn.IsArchiveMode && e && ControllerHolder_1.ControllerHolder.RoguelikeController
                    .RoguelikeAchieveSaveRecordRequest(e.SlotIndex)
                    .then(e => {
                        e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "Rogue_HintText_SaveRecord")
                    })
            }, this.rf0 = () => {
                const e = this.HLn.SelectedSlotData;
                var i;
                this.HLn.IsArchiveMode && e && ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(515))
                    .FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.RoguelikeController
                            .RoguelikeAchieveSaveRecordRequest(e.SlotIndex)
                            .then(e => {
                                e && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                                    .ShowTipsByTextId("Rogue_HintText_CoverRecord")
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.of0 = () => {
                ModelManager_1.ModelManager.RoguelikeModel?.CheckInRoguelike() ? ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
                    .finally(() => {
                        UiManager_1.UiManager.IsViewShow(this.Info.Name) && this.CloseMe()
                    }) : (UiManager_1.UiManager.GetViewByName("RoguelikeSettleView") && UiManager_1.UiManager
                        .CloseView("RoguelikeSettleView"), this.CloseMe())
            }, this.nf0 = e => {
                this.HLn.TempArchiveSaved(e), this.sf0(), this.af0()
            }, this.af0 = () => {
                var e = this.HLn.SelectedArchiveInfoData,
                    i = this.HLn.IsTempRecordSelected;
                this.Yg0?.Refresh(e), this.zg0?.Refresh(e), this.Jg0?.Refresh(e), this.tf0?.Refresh(e, i), this
                    .hf0()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lf0(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.Xg0 =
            new ButtonItem_1.ButtonItem(this.GetItem(3)), this.Xg0.SetFunction(this.if0), this.Zg0 =
            new ButtonItem_1.ButtonItem(this.GetItem(7)), this.Zg0.SetFunction(this.of0), this.ef0 =
            new ButtonItem_1.ButtonItem(this.GetItem(8)), this.ef0.SetFunction(this.rf0), this.Qg0 =
            new RoguelikeAchieveLeftItem_1.RoguelikeAchieveLeftItem, this.Qg0.SetViewModel(this.HLn), this.Qg0
            .BindOnSelectedRoguelikeInfoChanged(this.af0), this.Yg0 = new RoguelikeAchieveTotalPanel_1
            .RoguelikeAchieveTotalPanel, this.Yg0.SetViewModel(this.HLn), this.zg0 =
            new RoguelikeAchieveTokenPanel_1.RoguelikeAchieveTokenPanel, this.zg0.SetViewModel(this.HLn), this
            .Jg0 = new RoguelikeAchieveSpecialPanel_1.RoguelikeAchieveSpecialPanel, this.Jg0.SetViewModel(this
                .HLn), this.tf0 = new RoguelikeAchieveEntryPanel_1.RoguelikeAchieveEntryPanel, this.tf0
            .SetViewModel(this.HLn), await Promise.all([this.Qg0.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.Yg0.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.zg0.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.Jg0.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.tf0.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())]), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            })
    }
    OnStart() {
        this.sf0()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.nf0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.nf0)
    }
    OnBeforeShow() {
        this.sf0()
    }
    lf0() {
        var e = this.OpenParam;
        e && (this.HLn = e)
    }
    sf0() {
        this.Qg0?.RefreshByViewModel(), this.hf0()
    }
    hf0() {
        var e = this.HLn.IsArchiveMode,
            i = this.HLn.IsTempRecordSelected,
            t = this.HLn.SelectedSlotData,
            s = e && !i && !t?.ArchiveInfoData?.HasData,
            i = e && !i && !0 === t?.ArchiveInfoData?.HasData,
            t = this.HLn.IsTempRecordSaved,
            h = e && !t,
            o = h ? "Rogue_Record_CanSave" : "Rogue_Record_Saved";
        this.GetItem(2)
            ?.SetUIActive(s), this.GetItem(9)
            ?.SetUIActive(i), this.Zg0?.SetUiActive(e && t), this.Xg0?.SetUiActive(e), this.Xg0?.SetEnableClick(
                h), this.Xg0?.SetLocalTextNew(o), this.ef0?.SetUiActive(e), this.ef0?.SetEnableClick(h), this
            .ef0?.SetLocalTextNew(o)
    }
}
exports.RoguelikeAchieveView = RoguelikeAchieveView;
//# sourceMappingURL=RoguelikeAchieveView.js.map
