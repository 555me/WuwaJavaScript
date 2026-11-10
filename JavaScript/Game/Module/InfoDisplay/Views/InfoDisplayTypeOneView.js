"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InfoDisplayTypeOneView = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InfoDisplayController_1 = require("../InfoDisplayController");
InfoDisplayAudioPlayer_1 = require("./InfoDisplayAudioPlayer");
class InfoDisplayTypeOneView extends UiTickViewBase_1.UiTickViewBase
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
        };
        this._ai = () =>
        {
            var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId();
            e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayPictures(e);
            0 < e.length && (ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentOpenInformationTexture(e[0]), InfoDisplayController_1.InfoDisplayController.OpenInfoDisplayImgView())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITextureTransitionComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UITexture], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UITexture], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UIText]];
        this.BtnBindInfo = [[0;
this._ai], [3;
this.Jvt], [11;
this.r5y], [12;
this.n5y]]
    }
    OnStart()
    {
        this.sai = new InfoDisplayAudioPlayer_1.InfoDisplayAudioPlayer;
        var e = this.GetItem(8);
        e = (this.sai.Initialize(e.GetOwner()); this.sai.SetShowTextComponent(this.GetText(6)), ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId());
        this.Hxt(e);
        this.sai.Refresh(ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayAudio(e));
        this.s5y()
    }
    Hxt(e)
    {
        this.uai(e);
        this.l7e(e);
        this.mai(e)
    }
    uai(e)
    {
        e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayPictures(e);
        if (0 !== e.length)
        {
            e = e[0];
            if ("" !== e)
            {
                const r = this.GetUiTextureTransitionComponent(1);
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture, (e, i) =>
                {
                    e.IsValid() && r.IsValid() && (r.SetAllStateTexture(e); this.GetTexture(10).SetTexture(e); this.GetTexture(10).SetSizeFromTexture())
                }, 100; this.MemoryTag)
            }
        }
    }
    l7e(e)
    {
        var i = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayTitle(e);
        i = (this.GetText(2).SetText(i), ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayDesc(e));
        this.GetText(4).SetText(i)
    }
    mai(e)
    {
        "" !== ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayAudio(e) ? (this.GetItem(8).SetUIActive(!0); this.GetItem(9).SetUIActive(!0)) : (this.GetItem(8).SetUIActive(!1); this.GetItem(9).SetUIActive(!1))
    }
    OnTick(e)
    {
        this.sai?.OnTick(e)
    }
    OnBeforeDestroy()
    {
        this.sai.Destroy();
        var e = ModelManager_1.ModelManager.InfoDisplayModel.CurrentInformationId();
        InfoDisplayController_1.InfoDisplayController.RequestReadDisplayInfo(e)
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
    async OnBeforeHideAsync()
    {
        this.OpenParam?.FadeBeforeHide && await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3)
    }
}
exports.InfoDisplayTypeOneView = InfoDisplayTypeOneView;
//# sourceMappingURL=InfoDisplayTypeOneView.js.map
