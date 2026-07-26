"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeDetailPanel = exports.RoverlikeTalentTreeLevelDescItem = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeTalentTreeDefine_1 = require("./RoverlikeTalentTreeDefine");
class RoverlikeTalentTreeLevelDescItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    SetContent(e, i, t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i, ...t)
    }
    SetTitle(e)
    {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), e)
    }
}
exports.RoverlikeTalentTreeLevelDescItem = RoverlikeTalentTreeLevelDescItem;
class RoverlikeTalentTreeDetailPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.cOv = void 0;
        this.dOv = void 0;
        this.OnUnlockSuccess = void 0;
        this.Ilo = () =>
        {
            const i = this.Pe;
            var e = this.mOv;
            if (i && e)
                if (e.IsTalentCanUnlock(i))
                {
                    const t = i.NextLevelDescTextId;
                    s = i.NextLevelDescParams;
                    ControllerHolder_1.ControllerHolder.RoverlikeController.RequestUnlockTalentNode(i.HeadConfig.Id, () =>
                    {
                        this.Refresh(i);
                        this.OnUnlockSuccess?.(i);
                        var e = {
                            DescTextId: t,
                            DescParams: s.slice()
                        };
                        UiManager_1.UiManager.OpenView("RoverlikeTalentTreeUnlockView", e)
                    })
                }
            else i.IsServerUnlocked && !i.IsMaxLevel && e.GetTalentCoinNum() < i.NextLevelCost && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_InsufficientTalent")
        }
    }
    get mOv()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.TalentTreeData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIButtonComponent], [6, UE.UIText], [7, UE.UIItem], [8, UE.UITexture], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIItem], [13, UE.UITexture], [14, UE.UIText], [15, UE.UISprite], [16, UE.UIText]];
        this.BtnBindInfo = [[5;
this.Ilo]]
    }
    async OnBeforeStartAsync()
    {
        this.cOv = new RoverlikeTalentTreeLevelDescItem;
        this.dOv = new RoverlikeTalentTreeLevelDescItem;
        this.AddChild(this.cOv);
        this.AddChild(this.dOv), await Promise.all([this.cOv.OnlyCreateByActorAsync(this.GetItem(2).GetOwner());
this.dOv.OnlyCreateByActorAsync(this.GetItem(3).GetOwner())])
    }
    Refresh(t)
    {
        this.Pe = t;
        var s = this.mOv;
        if (s)
        {
            var r = t.HeadConfig;
            l = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), r.Name); this.GetText(14)?.SetText(t.CurLevel + "/" + t.MaxLevel), r.Column);
            let e = void 0;
            i = void 0;
            i = l <= 2 ? (e = RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_TYPE_TEXT_LEFT, "57a2b6") : l <= 4 ? (e = RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_TYPE_TEXT_MIDDLE, "bd655c") : (e = RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_TYPE_TEXT_RIGHT, "5d4ac0"), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(16), e);
            this.GetSprite(15)?.SetColor(UE.Color.FromHex(i));
            var l = t.CurrentLevelConfig?.Icon ?? r.Icon;
            r = l.includes("Atlas");
            n = this.GetTexture(13);
            o = (n.SetUIActive(!r); this.GetSprite(1));
            r = (o.SetUIActive(r), r ? this.SetSpriteByPath(l, o, !1) : this.SetTextureByPath(l, n), 0 < t.CurLevel);
            o = (this.GetItem(2).SetUIActive(r), r && this.cOv?.SetContent(t.CurLevel, t.CurrentDescTextId, t.CurrentDescParams), !t.IsMaxLevel);
            l = (this.GetItem(3).SetUIActive(o), o && (this.dOv?.SetTitle(0 < t.CurLevel ? RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_NEXT_TITLE_UPGRADE : RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_NEXT_TITLE_UNLOCK); this.dOv?.SetContent(t.CurLevel + 1, t.NextLevelDescTextId, t.NextLevelDescParams)), t.NextLevelCost);
            n = s.GetTalentCoinNum() >= l;
            r = this.GetText(4);
            r.SetText(l.toString());
            r.SetChangeColor(!n, r.changeColor);
            this.SetItemIcon(this.GetTexture(8), s.TalentPointItemId), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_ACTIVATE_TEXT);
            this.gOv(t, s)
        }
    }
    gOv(e, i)
    {
        var t = e.State;
        e = e.IsServerUnlocked;
        0 !== t || e ? 0 === t || 1 === t ? (this.fOv(!0); this.GetButton(5).RootUIComp.SetUIActive(!0); this.GetItem(10).SetUIActive(!1); this.GetItem(9).SetUIActive(!1)) : (this.fOv(!1); this.GetButton(5).RootUIComp.SetUIActive(!1); this.GetItem(10).SetUIActive(!1); this.GetItem(9).SetUIActive(!0)) : (this.fOv(!1); this.GetButton(5).RootUIComp.SetUIActive(!1); this.GetItem(10).SetUIActive(!0); this.GetItem(9).SetUIActive(!1))
    }
    fOv(e)
    {
        this.GetItem(12).SetUIActive(e);
        this.GetItem(7).SetUIActive(e)
    }
}
exports.RoverlikeTalentTreeDetailPanel = RoverlikeTalentTreeDetailPanel;
//# sourceMappingURL=RoverlikeTalentTreeDetailPanel.js.map
