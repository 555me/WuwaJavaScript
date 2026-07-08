"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent");
ConfirmBoxController_1 = require("../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
SheriffMainProxy_1 = require("../SheriffMainProxy");
SheriffMainDialogPanel_1 = require("./Item/SheriffMainDialogPanel");
class SheriffMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.DialogPanel = void 0;
        this.yvt = [];
        this.CaptionItem = void 0;
        this.Proxy = void 0;
        this.TabViewComponent = void 0;
        this.LevelSequencePlayer = void 0;
        this.zT0 = () =>
        {
            this.CaptionItem.SetUiActive(!1);
            this.TabViewComponent?.ToggleCallBack(this.yvt[1], "SheriffMainAnalysisCluePanel", void 0; this.Proxy)
        };
        this.JT0 = i =>
        {
            this.CaptionItem.SetUiActive(!0);
            this.RefreshHintButton(!0), i && this.RefreshDialogBeforeSelectClue();
            this.TabViewComponent?.ToggleCallBack(this.yvt[0], "SheriffMainSelectCluePanel", void 0; this.Proxy)
        };
        this.ZT0 = () =>
        {
            this.CaptionItem.SetUiActive(!0);
            this.TabViewComponent?.ToggleCallBack(this.yvt[0], "SheriffMainSelectCluePanel", void 0; this.Proxy)
        };
        this.eR0 = () =>
        {
            this.CaptionItem.SetUiActive(!1);
            this.TabViewComponent?.ToggleCallBack(this.yvt[2], "SheriffMainClueDetailPanel", void 0; this.Proxy)
        };
        this.tR0 = () =>
        {
            this.CaptionItem.SetUiActive(!1);
            this.TabViewComponent?.ToggleCallBack(this.yvt[3], "SheriffMainConclusionPanel", void 0; this.Proxy)
        };
        this.iR0 = () =>
        {
            this.CloseMe()
        };
        this.VEv = () =>
        {
            this.RefreshDialogBeforeSelectClue()
        };
        this.rR0 = () =>
        {
            this.Proxy.SetNeedHintToggle(!0);
            this.Proxy.RefreshHintToggleState()
        };
        this.J2i = () =>
        {
            var i;
            0 === this.Proxy.GetCurQuestionIndex() ? this.CloseMe() : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(525)).FunctionMap.set(2, () =>
            {
                this.CloseMe()
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(i))
        };
        this.HEv = i =>
        {
            this.RefreshHintButton(i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.rR0]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass());
        this.DialogPanel = new SheriffMainDialogPanel_1.SheriffMainDialogPanel(i), await this.DialogPanel.CreateByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        var i = this.OpenParam;
        this.Proxy = new SheriffMainProxy_1.SheriffMainProxy(i);
        this.Proxy.InitData();
        this.Proxy.InitGameDataOnBegin();
        this.Proxy.OnClueRecordsCallback = this.zT0;
        this.Proxy.OnAnalysisClueEndCallback = this.JT0;
        this.Proxy.OnBackFromDetailClueCallback = this.ZT0;
        this.Proxy.OnCheckClueDetailCallback = this.eR0;
        this.Proxy.OnConclusionInfoCallback = this.tR0;
        this.Proxy.OnGameplayAllEndCallback = this.iR0;
        this.Proxy.OnClickedReplayDialog = this.VEv;
        this.Proxy.OnRefreshHintButton = this.HEv;
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.CaptionItem.SetCloseCallBack(this.J2i);
        this.CaptionItem.SetHelpBtnActive(!1);
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("SheriffMainView");
        this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(1));
        this.GetButton(2).RootUIComp.SetUIActive(!1)
    }
    OnBeforeShow()
    {
        this.RefreshDialogBeforeSelectClue();
        this.TabViewComponent?.ToggleCallBack(this.yvt[0], "SheriffMainSelectCluePanel", void 0; this.Proxy)
    }
    OnBeforeDestroy()
    {
        this.TabViewComponent?.DestroyTabViewComponent();
        this.TabViewComponent = void 0
    }
    RefreshDialogBeforeSelectClue()
    {
        var i = this.Proxy.GetBeforeDialogStateId();
        this.DialogPanel.SetUiActive(0 < i.length);
        this.DialogPanel.Refresh(i)
    }
    RefreshHintButton(i)
    {
        var e = this.Proxy.CheckNeedHintButton();
        i = i && e;
        this.GetButton(2).RootUIComp.SetUIActive(i), i && this.LevelSequencePlayer.PlayOrReplaySequenceByName("ClueNotice")
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        return this.TabViewComponent?.GetCurrentTabView()?.GetGuideUiItemAndUiItemForShowEx(i)
    }
}
exports.SheriffMainView = SheriffMainView;
//# sourceMappingURL=SheriffMainView.js.map
