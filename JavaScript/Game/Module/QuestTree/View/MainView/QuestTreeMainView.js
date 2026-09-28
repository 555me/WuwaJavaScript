"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeMainView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
QuestTreeDefine_1 = require("../../QuestTreeDefine");
QuestTreeChapterGroupItem_1 = require("./QuestTreeChapterGroupItem");
BG_MOVEMENT_RATE = .2;
class QuestTreeMainView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.JMd = void 0;
        this.Qyi = void 0;
        this.ZMd = 0;
        this.FEm = !1;
        this.Ga_ = e =>
        {
            var r = this.GetHorizontalLayout(4)?.GetRootComponent()?.GetAnchorOffsetX() ?? 0;
            i = r - this.ZMd;
            r = (this.ZMd = r; this.GetScrollViewWithScrollbar(0)?.ContentUIItem);
            t = r?.GetAnchorOffsetX() ?? 0;
            r?.SetAnchorOffsetX(t + i * BG_MOVEMENT_RATE)
        };
        this.i3d = () =>
        {
            var e = ModelManager_1.ModelManager.QuestTreeModel.GetAllAcceptableNodeList();
            0 !== e.length && ControllerHolder_1.ControllerHolder.QuestTreeController.OpenAvailableListView(e)
        };
        this.r3d = () =>
        {
            var e = ModelManager_1.ModelManager.QuestTreeModel.GetCurTrackingChapterData();
            e && ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.LocateNode(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent]];
        this.BtnBindInfo = [[6;
this.i3d], [7;
this.r3d]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetScrollViewWithScrollbar(3);
        e = (this.JMd = new GenericScrollViewNew_1.GenericScrollViewNew(e, () => new QuestTreeChapterGroupItem_1.QuestTreeChapterGroupItem; this.GetItem(5).GetOwner(), !0), await this.JMd.RefreshByDataAsync(ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.GetViewDataList()), []);
        r = (this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())); this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        }); this.Qyi.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(QuestTreeDefine_1.QUEST_TREE_HELP_ID)
        }), ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender());
        r = 0 === r ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNv") : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TaskTreeMainBgRoleNan");
        e.push(this.SetTextureAsync(r; this.GetTexture(1))), await Promise.all(e)
    }
    OnStart()
    {
        var e = this.GetScrollViewWithScrollbar(3);
        e = (e.OnScrollValueChange.Bind(this.Ga_); this.GetScrollViewWithScrollbar(0).SetCanScroll(!1), ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.InitLocatingHelper(e); this.GetButton(6).GetRootComponent().SetUIActive(!1); this.VMm(), new LogReportDefine_1.QuestTreeEnterLogEvent);
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
    }
    OnBeforeShow()
    {
        this.FEm = !0;
        this.JMd.RefreshByData(ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.GetViewDataList());
        this.VMm()
    }
    OnAfterShow()
    {
        this.NEm(!0);
        this.FEm = !1
    }
    OnBeforeDestroy()
    {
        this.GetScrollViewWithScrollbar(3).OnScrollValueChange.Unbind(), ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.SetShouldLocateToDefaultNode(!0), ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.OnViewClose()
    }
    OnTick(e)
    {
        this.FEm && this.NEm(!1)
    }
    VMm()
    {
        this.GetButton(7).GetRootComponent().SetUIActive(void 0 !== ModelManager_1.ModelManager.QuestTreeModel.GetCurTrackingChapterData())
    }
    NEm(e = !0)
    {
        var r = ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.GetDefaultLocatingNode();
        r && ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.ShouldLocateToDefaultNode && ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.LocateNode(r, e)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (!(e.length < 2 || "Chapter" !== e[0]) && this.JMd)
        {
            var r = Number(e[1]);
            e = ModelManager_1.ModelManager.QuestTreeModel.GetChapterDataById(r);
            if (e)
            {
                ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.SetShouldLocateToDefaultNode(!1), ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.LocateNode(e, !1);
                for (const t of this.JMd.GetScrollItemList())
                {
                    var i = t.GetChapterToggleUiItem(r);
                    if (i) return [i, i]
                }
            }
        }
    }
}
exports.QuestTreeMainView = QuestTreeMainView;
//# sourceMappingURL=QuestTreeMainView.js.map
