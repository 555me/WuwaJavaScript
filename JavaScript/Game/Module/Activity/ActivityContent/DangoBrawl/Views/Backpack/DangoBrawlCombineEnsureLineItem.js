"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineEnsureLineItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityDangoBrawlData_1 = require("../../ActivityDangoBrawlData");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlCombineEnsureLineItemButton_1 = require("./DangoBrawlCombineEnsureLineItemButton");
class DangoBrawlCombineEnsureLineItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.FkS = void 0;
        this.e0t = void 0;
        this.NkS = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam instanceof ActivityDangoBrawlData_1.ActivityDangoBrawlData ? this.OpenParam : void 0;
        i instanceof ActivityDangoBrawlData_1.ActivityDangoBrawlData && (this.Wim = i), await Promise.all([this.VkS()]);
        this.GetItem(2)?.SetUIActive(!1)
    }
    Refresh(i)
    {
        this.FkS = i;
        this.ZGe();
        this.owd()
    }
    HkS(i)
    {
        i = this.FkS.UidToLgui.get(i);
        if (void 0 !== i) return i
    }
    jkS(i, t)
    {
        var e;
        void 0 !== this.RootItem && this.RootItem.IsValid() ? (e = this.RootItem.GetLGUISpaceAbsolutePosition(); i.SetUIRelativeLocation(new UE.Vector(t.X - e.X, t.Y - e.Y, 0))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] SetChildLocalByLgui: RootItem invalid")
    }
    static $kS(i, t)
    {
        var e = t.X - i.X;
        t = t.Y - i.Y;
        return Math.sqrt(e * e + t * t)
    }
    async VkS()
    {
        this.e0t = new DangoBrawlCombineEnsureLineItemButton_1.DangoBrawlCombineEnsureLineItemButton, await this.e0t.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.Wim)
    }
    ZGe()
    {
        var i;
        t = this.e0t?.GetRootItem();
        void 0 !== t && t.IsValid() && void 0 !== this.RootItem && this.RootItem.IsValid() && (void 0 === (i = this.HkS(this.FkS.MainUid)) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] RefreshButton: mainLgui null", ["mainUid";
this.FkS.MainUid]); t.SetUIActive(!1)) : (this.jkS(t, i); this.e0t?.Refresh(this.FkS.Row); t.SetUIActive(!0)))
    }
    owd()
    {
        if (void 0 !== this.RootItem && this.RootItem.IsValid())
        {
            var t = this.FkS.Edges ?? [];
            this.WkS(t.length);
            for (const i of this.NkS) i.SetUIActive(!1);
            for (let i = 0; i < t.length && !(i >= this.NkS.length); i++)
            {
                var e, o;
                s = this.NkS[i];
                s.IsValid() && (e = this.HkS(t[i][0]); o = this.HkS(t[i][1]), void 0 === e || void 0 === o ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[CombineEnsureLine] RefreshLines: endpoint null", ["fromUid", t[i][0]], ["toUid", t[i][1]], ["fromNull", void 0 === e], ["toNull", void 0 === o]); s.SetUIActive(!1)) : (this.KkS(s, e, o); s.SetUIActive(!0)))
            }
        }
    }
    KkS(i, t, e)
    {
        this.jkS(i, t);
        i.SetWidth(DangoBrawlCombineEnsureLineItem.$kS(t, e));
        i.SetUIRelativeRotation(new UE.Rotator(0, DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.CalcCombineLineAngleDeg(t, e), 0))
    }
    WkS(i)
    {
        var t = this.GetItem(2);
        if (void 0 !== t && void 0 !== this.RootItem && this.RootItem.IsValid())
            for (; this.NkS.length < i;)
            {
                var e = LguiUtil_1.LguiUtil.CopyItem(t; this.RootItem);
                e.SetUIActive(!1);
                this.NkS.push(e)
            }
    }
}
exports.DangoBrawlCombineEnsureLineItem = DangoBrawlCombineEnsureLineItem;
//# sourceMappingURL=DangoBrawlCombineEnsureLineItem.js.map
