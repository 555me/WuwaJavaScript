"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineTipsPanel = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../Util/LguiUtil");
QuestMultiLineConfig_1 = require("../../QuestMultiLineConfig");
QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLineTipsPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Si_ = void 0;
        this.$Yt = void 0;
        this.Sov = void 0;
        this.$pt = void 0;
        this.Twp = () =>
        {
            this.Sov?.() || (this.PlayCloseAndHideAsync(), AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_com_close"))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UITexture], [8, UE.UISprite], [9, UE.UITexture]];
        this.BtnBindInfo = [[6;
this.Twp]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    RefreshTips(i)
    {
        this.Si_ = i;
        i = QuestMultiLineUtils_1.QuestMultiLineUtils.IsMultiPersonAvatar(this.Si_);
        this.GetTexture(0).SetUIActive(!i);
        this.GetTexture(9).SetUIActive(i), i ? this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetMultiPersonAvatarTexture(this.Si_); this.GetTexture(9)) : this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetComponentIconTexture(this.Si_); this.GetTexture(0));
        i = this.Si_.ComponentQualityFrame, i ? (this.GetSprite(8).SetUIActive(!0); this.SetSpriteByPath(i; this.GetSprite(8), !1)) : this.GetSprite(8).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1); this.Si_.TipsTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2); this.Si_.TipsArea), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4); this.Si_.TipsStatusDesc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5); this.Si_.TipsDesc);
        i = QuestMultiLineConfig_1.QuestMultiLineConfig.GetComponentStatusConfigById(this.Si_.StatusType).StatusIcon;
        i ? (this.GetSprite(3).SetUIActive(!0); this.SetSpriteByPath(i; this.GetSprite(3), !1)) : this.GetSprite(3).SetUIActive(!1)
    }
    SetHideCallback(i)
    {
        this.$Yt = i
    }
    SetHideSelfBtnInterceptor(i)
    {
        this.Sov = i
    }
    async ShowAndPlayStartAsync()
    {
        var i;
        this.SetUiActive(!0);
        this.$pt && (i = new CustomPromise_1.CustomPromise, await this.$pt.PlaySequenceAsync("Start", i))
    }
    async PlayCloseAndHideAsync()
    {
        var i;
        this.$pt && (i = new CustomPromise_1.CustomPromise, await this.$pt.PlaySequenceAsync("Close", i));
        this.SetUiActive(!1);
        this.$Yt?.()
    }
}
exports.QuestMultiLineTipsPanel = QuestMultiLineTipsPanel;
//# sourceMappingURL=QuestMultiLineTipsPanel.js.map
