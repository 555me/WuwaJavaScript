"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid");
SimpleGenericLayout_1 = require("../../../../../Util/Layout/SimpleGenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityFunctionalTypeA_1 = require("../../../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlAdventureLevelBgItem_1 = require("./DangoBrawlAdventureLevelBgItem");
DangoBrawlLevelBgItem_1 = require("./DangoBrawlLevelBgItem");
DangoBrawlLevelItem_1 = require("./DangoBrawlLevelItem");
DangoBrawlLevelRoleItem_1 = require("./DangoBrawlLevelRoleItem");
class DangoBrawlLevelView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.lqe = void 0;
        this.JhC = void 0;
        this.S3v = void 0;
        this.M3v = void 0;
        this.E3v = void 0;
        this.I3v = void 0;
        this.SNC = void 0;
        this.uVd = void 0;
        this.lmM = void 0;
        this.m_i = void 0;
        this.oMg = 0;
        this.T3v = !1;
        this._mM = !1;
        this.DcM = e =>
        {
            this.umM("Start", DangoBrawlLevelView.cmM)
        };
        this.dmM = e =>
        {
            this.mmM("Close")
        };
        this.j1a = () =>
        {
            var e = new DangoBrawlLevelItem_1.DangoBrawlLevelItem;
            return e.OnClickToggleBack = this.xQa, e
        };
        this.R3v = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = this.nmp, e
        };
        this.xQa = e =>
        {
            var i = e.LevelData;
            void 0 !== i && (this.JhC?.SelectGridProxy(e.GridIndex); this.gmM(i); this.w3v(i); this.umM("Switch", DangoBrawlLevelView.fmM); this.CmM(e); this.UiViewSequence?.PlaySequence("Switch", !0))
        };
        this.nmp = e => this.m_i?.IsPassed ?? !1;
        this.dpt = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.GeneralHelpId)
        };
        this.Ryp = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.ArchiveHelpId)
        };
        this.tWt = () =>
        {
            var e, i;
            void 0 !== this.m_i && (0 < this.m_i.DefaultRoleId ? (e = this.oQv.GetIsEnterSave(); i = this.m_i.Id, ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEnterInstanceDungeon(i, e)) : UiManager_1.UiManager.OpenView("DangoBrawlRoleView", Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleViewOpenData,
            {
                LevelId: this.m_i.Id
            })))
        };
        this.AMo = () =>
        {
            this._mM ? UiManager_1.UiManager.OpenView("DangoBrawlMainView", void 0, (e, i) =>
            {
                this.CloseMe()
            }) : this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get oQv()
    {
        return this.CNe.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIScrollViewWithScrollbarComponent], [12, UE.UIItem], [13, UE.UIButtonComponent], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIHorizontalLayout], [17, UE.UIItem]];
        this.BtnBindInfo = [[13;
this.tWt]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e = (void 0 !== e && (this.oMg = e.LevelId ?? 0; this.T3v = e.IsNormalMode ?? !1; this._mM = e.IfReturnToMainView, void 0 !== e.LevelId) && void 0 === e.IsNormalMode && void 0 !== (e = this.oQv.GetLevelData(e.LevelId)) && (this.T3v = e.IsNormalMode); this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)); this.lqe.SetCloseCallBack(this.AMo); this.lqe.SetTitleLocalText(this.T3v ? DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeNormalTitle : DangoBrawlDefine_1.EDangoBrawlTextKey.LevelModeAdventureTitle); this.JhC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.j1a); this.M3v = new DangoBrawlLevelBgItem_1.DangoBrawlLevelBgItem; this.E3v = new DangoBrawlLevelBgItem_1.DangoBrawlLevelBgItem; this.I3v = new DangoBrawlAdventureLevelBgItem_1.DangoBrawlAdventureLevelBgItem; this.SNC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11); this.R3v); this.uVd = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock; this.S3v = new DangoBrawlLevelRoleItem_1.DangoBrawlLevelRoleItem; this.lmM = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetHorizontalLayout(16)); this.oQv.GetLevelDataList(this.T3v));
        i = (this.pmM(e), await Promise.all([this.lqe.CreateCaptionStateItem(this.Ryp);
this.uVd.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
this.S3v.CreateThenShowByActorAsync(this.GetItem(15).GetOwner());
this.M3v.CreateThenShowByResourceIdAsync("UiItem_DangoBrawlLevelBgA"; this.GetItem(1));
this.E3v.CreateThenShowByResourceIdAsync("UiItem_DangoBrawlLevelBgB"; this.GetItem(1));
this.I3v.CreateThenShowByResourceIdAsync("UiItem_DangoBrawlLevelBgC"; this.GetItem(1));
this.JhC.RefreshByDataAsync(e)]); this.lqe.SetHelpCallBack(this.dpt), e.find(e => e.Id === this.oMg));
        i = 0 < this.oMg && void 0 !== i && !i.IsPassed ? i : this.vmM(e);
        void 0 !== i && (e = e.indexOf(i); this.JhC.SelectGridProxy(e); this.gmM(i); this.w3v(i), void 0 !== (i = this.JhC.GetScrollItemByIndex(e))) && this.CmM(i)
    }
    vmM(e)
    {
        var i;
        if (0 !== e.length) return void 0 !== (i = e.find(e => !e.IsLocked && !e.IsPassed)) ? i : [...e].reverse().find(e => !e.IsLocked) ?? e[e.length - 1]
    }
    OnStart()
    {
        this.UiViewSequence?.AddSequenceStartEvent("Start"; this.DcM);
        this.UiViewSequence?.AddSequenceStartEvent("Close"; this.dmM)
    }
    OnBeforeShow()
    {
        this.Bs0(), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.TryPlayRoleUnlockQueue()
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(10))
    }
    mmM(e)
    {
        switch (this.m_i?.BgStyle)
        {
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Easy:
                this.M3v?.PlaySequence(e);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Normal:
                this.E3v?.PlaySequence(e);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure:
                this.I3v?.PlaySequence(e)
        }
    }
    umM(e, i)
    {
        switch (this.m_i?.BgStyle)
        {
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Easy:
                this.M3v?.PlaySequenceThenSpine(e, i);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Normal:
                this.E3v?.PlaySequenceThenSpine(e, i);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure:
                this.I3v?.PlaySequenceThenSpine(e, i)
        }
    }
    w3v(e)
    {
        var i = e.BgStyle;
        switch (this.M3v?.SetUiActive(i === DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Easy); this.E3v?.SetUiActive(i === DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Normal); this.I3v?.SetUiActive(i === DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure), i)
        {
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Easy:
                this.M3v?.Refresh(e);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Normal:
                this.E3v?.Refresh(e);
                break;
            case DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure:
                this.I3v?.Refresh(e)
        }
        this.S3v?.SetUiActive(0 < e.FirstUnlockRoleId), 0 < e.FirstUnlockRoleId && this.S3v?.Refresh(Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleData,
        {
            RoleId: e.FirstUnlockRoleId,
            IsUnlocked: this.oQv.IsRoleUnlocked(e.FirstUnlockRoleId)
        }))
    }
    gmM(e)
    {
        this.m_i = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.PassConditionDesc);
        this.GetText(8)?.SetText(e.MaxRetryCount.toString());
        this.lmM?.RebuildLayout(e.MaxRetryCount);
        var i = e.BgStyle === DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure;
        i = (this.GetItem(9)?.SetUIActive(i), i && (ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(10)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e.EnvironmentDesc)), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.FirstClearDropId));
        this.SNC?.RefreshByData(i);
        this.GetButton(13)?.RootUIComp?.SetUIActive(!e.IsLocked);
        this.uVd?.SetUiActive(e.IsLocked);
        this.uVd?.SetTextByTextId(e.UnlockConditionDesc)
    }
    Bs0()
    {
        var e = this.oQv.HasSaveData();
        this.lqe?.SetCaptionStateActive(!0);
        this.lqe?.SetCaptionStateTip(e ? "Kurotato_Has_Archive" : "Kurotato_Can_Archive");
        this.lqe?.SetCaptionChangeColor(e)
    }
    pmM(i)
    {
        for (let e = 0; e < i.length; e++)
        {
            var t = i[e];
            t.IsNew = this.CNe.HasNewLevelRedDot(t.Id);
            t.IsLast = e === i.length - 1
        }
    }
    CmM(e)
    {
        var i = e.LevelData;
        void 0 !== i && i.IsNew && (this.CNe.MarkNewLevelRead(i.Id); i.IsNew = !1; e.SetRedDotVisible(!1))
    }
}(exports.DangoBrawlLevelView = DangoBrawlLevelView).fmM = .28;
DangoBrawlLevelView.cmM = .52;
//# sourceMappingURL=DangoBrawlLevelView.js.map
