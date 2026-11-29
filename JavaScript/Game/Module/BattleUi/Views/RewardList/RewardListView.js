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
        this.xRM = void 0;
        this.Hje = () =>
        {
            this.CollapseToDefault()
        };
        this.kRM = e =>
        {
            var t = void 0 !== e && this.IsEnable && this.BaseVisible;
            this.GRM(t), t ? (this.xRM = e; this.ORM()) : this.qRM()
        };
        this.AIf = (e, t) =>
        {
            "Show" === e && "NumChange" === t && this.qRM(this.xRM)
        };
        this.FRM = e =>
        {
            "Show" === e ? void 0 !== this.xRM && this.NRM() : "Hide" === e && this.CollapseToDefault()
        };
        this.VRM = e =>
        {
            1 !== e ? this.NRM() : (this.xRM = void 0; this.ORM())
        }
    }
    Initialize()
    {
        super.Initialize();
        this.InitChildType(4);
        this.SetVisible(1, !1);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.$pt.BindSequenceCloseEvent(this.FRM);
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
this.VRM]]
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
        this.xRM = void 0;
        this.HRM();
        this.jRM();
        this.qRM();
        this.GRM()
    }
    OnHideBattleChildView()
    {
        this.CollapseToDefault()
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTreasureChestCountChanged; this.kRM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje);
        this.GetItem(1)?.GetOwner()?.OnSequencePlayEvent.Bind(this.AIf)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTreasureChestCountChanged; this.kRM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje);
        this.GetItem(1)?.GetOwner()?.OnSequencePlayEvent.Unbind()
    }
    qRM(i)
    {
        const s = ModelManager_1.ModelManager.MapModel.GetCurTreasureChestCountList();
        this.s4e?.RefreshByData(s.map((e, t) => new TreasureChestRowData(e; t === s.length - 1; e.igS === i)))
    }
    GRM(e = !1)
    {
        var t = ModelManager_1.ModelManager.MapModel.GetCurTreasureChestCountList();
        i = t.some(e => e.rgS < e.dvs);
        this.SetVisible(1, 0 < t.length && (e || i))
    }
    ORM()
    {
        this.HRM();
        this.$RM();
        this.$pt?.PlayLevelSequenceByName("Show")
    }
    NRM()
    {
        this.HRM();
        this.$pt?.PlayLevelSequenceByName("Hide")
    }
    HRM()
    {
        this.WRM("Show");
        this.WRM("Hide")
    }
    WRM(e)
    {
        this.$pt?.IsPlayingSequence(e) && this.$pt.StopSequenceByKey(e)
    }
    $RM()
    {
        this.GetItem(1)?.SetUIActive(!0);
        this.EUt(1)
    }
    jRM()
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
        h = MapDefine_1.treasureChestIconResourceId.get(e.Count.igS);
        h = (s && h && this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(h), s, !1); this.GetText(1)?.SetText(e.Count.rgS + "/" + e.Count.dvs); this.GetSprite(2)?.SetUIActive(!e.IsLast); this.GetUiNiagara(3));
        h?.SetUIActive(e.Gained), e.Gained && h?.ActivateSystem(!0)
    }
}
exports.TreasureChestCountItem = TreasureChestCountItem;
//# sourceMappingURL=RewardListView.js.map
