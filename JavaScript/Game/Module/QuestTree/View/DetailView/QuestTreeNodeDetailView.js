"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestTreeNodeDetailView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
QuestTreeDetailImageItem_1 = require("./QuestTreeDetailImageItem");
QuestTreeNodeDetailTipsItem_1 = require("./QuestTreeNodeDetailTipsItem");
QuestTreeNodeTargetItem_1 = require("./QuestTreeNodeTargetItem");
class QuestTreeNodeDetailView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.z$1 = void 0;
        this.WDd = void 0;
        this.QDd = void 0;
        this.K8u = void 0;
        this.KDd = void 0;
        this.XDd = void 0;
        this._U1 = void 0;
        this.rTm = !1;
        this.YDd = () =>
        {

            ControllerHolder_1.ControllerHolder.QuestTreeController.ReportJump(this.Pe, 3), ControllerHolder_1.ControllerHolder.QuestTreeController.CancelTrackNode(this.Pe)
        };
        this.zDd = () =>
        {

            var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Pe.QuestId);
            e = e ? ModelManager_1.ModelManager.QuestNewModel.GetQuestSpecialState(e) : 0;
            2 === this.Pe.State && 2 !== e ? (this.Pe.GetOnAcceptGoto()?.() && this.CloseMe(), ControllerHolder_1.ControllerHolder.QuestTreeController.ReportJump(this.Pe, 1)) : (ControllerHolder_1.ControllerHolder.QuestTreeController.ReportJump(this.Pe, 2), ControllerHolder_1.ControllerHolder.QuestTreeController.TrackOrGotoNode(this.Pe))
        };
        this.AOe = e =>
        {

            e === this.Pe && this.oTm()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIVerticalLayout], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIScrollViewWithScrollbarComponent], [23, UE.UIText], [24, UE.UIScrollViewWithScrollbarComponent]]
    }
    async OnBeforeStartAsync()
    {

        this.Pe = this.OpenParam;
        var e = [];
        this.z$1 = new QuestTreeDetailImageItem_1.QuestTreeDetailImageItem(this.Pe), e.push(this.z$1.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        this.WDd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), () => new QuestTreeNodeTargetItem_1.QuestTreeNodeTargetItem);
        this.QDd = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(22), () =>
        {

            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = e => 4 === this.Pe.State, e
        });
        this.K8u = new ButtonItem_1.ButtonItem;
        this.KDd = new ButtonItem_1.ButtonItem;
        this.XDd = new ButtonItem_1.ButtonItem;
        this.K8u.SetFunction(this.YDd);
        this.KDd.SetFunction(this.zDd);
        this.XDd.SetFunction(this.zDd);
        this._U1 = new QuestTreeNodeDetailTipsItem_1.QuestTreeNodeDetailTipsItem(this.Pe), e.push(this.K8u.CreateThenShowByActorAsync(this.GetItem(16).GetOwner()); this.KDd.CreateThenShowByActorAsync(this.GetItem(18).GetOwner()); this.XDd.CreateThenShowByActorAsync(this.GetItem(17).GetOwner()); this._U1.CreateThenShowByActorAsync(this.GetItem(21).GetOwner()));
        this.Xom(), await Promise.all(e), await this.JDd()
    }
    OnStart()
    {

        this.GetRootItem().SetStretchTop(0);
        this.GetRootItem().SetStretchBottom(0);
        this.GetRootItem().SetStretchLeft(0);
        this.GetRootItem().SetStretchRight(0)
    }
    OnBeforeShow()
    {

        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(this.Pe)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.QuestTreeNodeDataUpdate; this.AOe)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestTreeNodeDataUpdate; this.AOe)
    }
    OnBeforeDestroy()
    {

        ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.SelectData(void 0)
    }
    ChangeData(e)
    {

        this.Pe = e;
        this.JDd()
    }
    GetOverrideRootItem()
    {

        return this.GetRootItem()
    }
    async JDd()
    {

        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Pe.QuestId);
        t = [];
        i = (t.push(this.SetSpriteAsync(this.Pe.TypeIconPath; this.GetSprite(0), !1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1); this.Pe.Config.Name), ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(this.Pe.ChapterId));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Config.RegionName);
        this.z$1.SetUiActive(2 <= this.Pe.State && 1 === this.Pe.Config.NodeType), await this.z$1.RefreshInfoAsync(this.Pe);
        this.GetItem(7).SetUIActive(this.Pe.State <= 2);
        this.WDd.RefreshByData(this.Pe.GetTargetDataList());
        2 === this.Pe.State ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "QuestTree_AcceptCondition") : 1 === this.Pe.State && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "QuestTree_UnlockCondition");
        this.GetScrollViewWithScrollbar(24).SetScrollProgress(0);
        this.GetText(11).SetUIActive(3 <= this.Pe.State), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11); this.Pe.Desc);
        this.QDd.RefreshByData(this.Pe.RewardList);
        i = e?.IsSuspend() && 2 === e.GetSuspendType();
        this.GetItem(19).SetUIActive(4 === this.Pe.State);
        this.GetItem(20).SetUIActive(1 === this.Pe.State && !i && !this.nTm());
        this.beu();
        this.GetItem(15).SetUIActive(this.Pe.IsTracking && !i);
        this.KDd.SetActive(this.nTm());
        this.GetItem(5).SetUIActive(!1);
        this._U1.SetActive(e?.IsSuspend() ?? !1);
        this._U1.UpdateData(this.Pe), await Promise.all(t);
        this.K8u.SetLocalTextNew("QuestTree_Status_Ongoing_CancelTrack");
        this.sTm();
        this.XDd.SetLocalTextNew("QuestTree_Status_Ongoing_Track");
        1 === this.Pe.State ? this._U1.SetLocalText("QuestTree_Status_Locked") : 4 === this.Pe.State && this._U1.SetLocalText("QuestTree_Status_Complete"), i ? this._U1.SetLocalText("QuestTree_OnlineRestriction") : this._U1.SetLocalText("QuestTree_Status_Occupied");
        this._U1.SetBtnActive(!i)
    }
    Yom()
    {

        var e = this.GetRootItem();
        if (e) return e.GetOwner().GetComponentByClass(UE.TsUiBlur_C.StaticClass())
    }
    Xom()
    {

        var e;
        t = this.Yom();
        t && (e = ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.View?.GetOverrideBlurItem()) && e.IsValid() && (t.OverrideItem = e.GetOwner())
    }
    nTm()
    {

        var e;
        return !this.Pe.IsTracking && (2 === this.Pe.State || !(!(e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Pe.QuestId)) || e.IsSuspend() && 2 === e.GetSuspendType()) && (2 === (e = ModelManager_1.ModelManager.QuestNewModel.GetQuestSpecialState(e)) || 3 === e || 9 === e ? this.rTm = !0 : 3 === this.Pe.State))
    }
    sTm()
    {

        if (2 === this.Pe.State) this.KDd.SetLocalTextNew("QuestTree_Status_Acceptable_Go");
        else
        {

            var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Pe.QuestId);
            if (e) switch (ModelManager_1.ModelManager.QuestNewModel.GetQuestSpecialState(e))
            {

                case 2:
                    this.KDd.SetLocalTextNew("GoToDownload");
                    break;
                case 3:
                    this.KDd.SetLocalTextNew("GoOnTask");
                    break;
                case 9:
                    this.KDd.SetLocalTextNew("Task_Focus_Tips02");
                    break;
                default:
                    this.KDd.SetLocalTextNew("QuestTree_Status_Ongoing_Go")
            }
        }
    }
    beu()
    {

        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Pe.QuestId);
        e && (8 === ModelManager_1.ModelManager.QuestNewModel.GetQuestSpecialState(e) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(23), "QuestTree_FocusModeTips") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(23), "QuestTree_Status_Locked"))
    }
    async oTm()
    {

        this.rTm ? (this.rTm = !1, await this.PlaySequenceAsync("Close"), await this.JDd(), await this.PlaySequenceAsync("Start")) : await this.JDd()
    }
}
exports.QuestTreeNodeDetailView = QuestTreeNodeDetailView;
//# sourceMappingURL=QuestTreeNodeDetailView.js.map
