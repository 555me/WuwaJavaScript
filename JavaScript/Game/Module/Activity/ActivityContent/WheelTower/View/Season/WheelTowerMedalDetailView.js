"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerMedalDetailView = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
LogReportDefine_1 = require("../../../../../LogReport/LogReportDefine");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerMedalDetailItem_1 = require("./WheelTowerMedalDetailItem");
class WheelTowerMedalDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.QOv = void 0;
        this.XOv = void 0;
        this.AMo = () =>
        {
            this.CloseMe()
        };
        this.ISC = () =>
        {
            var e = {
                GroupId: this.OpenParam.GroupId
            };
            UiManager_1.UiManager.OpenView("WheelTowerMedalRuleView", e)
        };
        this.Mxl = () =>
        {
            var e = this.OpenParam;
            e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
            e && (0 === e.CycleId ? UiManager_1.UiManager.OpenView("WheelTowerSeasonRewardView") : UiManager_1.UiManager.OpenView("WheelTowerPrepareView"); this.YOv(e); this.CloseMe())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIButtonComponent], [14, UE.UIButtonComponent], [15, UE.UIItem]];
        this.BtnBindInfo = [[13;
this.ISC], [14;
this.Mxl]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.AMo);
        var e;
        i = this.OpenParam;
        t = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        t && (this.mGe(t); this.Wjt(t); this.cGu(t), await this.j_v(t); e = t.CycleId; this.QOv?.SetUiActive(0 === e); this.XOv?.SetUiActive(0 !== e); 0 === e ? this.QOv?.Refresh(t, i.Index) : this.XOv?.Refresh(t); this.zOv(t))
    }
    mGe(e)
    {
        var i;
        t = 0 !== e.CurrentMedalId ? e.CurrentMedalId : e.NextMedalId;
        t = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(t);
        t && (i = this.GetText(3); 0 === e.CycleId ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Name, "S" + e.SeasonId) : i?.ShowTextNew(t.Name); this.GetText(4)?.ShowTextNew(t.Desc))
    }
    Wjt(i)
    {
        var e = 0 === i.CycleId;
        t = this.$_v(i);
        r = i.CompleteTime;
        r = (r && this.GetText(8)?.SetText(TimeUtil_1.TimeUtil.DateFormat4String(r)); this.GetItem(7)?.SetUIActive(0 !== r), e);
        e = !e;
        if (this.GetItem(5)?.SetUIActive(r); this.GetItem(11)?.SetUIActive(e); this.GetItem(9)?.SetUIActive(!1), r)
        {
            var r = i.Progress;
            a = i.CurrentTarget;
            let e = "";
            e = t ? a <= r ? r.toString() : `<color=#fff2bc>${r}</color>/` + a : `<color=#fff2bc>${r}</color>`;
            this.GetText(6)?.SetText(e)
        }
        else if (e)
        {
            a = i.Progress;
            let e = "";
            e = t ? i.IsMaxLevel ? a.toString() : `<color=#fff2bc>${a}</color>/` + i.CurrentTarget : `<color=#fff2bc>${a}</color>`;
            this.GetText(12)?.SetText(e)
        }
    }
    cGu(e)
    {
        var i = this.$_v(e);
        this.GetButton(13)?.RootUIComp.SetUIActive(i);
        this.GetButton(14)?.RootUIComp.SetUIActive(this.R$y(e) && !e.IsMaxLevel)
    }
    async j_v(e)
    {
        this.QOv = new WheelTowerMedalDetailItem_1.WheelTowerSeasonMedalDetailItem, await this.QOv.CreateByActorAsync(this.GetItem(2).GetOwner());
        this.XOv = new WheelTowerMedalDetailItem_1.WheelTowerStageMedalDetailItem, await this.XOv.CreateByActorAsync(this.GetItem(1).GetOwner())
    }
    $_v(e)
    {
        var i = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId();
        return e.SeasonId === i
    }
    w$y(e)
    {
        return e.CycleId === ModelManager_1.ModelManager.WheelTowerModel.ActivityData.CycleId
    }
    R$y(e)
    {
        return 0 === e.CycleId ? this.$_v(e) : this.$_v(e) && this.w$y(e)
    }
    zOv(e)
    {
        var i = new LogReportDefine_1.NewTowerClickMedalEvent;
        i.i_activity_id = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.Id;
        i.i_season_id = e.SeasonId;
        i.i_item_id = 0 !== e.CurrentMedalId ? e.CurrentMedalId : e.NextMedalId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
    YOv(e)
    {
        var i = new LogReportDefine_1.NewTowerClickMedalSkipEvent;
        i.i_activity_id = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.Id;
        i.i_season_id = e.SeasonId;
        i.i_item_id = 0 !== e.CurrentMedalId ? e.CurrentMedalId : e.NextMedalId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
    }
}
exports.WheelTowerMedalDetailView = WheelTowerMedalDetailView;
//# sourceMappingURL=WheelTowerMedalDetailView.js.map
