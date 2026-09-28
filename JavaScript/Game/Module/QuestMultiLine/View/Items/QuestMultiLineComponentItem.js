"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineComponentItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
QuestMultiLineConfig_1 = require("../../QuestMultiLineConfig");
QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
QuestMultiLineDialogueItem_1 = require("./QuestMultiLineDialogueItem");
QuestMultiLineFightStateItem_1 = require("./QuestMultiLineFightStateItem");
ROLE_ICON_DESIGN_SIZE = 160;
class QuestMultiLineComponentItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Gbp = void 0;
        this.Si_ = void 0;
        this.$h0 = void 0;
        this.Wh0 = void 0;
        this.$pt = void 0;
        this.Aov = void 0;
        this.Uov = "";
        this.vhv = "";
        this.Obp = () =>
        {
            QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(this.Si_) && this.Gbp?.(this.Si_)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIExtendToggle], [6, UE.UIExtendToggleSpriteTransition], [7, UE.UIItem], [8, UE.UITexture]];
        this.BtnBindInfo = [[5;
this.Obp]]
    }
    async RefreshComponent(i)
    {
        this.Si_ = i;
        this.SetClickable(QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(i));
        var t = new UE.Vector2D(this.Si_.Location.X; this.Si_.Location.Y);
        t = (this.RootItem.SetAnchorOffset(t), QuestMultiLineUtils_1.QuestMultiLineUtils.IsMultiPersonAvatar(i));
        const e = this.GetTexture(0);
        var s = this.GetTexture(8);
        if (e.SetUIActive(!t); s.SetUIActive(t), t) this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetMultiPersonAvatarTexture(i), s);
        else
        {
            let t = () =>
            {
                e.SetSizeFromTexture()
            };
            !QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(i) || (e.SetWidth(ROLE_ICON_DESIGN_SIZE); e.SetHeight(ROLE_ICON_DESIGN_SIZE); t = void 0);
            this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetComponentIconTexture(i), e, void 0, t)
        }
        var h;
        t = this.GetUiExtendToggleSpriteTransition(6);
        s = t.GetOwner()?.K2_GetRootComponent();
        i.ComponentQualityFrame ? (h = i.ComponentQualityFrame; i = i.ComponentQualityFrameHold || h, await this.SetExtendToggleSpriteTransitionByStateList(h, t, [0, 2, 3, 5]), await this.SetExtendToggleSpriteTransitionByStateList(i, t, [1, 4]), s?.SetUIActive(!0)) : s?.SetUIActive(!1);
        this.RefreshSelected(!1);
        this.RefreshRoleState(this.Si_.StatusType);
        this.Fbp(this.Si_);
        this.ZBe(this.Si_);
        this.yhv(this.Si_)
    }
    async OnBeforeStartAsync()
    {
        this.$h0 = new QuestMultiLineDialogueItem_1.QuestMultiLineDialogueItem;
        this.Wh0 = new QuestMultiLineDialogueItem_1.QuestMultiLineDialogueItem, await Promise.all([this.$h0.CreateByActorAsync(this.GetItem(4).GetOwner());
this.Wh0.CreateByActorAsync(this.GetItem(3).GetOwner())])
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0;
        this.Aov && (this.Aov.DestroyAsync(); this.Aov = void 0)
    }
    RefreshSelected(t)
    {
        this.GetItem(1).SetUIActive(t);
        var i = this.GetExtendToggle(5);
        i && i.SetToggleStateForce(t ? 1 : 0, !1), t && AudioSystem_1.AudioSystem.PostEvent("play_ui_missionmap_roleitem_click")
    }
    RefreshRoleState(t)
    {
        0 !== t && (this.GetSprite(2).SetUIActive(!0); t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetComponentStatusConfigById(t).StatusIcon) ? (this.GetSprite(2).SetUIActive(!0); this.SetSpriteByPath(t; this.GetSprite(2), !1)) : this.GetSprite(2).SetUIActive(!1)
    }
    SetComponentFunction(t)
    {
        this.Gbp = t
    }
    SetClickable(t)
    {
        this.GetExtendToggle(5)?.SetSelfInteractive(t)
    }
    async ZBe(t)
    {
        var i, e;
        t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetComponentStatusConfigById(t.StatusType)?.StatusPrefab ?? "";
        t ? (this.GetSprite(2).SetUIActive(!1); this.Aov && t === this.Uov ? (this.Aov.SetUiActive(!0); this.Aov.PlayStartAsync()) : (this.Aov && (await this.Aov.DestroyAsync(); this.Aov = void 0), (i = this.GetItem(7)) && (await (e = new QuestMultiLineFightStateItem_1.QuestMultiLineFightStateItem).CreateByPathAsync(t, i); this.Aov = e; this.Uov = t; e.SetUiActive(!0), e.PlayStartAsync()))) : this.Aov?.SetUiActive(!1)
    }
    yhv(t)
    {
        this.$pt && ((t = t.HeadLoopEffect ?? "") === this.vhv ? t && !this.$pt.IsPlayingSequence(t) && this.$pt.PlayLevelSequenceByName(t) : (this.vhv && this.$pt.StopSequenceByKey(this.vhv), (this.vhv = t) && this.$pt.PlayLevelSequenceByName(t)))
    }
    RefreshDialogueSide()
    {
        this.Si_ && this.Fbp(this.Si_)
    }
    Fbp(t)
    {
        var i;
        QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentFinish(t) ? (this.$h0?.SetDialogueActive(!1); this.Wh0?.SetDialogueActive(!1)) : (i = this.Kh0(); this.$h0?.SetDialogueActive(i); this.Wh0?.SetDialogueActive(!i), (i ? this.$h0 : this.Wh0)?.RefreshDialogue(t))
    }
    Kh0()
    {
        var t = this.GetItem(3);
        i = this.GetItem(4);
        if (!t || !i) return !1;
        UE.LGUIBPLibrary.GetUIWorldPosForceUpdate(t), UE.LGUIBPLibrary.GetUIWorldPosForceUpdate(i);
        var e = UE.WidgetLayoutLibrary.GetViewportSize(t.GetOwner());
        return !(t.GetPositionInViewportWithPivot(!0, new UE.Vector2D(1, .5)).X <= e.X) && 0 <= i.GetPositionInViewportWithPivot(!0, new UE.Vector2D(0, .5)).X
    }
    SetVisibleForAnim(t)
    {
        this.RootItem?.SetUIActive(t)
    }
    async PlayAppearAsync()
    {
        var t;
        this.RootItem?.SetUIActive(!0);
        this.$pt && (t = new CustomPromise_1.CustomPromise, await this.$pt.PlaySequenceAsync("Start", t))
    }
}
exports.QuestMultiLineComponentItem = QuestMultiLineComponentItem;
//# sourceMappingURL=QuestMultiLineComponentItem.js.map
