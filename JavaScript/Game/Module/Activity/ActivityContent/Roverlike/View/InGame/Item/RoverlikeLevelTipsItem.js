"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelTipsItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeRogueLevelLineItem_1 = require("./RoverlikeRogueLevelLineItem");
class RoverlikeLevelTipsItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.F9v = void 0;
        this.N9v = void 0;
        this.Bwy = -1;
        this.ShowCurrentNode = !0;
        this.V9v = () => new RoverlikeRogueLevelLineItem_1.RoverlikeRogueLevelLineItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.N9v = new RoverlikeRogueLevelLineItem_1.RoverlikeRogueLevelLineItem, await this.N9v.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.F9v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.V9v; this.GetItem(2).GetOwner());
        this.GetItem(5).SetUIActive(!1);
        this.GetText(4).SetUIActive(!0)
    }
    Refresh(e, i, t)
    {
        var r = this.H9v(e);
        this.C4e(e, i);
        this.owd(r, t)
    }
    PlayCurrentLevelSequence(e)
    {
        this.kwy(this.Bwy)?.PlayCurrentNodeSequence(e)
    }
    SetEffectPanelVisible(e)
    {
        this.GetItem(5).SetUIActive(e)
    }
    C4e(e, i)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoomTypeConfig(e.CurRoomTypeId);
        t = t ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? "" : "";
        r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoadByRoadType(e.RoadTypeId);
        s = r.length;
        o = e.CurLayer - 1, [s, n] = this.j9v(e, o, s);
        a = o - s + 1;
        n = n - s;
        s = this.$9v(e, o);
        e = (i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoverRogue_ProcessingFloor", a, n, s, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoverRogue_RoomTypeTitle", s, t), r[o]?.LayerType);
        2 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "RoverRogue_RoomProcessTitleLittleBoss") : 3 === e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "RoverRogue_RoomProcessTitleBigBoss")
    }
    owd(e, i)
    {
        var t;
        0 === e.length ? (this.Bwy = -1, i?.()) : (t = e.length - 1; this.Bwy = e.findIndex(e => e.IsCurrent); this.F9v?.RefreshByData(e.slice(0, t), i); this.N9v?.Refresh(e[t], !1, t); this.N9v?.SetActive(!0))
    }
    kwy(e)
    {
        var i;
        if (!(e < 0)) return (i = this.F9v?.GetDatas()) && e < i.length ? this.F9v?.GetLayoutItemByIndex(e) : this.N9v
    }
    H9v(i)
    {
        var t = [];
        r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoadByRoadType(i.RoadTypeId);
        e = r.length;
        if (r && 0 !== r.length && 0 !== e)
        {
            var s = i.CurLayer - 1,
                [i, o] = this.j9v(i, s, e);
            for (let e = i; e < o; e++)
            {
                var n = r[e];
                n && (n = {
                    LayerType: n.LayerType,
                    IsCurrent: e === s,
                    IsPassed: e < s,
                    ShowCurrent: this.ShowCurrentNode
                }, t.push(n))
            }
        }
        return t
    }
    j9v(e, i, t)
    {
        var r = e.RoadLayerIndexList;
        for (let e = r.length - 1; 0 <= e; e--)
            if (i >= r[e]) return [r[e], e + 1 < r.length ? r[e + 1] : t];
        return [0, t]
    }
    $9v(e, i)
    {
        var t = e.RoadLayerIndexList;
        for (let e = t.length - 1; 0 <= e; e--)
            if (i >= t[e]) return e + 1;
        return 1
    }
}
exports.RoverlikeLevelTipsItem = RoverlikeLevelTipsItem;
//# sourceMappingURL=RoverlikeLevelTipsItem.js.map
