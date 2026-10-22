"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InfoDisplayTypeThreeView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InfoDisplayController_1 = require("../InfoDisplayController");
InfoDisplayAudioPlayer_1 = require("./InfoDisplayAudioPlayer");
class InfoDisplayTypeThreeView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.sai = void 0;
        this.Jvt = () =>
        {
            this.CloseMe()
        };
        this.r5y = () =>
        {
            this.o5y(-1)
        };
        this.n5y = () =>
        {
            this.o5y(1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UITexture], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UIText]];
        this.BtnBindInfo = [[4;
this.Jvt], [11;
this.r5y], [12;
this.n5y]]
    }
    OnStart()
    {
        this.sai = new InfoDisplayAudioPlayer_1.InfoDisplayAudioPlayer;
        var e = this.GetItem(5);
        e = (this.sai.Initialize(e.GetOwner()); this.sai.SetShowTextComponent(this.GetText(3)), ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId());
        this.Hxt(e);
        this.sai.Refresh(ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayAudio(e));
        this.s5y()
    }
    OnBeforeShow()
    {
        var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId();
        e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayEntryAudio(e);
        "" !== e && AudioSystem_1.AudioSystem.PostEvent(e)
    }
    OnBeforeHide()
    {
        var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId();
        e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayExitAudio(e);
        "" !== e && AudioSystem_1.AudioSystem.PostEvent(e)
    }
    Hxt(e)
    {
        this.l7e(e);
        this.cai(e);
        this.mai(e)
    }
    mai(e)
    {
        "" !== ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayAudio(e) ? (this.GetItem(5).SetUIActive(!0); this.GetItem(7).SetUIActive(!0)) : (this.GetItem(5).SetUIActive(!1); this.GetItem(7).SetUIActive(!1))
    }
    l7e(e)
    {
        var i = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayTitle(e);
        i = (this.GetText(0).SetText(i), ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayDesc(e));
        this.GetText(2).SetText(i)
    }
    cai(e)
    {
        e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayBgStamp(e);
        if ("" !== e)
        {
            this.GetItem(9).SetUIActive(!0);
            const i = this.GetTexture(8);
            this.SetTextureByPath(e, i, void 0, () =>
            {
                i.SetSizeFromTexture();
                i.SetUIActive(!0)
            })
        }
        else this.GetItem(9).SetUIActive(!1)
    }
    o5y(e)
    {
        var i = ModelManager_1.ModelManager.InfoDisplayModel;
        e = i.GetGroupPageIndex() + e;
        r = i.CurrentInformationId();
        i.SetGroupPageIndex(e) && (InfoDisplayController_1.InfoDisplayController.RequestReadDisplayInfo(r); e = i.CurrentInformationId(); this.Hxt(e); this.sai?.Refresh(ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayAudio(e)); this.s5y())
    }
    s5y()
    {
        var e = ModelManager_1.ModelManager.InfoDisplayModel;
        i = e.IsInGroupMode();
        r = e.GetGroupPageIndex();
        e = e.GetGroupPageCount();
        s = (this.GetButton(11)?.RootUIComp.SetUIActive(i && 0 < r); this.GetButton(12)?.RootUIComp.SetUIActive(i && r < e - 1); this.GetText(13));
        s?.SetUIActive(i), i && s?.SetText(r + 1 + "/" + e)
    }
    OnBeforeDestroy()
    {
        this.sai.Destroy();
        var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId();
        InfoDisplayController_1.InfoDisplayController.RequestReadDisplayInfo(e)
    }
    OnTick(e)
    {
        this.sai?.OnTick(e)
    }
    async OnBeforeHideAsync()
    {
        this.OpenParam?.FadeBeforeHide && await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3)
    }
}
exports.InfoDisplayTypeThreeView = InfoDisplayTypeThreeView;
//# sourceMappingURL=InfoDisplayTypeThreeView.js.map
