"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerQuickItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
class BabelTowerQuickItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.v60 = void 0;
        this.kwl = 0;
        this.vz0 = -1;
        this.yz0 = -1;
        this.OnQuickSelectApplied = void 0;
        this.OnQuickSelectCleared = void 0;
        this.y60 = () =>
        {
            var t = new QuickOptionItem;
            return t.OnQuickOptionClickWithIndex = this.bj0, t
        };
        this.bj0 = (t, i) =>
        {
            var e;
            0 <= this.vz0 && this.vz0 !== i && (e = (this.v60?.UnsafeGetGridProxy(this.vz0))?.GetQuickToggle()) && e.SetToggleStateForce(0, !1);
            this.yz0 = this.vz0;
            this.vz0 = i;
            ModelManager_1.ModelManager.BabelTowerModel.CurrentQuickIndex = i;
            this.OnQuickSelectApplied?.(t)
        }
    }
    GetSelectedQuickIndex()
    {
        return this.vz0
    }
    GetPrevSelectedQuickIndex()
    {
        return this.yz0
    }
    GetFirstQuickItem()
    {
        if (this.v60) return this.v60.UnsafeGetGridProxy(0, !0)?.GetRootItem()
    }
    BindLateUpdate(t)
    {
        this.v60?.BindLateUpdate(t)
    }
    UnBindLateUpdate()
    {
        this.v60?.UnBindLateUpdate()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText]]
    }
    OnStart()
    {
        var t = this.GetLoopScrollViewComponent(1);
        i = this.GetItem(2);
        t && i && (i = i.GetOwner()) && (this.v60 = new LoopScrollView_1.LoopScrollView(t, i; this.y60))
    }
    SetLevelId(t)
    {
        t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t);
        this.kwl = t?.InstId ?? 0;
        this.RefreshQuickList()
    }
    RefreshQuickList()
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerQuickByInstId(this.kwl);
        t && 0 !== t.length ? (this.GetItem(3)?.SetUIActive(!1); this.v60?.RefreshByData([...t])) : (this.GetItem(3)?.SetUIActive(!0); this.v60?.RefreshByData([]))
    }
    RefreshQuickListWithSelection()
    {
        var t, i;
        this.vz0 < 0 || (i = (t = this.v60?.UnsafeGetGridProxy(this.vz0))?.GetCurrentData(), t && i && t.Refresh(i, !0; this.vz0))
    }
    ClearSelection()
    {
        var t;
        0 <= this.vz0 && (t = (this.v60?.UnsafeGetGridProxy(this.vz0))?.GetQuickToggle()) && t.SetToggleStateForce(0, !1);
        this.yz0 = this.vz0;
        this.vz0 = -1;
        ModelManager_1.ModelManager.BabelTowerModel.CurrentQuickIndex = -1;
        this.OnQuickSelectCleared?.()
    }
    ClearSelectionWithoutCallback()
    {
        var t;
        0 <= this.vz0 && (t = (this.v60?.UnsafeGetGridProxy(this.vz0))?.GetQuickToggle()) && t.SetToggleStateForce(0, !1);
        this.yz0 = this.vz0;
        this.vz0 = -1
    }
    PlayContentAnimController()
    {
        this.v60?.ResetGridController()
    }
}
exports.BabelTowerQuickItem = BabelTowerQuickItem;
class QuickOptionItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.QuickId = 0;
        this.OnQuickOptionClickWithIndex = void 0;
        this.$8i = void 0;
        this.RS = !1;
        this.Pj0 = t =>
        {
            var i;
            this.RS ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelQuickLevelUnlock"), (i = this.GetExtendToggle(0)) && i.SetToggleStateForce(0, !1)) : 1 === t && this.OnQuickOptionClickWithIndex?.(this.$8i; this.GridIndex)
        }
    }
    GetCurrentData()
    {
        return this.$8i
    }
    Wev(t)
    {
        for (const i of t.BuffGroup)
            if (1 === ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.get(i)?.State) return !0;
        return !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIArtText], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Pj0]]
    }
    GetQuickToggle()
    {
        return this.GetExtendToggle(0)
    }
    Refresh(t, i, e)
    {
        this.QuickId = t.Id;
        this.$8i = t;
        this.RS = this.Wev(t);
        this.RootItem?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Des);
        this.Aj0(t, i);
        t = this.GetExtendToggle(0);
        t && t.SetToggleStateForce(i ? 1 : 0, !1);
        this.GetItem(5)?.SetUIActive(this.RS)
    }
    Aj0(i, t)
    {
        var e = this.GetArtText(4);
        if (e)
        {
            let t = 0;
            for (const r of i.BuffGroup)
            {
                var s = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(r);
                s && (t += s.Star)
            }
            e.SetText((t < 10 ? "0" : "") + t);
            var e = ModelManager_1.ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(i.ActivityId, t);
            e && (e = UE.Color.FromHex(e.TextBgColor); this.GetSprite(1)?.SetColor(e); this.Bsv(i.DifficultyTextKey))
        }
    }
    Bsv(t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t)
    }
}
//# sourceMappingURL=BabelTowerQuickItem.js.map
