"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomLangSelectItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleLangCustomLangSelectItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnToggleStateChangedCallback = void 0;
        this.OnToggleSelectedCheck = void 0;
        this.CheckCurrentIsPlayingCallback = void 0;
        this.OnPlayAudioCallback = void 0;
        this.ItemData = void 0;
        this.NeedTick = !1;
        this.AudioEventHandle = void 0;
        this.LevelSequencePlayer = void 0;
        this.rl0 = () => !0;
        this.sui = e =>
        {
            this.OnToggleStateChangedCallback?.(this.ItemData)
        };
        this.ol0 = () =>
        {
            this.SetSelected(!0, !0);
            this.OnPlayAudioCallback?.(this.ItemData);
            this.RefreshButtonState()
        };
        this.nl0 = () =>
        {
            var e;
            ModelManager_1.ModelManager.RoleLangCustomModel.CheckPackageAudioDownloading(this.ItemData.LangIndex) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_DownloadingEntireVoice") : (e = {
                RoleId: this.ItemData.RoleId,
                LangIndex: this.ItemData.LangIndex
            }, ModelManager_1.ModelManager.RoleLangCustomModel.CheckSpaceEnough(e) ? (ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(e); this.NeedTick = !0) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_OutOfMemory"))
        };
        this.sl0 = () =>
        {
            this.NeedTick = !0;
            var e = {
                RoleId: this.ItemData.RoleId,
                LangIndex: this.ItemData.LangIndex
            };
            ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(e) ? ModelManager_1.ModelManager.RoleLangCustomModel.PauseDownloading(e) : ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UISprite], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UISprite], [12, UE.UISprite], [13, UE.UISprite], [14, UE.UISprite], [15, UE.UISprite], [16, UE.UISprite], [17, UE.UISprite]];
        this.BtnBindInfo = [[6;
this.ol0], [9;
this.nl0], [10;
this.sl0]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).CanExecuteChange.Bind(this.rl0);
        this.GetExtendToggle(0).OnStateChange.Add(this.sui);
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(i, e, t)
    {
        this.ItemData = i;
        this.LevelSequencePlayer?.IsPlayingSequence("Finished") && this.LevelSequencePlayer.StopSequenceByKey("Finished", !1, !0);
        var s = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(i.LangIndex);
        s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Text), ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(i.RoleId));
        if (s)
        {
            let e = "";
            0 === i.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameCn) : 1 === i.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameEn) : 2 === i.LangIndex ? e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameJp) : 3 === i.LangIndex && (e = PublicUtil_1.PublicUtil.GetConfigTextByKey(s.CVNameKo)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Role_VoiceDIY_CV", e)
        }
        this.RefreshStateTag();
        this.RefreshButtonState(), void 0 !== this.AudioEventHandle && (AudioSystem_1.AudioSystem.ExecuteAction(this.AudioEventHandle, 0); this.AudioEventHandle = void 0);
        this.OnToggleSelectedCheck && this.SetSelected(this.OnToggleSelectedCheck(i))
    }
    OnTick(e)
    {
        return !!this.NeedTick && (this.RefreshButtonState(); this.RefreshStateTag(); this.NeedTick || this.LevelSequencePlayer?.PlayOrReplaySequenceByName("Finished"), !this.NeedTick)
    }
    RefreshStateTag()
    {
        var t = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(this.ItemData.RoleId) === this.ItemData.LangIndex;
        s = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData);
        o = 0 === s;
        s = 1 === s;
        e = t || o || s;
        if (this.GetItem(3).SetUIActive(e), e)
        {
            let e = "";
            i = (e = t ? "Label_VoiceDIY_Use" : s ? "Label_VoiceDIY_Downloading" : "Label_VoiceDIY_Not_Downloaded"; this.GetText(5).ShowTextNew(e); this.GetSprite(14).SetUIActive(o), !1);
            s && (i = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(this.ItemData));
            this.GetSprite(15).SetUIActive(s && i);
            this.GetSprite(16).SetUIActive(s && !i);
            this.GetSprite(17).SetUIActive(t), t ? this.GetSprite(4)?.SetColor(RoleLangCustomLangSelectItem.Zx0) : o ? this.GetSprite(4)?.SetColor(RoleLangCustomLangSelectItem.eB0) : s && this.GetSprite(4)?.SetColor(RoleLangCustomLangSelectItem.tB0)
        }
    }
    RefreshButtonState()
    {
        var e = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(this.ItemData);
        i = 2 === e;
        t = 0 === e;
        e = 1 === e;
        this.GetButton(6).RootUIComp.SetUIActive(i);
        this.GetButton(9).RootUIComp.SetUIActive(t);
        this.GetButton(10).RootUIComp.SetUIActive(e), i ? (this.NeedTick = !1; i = this.CheckCurrentIsPlayingCallback?.(this.ItemData) ?? !1; this.GetSprite(7).SetUIActive(!i); this.GetSprite(8).SetUIActive(i)) : t || e && ([i, t] = ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadProgress(this.ItemData.RoleId; this.ItemData.LangIndex); e = 0 === t ? 1 : i / t; this.GetSprite(11).SetFillAmount(e); i = !ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(this.ItemData); this.GetSprite(12).SetUIActive(i); this.GetSprite(13).SetUIActive(!i))
    }
    SetSelected(e; i = !1)
    {
        this.GetExtendToggle(0).SetToggleState(e ? 1 : 0, i)
    }
    SetNeedTick(e)
    {
        this.NeedTick = e
    }
}(exports.RoleLangCustomLangSelectItem = RoleLangCustomLangSelectItem).eB0 = UE.Color.FromHex("#99a4ad");
RoleLangCustomLangSelectItem.tB0 = UE.Color.FromHex("#dae4e5");
RoleLangCustomLangSelectItem.Zx0 = UE.Color.FromHex("#79e4b5");
//# sourceMappingURL=RoleLangCustomLangSelectItem.js.map
