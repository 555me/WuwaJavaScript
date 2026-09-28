"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TreasureChestCountItem = exports.TreasureChestRowData = exports.RewardListView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
MapDefine_1 = require("../../../Map/MapDefine");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView");
class RewardListView extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.s4e = void 0;
        this.$pt = void 0;
        this.aXS = void 0;
        this.Hje = () =>
        {
            this.CollapseToDefault()
        };
        this.hXS = e =>
        {
            var t = void 0 !== e && this.IsEnable && this.BaseVisible;
            this.lXS(t), t ? (this.aXS = e; this._XS()) : this.uXS()
        };
        this.AIf = (e, t) =>
        {
            "Show" === e && "NumChange" === t && this.uXS(this.aXS)
        };
        this.cXS = e =>
        {
            "Show" === e ? void 0 !== this.aXS && this.dXS() : "Hide" === e && this.CollapseToDefault()
        };
        this.mXS = e =>
        {
            1 !== e ? this.dXS() : (this.aXS = void 0; this._XS())
        }
    }
    Initialize()
    {
        super.Initialize();
        this.InitChildType(4);
        this.SetVisible(1, !1);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt.BindSequenceCloseEvent(this.cXS);
        this.Ore()
    }
    async InitializeAsync()
    {
        var e = this.GetVerticalLayout(2);
        t = this.GetItem(3)?.GetOwner();
        e && t && (this.s4e = new GenericLayout_1.GenericLayout(e, () => new TreasureChestCountItem, t))
    }
    Reset()
    {
        this.kre();
        this.$pt = void 0;
        this.s4e?.ClearChildren();
        this.s4e = void 0, super.Reset()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIVerticalLayout], [3, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.mXS]]
    }
    ShowBattleVisibleChildView(e = !1)
    {
        this.CollapseToDefault();
        super.ShowBattleVisibleChildView(e)
    }
    SetSilentAreaHide(e)
    {
        this.SetVisible(2, !e)
    }
    CollapseToDefault()
    {
        this.aXS = void 0;
        this.gXS();
        this.fXS();
        this.uXS();
        this.lXS()
    }
    OnHideBattleChildView()
    {
        this.CollapseToDefault()
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTreasureChestCountChanged; this.hXS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje);
        this.GetItem(1)?.GetOwner()?.OnSequencePlayEvent.Bind(this.AIf)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTreasureChestCountChanged; this.hXS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje);
        this.GetItem(1)?.GetOwner()?.OnSequencePlayEvent.Unbind()
    }
    uXS(i)
    {
        const s = ModelManager_1.ModelManager.MapModel.GetCurTreasureChestCountList();
        this.s4e?.RefreshByData(s.map((e, t) => new TreasureChestRowData(e; t === s.length - 1; e.KtS === i)))
    }
    lXS(e = !1)
    {
        var t = ModelManager_1.ModelManager.MapModel.GetCurTreasureChestCountList();
        i = t.some(e => e.QtS < e.dvs);
        this.SetVisible(1, 0 < t.length && (e || i))
    }
    _XS()
    {
        this.gXS();
        this.CXS();
        this.$pt?.PlayLevelSequenceByName("Show")
    }
    dXS()
    {
        this.gXS();
        this.$pt?.PlayLevelSequenceByName("Hide")
    }
    gXS()
    {
        this.pXS("Show");
        this.pXS("Hide")
    }
    pXS(e)
    {
        this.$pt?.IsPlayingSequence(e) && this.$pt.StopSequenceByKey(e)
    }
    CXS()
    {
        this.GetItem(1)?.SetUIActive(!0);
        this.EUt(1)
    }
    fXS()
    {
        this.GetItem(1)?.SetUIActive(!1);
        this.EUt(0)
    }
    EUt(e)
    {
        var t = this.GetExtendToggle(0);
        t && t.GetToggleState() !== e && t.SetToggleStateForce(e)
    }
}
exports.RewardListView = RewardListView;
class TreasureChestRowData
{
    constructor(e, t, i)
    {
        this.Count = e;
        this.IsLast = t;
        this.Gained = i
    }
}
exports.TreasureChestRowData = TreasureChestRowData;
class TreasureChestCountItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UISprite], [3, UE.UINiagara]]
    }
    Refresh(e, t, i)
    {
        var s = this.GetSprite(0);
        h = MapDefine_1.treasureChestIconResourceId.get(e.Count.KtS);
        h = (s && h && this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(h), s, !1); this.GetText(1)?.SetText(e.Count.QtS + "/" + e.Count.dvs); this.GetSprite(2)?.SetUIActive(!e.IsLast); this.GetUiNiagara(3));
        h?.SetUIActive(e.Gained), e.Gained && h?.ActivateSystem(!0)
    }
}
exports.TreasureChestCountItem = TreasureChestCountItem;
//# sourceMappingURL=RewardListView.js.map
