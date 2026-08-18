"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainDialogPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class SheriffMainDialogPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.UiBlur = e;
        this.TalkList = [];
        this.CurTalkIndex = 0;
        this.LevelSequencePlayer = void 0;
        this.tR0 = () =>
        {
            this.CurTalkIndex++;
            this._R0()
        };
        this.HX0 = e =>
        {
            "Close" === e && (this.SetUiActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "SheriffMainViewDialogClose"))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UISprite]];
        this.BtnBindInfo = [[1;
this.tR0]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.LevelSequencePlayer.BindSequenceCloseEvent(this.HX0);
        this.GetItem(2)?.SetUIActive(!1);
        this.GetButton(6)?.RootUIComp.SetUIActive(!1);
        this.GetButton(7)?.RootUIComp.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        2 !== e && (e = 1 === e ? "T_SkyEyeRoleMale" : "T_SkyEyeRoleFemale"; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.SetTextureByPath(e; this.GetTexture(0)))
    }
    Refresh(e)
    {
        if (0 !== e.length)
        {
            this.LevelSequencePlayer.PlayLevelSequenceByName("Start");
            this.UiBlur.SetEnableUiBlur(!0);
            this.GetButton(1)?.SetSelfInteractive(!0);
            this.TalkList.length = 0;
            this.CurTalkIndex = 0;
            for (const i of ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e[0], Number(e[1]), Number(e[2])))
                if ("ShowTalk" === i.Name)
                    for (const t of i.Params.TalkItems) this.TalkList.push(t.TidTalk ?? "");
            this._R0()
        }
    }
    _R0()
    {
        var e;
        this.CurTalkIndex >= this.TalkList.length ? (this.LevelSequencePlayer.IsPlayingSequence("Start") && this.LevelSequencePlayer.StopSequenceByKey("Start"); this.LevelSequencePlayer.PlayLevelSequenceByName("Close"); this.GetButton(1)?.SetSelfInteractive(!1); this.UiBlur.SetEnableUiBlur(!1)) : (e = this.TalkList[this.CurTalkIndex]; this.GetText(4)?.ShowTextNew(e))
    }
}
exports.SheriffMainDialogPanel = SheriffMainDialogPanel;
//# sourceMappingURL=SheriffMainDialogPanel.js.map
